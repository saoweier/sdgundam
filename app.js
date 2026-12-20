import { contactPose } from './melee-motion.js'
import { progressText, passiveLevel, ultimateLevel } from './progression.js'
import { capturePilot, showResult } from './result.js'
import { bodyFor, bodyLabel } from './body.js'
import { bindWeaponImages } from './weapon-images.js'
import { bindSkillImages } from './skill-images.js'
import { drawSkill } from './skill-ui.js'
import { effectDetail, searchable, describe } from './weapon-effects.js'
import { fitted, paint, kitLabel } from './workshop.js'
import { ultimateSpec, ultNames } from './ultimate.js'
import { family, footprint, meleeShape, weaponDistance } from './collision.js'
import { weaponIcon, drawWeapon } from './weapon-icons.js'
import { applyReference, grade } from './reference.js'
import { collection } from './collection.js'
import { readCatalog, tune, weaponSpec, skillRequirement } from './catalog.js'
import { presets, starters, compatible } from './roster.js'
import { stages, extraStages, loadStage } from './terrain.js'
import { openPack, loadUnit } from './pack.js'
import { imported } from './imported.js'
import * as T from 'three'
import { robot } from './mech.js'
import { poses, periods } from './motion.js'
import { dock, arena } from './world.js'
import { units, maps, time } from './data.js'
import { battle } from './battle.js'
const $ = (s) => document.querySelector(s)
const icon = {
  nova: 'M12 1l2.5 7 7-3-4 7 4 7-7-3-2.5 7-2.5-7-7 3 4-7-4-7 7 3zM11 12h2',
  cube: 'M12 2 2 7v10l10 5 10-5V7L12 2Zm0 10L2 7m10 5 10-5M12 12v10M7 4.5l10 5',
  chart: 'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
  paper: 'M5 3h10l4 4v14H5zM14 3v6h5M9 13h6m-6 4h4',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.83L12 13v1m0 3h.01',
  sound: 'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6m3-9q6 6 0 12',
  mute: 'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  rotate: 'M5 7C-2 9 1 17 12 17s15-8 4-10M8 3l-4 4 5 3M9 14l4 3-4 4',
  fast: 'M5 5l7 7-7 7m8-14 7 7-7 7',
  save: 'M4 16v5h16v-5M12 2v14m-5-5 5 5 5-5',
  pause: 'M8 5v14m8-14v14',
  aim: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5m-11 0h.01',
  slash: 'M3 21l6-6m-4-4 8 8M8 13l9-10 4-1-1 5-9 9',
  up: 'M4 12l8-8 8 8M4 20l8-8 8 8',
}
function svg(id) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
    (id === 'fast' || id === 'pause' ? 3 : 1.9) +
    '" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
    icon[id] +
    '"/></svg>'
  )
}
document.querySelectorAll('[data-i]').forEach((i) => (i.innerHTML = svg(i.dataset.i)))
let audio,
  enabled = true
function beep(freq = 520, length = 0.075, end = 280, volume = 0.03) {
  if (!enabled || !window.AudioContext) return
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') audio.resume()
    let o = audio.createOscillator(),
      g = audio.createGain(),
      t = audio.currentTime
    o.type = 'triangle'
    o.frequency.value = freq
    o.frequency.exponentialRampToValueAtTime(end, t + length)
    g.gain.value = volume
    g.gain.exponentialRampToValueAtTime(0.0001, t + length)
    o.connect(g)
    g.connect(audio.destination)
    o.start()
    o.stop(t + length)
  } catch {}
}
const decoded = new WeakMap(),
  voices = new Set()
let generation = 0
function silence() {
  generation++
  for (const v of voices) {
    try {
      v.stop()
    } catch {}
  }
  voices.clear()
}
function sample(bytes, volume = 0.16) {
  if (!enabled || !window.AudioContext || !bytes) return false
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') audio.resume()
    if (!decoded.has(bytes)) decoded.set(bytes, audio.decodeAudioData(bytes.slice().buffer))
    const token = generation
    decoded
      .get(bytes)
      .then((buffer) => {
        if (token !== generation || !enabled) return
        if (voices.size >= 14) {
          const v = voices.values().next().value
          v.stop()
          voices.delete(v)
        }
        const source = audio.createBufferSource(),
          gain = audio.createGain()
        source.buffer = buffer
        source.connect(gain)
        gain.connect(audio.destination)
        gain.gain.value = volume
        voices.add(source)
        source.onended = () => {
          voices.delete(source)
          source.disconnect()
          gain.disconnect()
        }
        source.start()
      })
      .catch(() => {})
    return true
  } catch {
    return false
  }
}
function sound() {
  $('#audio').innerHTML = svg(enabled ? 'sound' : 'mute')
  $('#audio').setAttribute('aria-pressed', enabled)
}
sound()
$('#audio').onclick = () => {
  enabled = !enabled
  if (!enabled) silence()
  sound()
  beep()
}
let history = [],
  saveError = false
try {
  history = JSON.parse(localStorage.getItem('orbitRush.rounds') || '[]')
} catch {
  saveError = true
}
function popup(label, title, html, actions) {
  let m = $('#modal'),
    panel = $('#panel')
  panel.innerHTML = '<div class="kicker">' + label + '</div><h2>' + title + '</h2>' + html
  for (let [i, [name, fn]] of actions.entries()) {
    let b = document.createElement('button')
    b.textContent = name
    b.onclick = () => {
      m.close()
      fn?.()
    }
    if (!i) b.className = 'primary'
    panel.append(b)
  }
  m.oncancel = (e) => {
    e.preventDefault()
    panel.querySelector('button').click()
  }
  m.showModal()
  const heading = panel.querySelector('h2')
  heading.tabIndex = -1
  heading.focus({ preventScroll: true })
}
$('#help').onclick = () =>
  popup(
    'FIELD MANUAL',
    '操作指南',
    '<p>网页版默认 5 分钟常规战，按击破机体等级计分。死亡竞赛按出击次数决胜。离线版 90 秒内先得 3 分获胜。横屏更方便双手操作。</p><p>左侧摇杆移动。手机默认持续锁定，点准星键脱锁并自由转向，再点恢复索敌，长按换目标。点开火键直接射击，按住连射，向任意方向轻拖可修正落点，松开回中。电脑端拖动换目标。自动索敌开启时，超距、隔墙都能跟踪。白色准星常驻，当前武器瞄准且射程和弹道允许命中时才出现绿框。轻按 F 开关自动索敌，按住右键临时辅助。各弹种跟踪强度相同，不预测目标移动。选择近击后按住攻击进行连击。命中后切换武器或点推进可以收刀，武器槽亮青绿色时可立即取消。提前切换会放弃剩余打击。倒地值累计到 1000，目标倒地并暂时无敌。</p><p>点按推进短冲，长按持续推进。左摇杆可随时转向，推过外圈也能加速。按住跳跃爬升，空中按住推进平飞，沿推进键上滑爬升、下滑俯冲。共用蓝条，松开后落地恢复。命中或受击积攒爆发，满槽后点击释放。</p><p>导入机体后，点武器栏或按 1 近击、2 主射、3 副射，Q 轮换。可变形机体按 R 切换形态。按住攻击键或 J 使用所选武器，K 快速近击，I 快速副射，L 释放满槽必杀。近战突进或远程弹命中后进入演出。范围必杀原地持续攻击，末段命中击倒。电脑用 WASD 移动，按住 Shift 推进，空格升空，C 下降，Esc 暂停。在对战房间选择场地或随机地图。</p>',
    [['知道了']],
  )
const columns = [
  '时间',
  '机体',
  '地图',
  '结果',
  '比分',
  '用时',
  '射击命中',
  '造成伤害',
  '承受伤害',
  '推进次数',
]
function rows() {
  return history.map((r) => [
    r.date,
    r.name || defaults[r.u].name,
    r.mapName || maps[r.m]?.name || '本地地图',
    r.result,
    r.score,
    time(r.seconds),
    r.shots ? Math.round((r.hits / r.shots) * 100) + '%' : '—',
    r.damage,
    r.taken,
    r.dashes,
  ])
}
function report() {
  let total = history.length,
    wins = history.filter((r) => r.result === '胜利').length,
    sum = (k) => history.reduce((n, r) => n + r[k], 0)
  $('#summary').innerHTML = ['已完成对局', '胜率', '场均伤害', '射击命中率']
    .map(
      (c, i) =>
        '<div>' +
        c +
        '<b>' +
        [
          total,
          total ? Math.round((100 * wins) / total) + '%' : '—',
          total ? Math.round(sum('damage') / total) : '—',
          sum('shots') ? Math.round((sum('hits') / sum('shots')) * 100) + '%' : '—',
        ][i] +
        '</b></div>',
    )
    .join('')
  const h = $('#history')
  h.innerHTML = total ? '<table></table>' : '<p>还没有战报。选择机体并完成首场对战后，这里会显示结果。</p>'
  if (total)
    for (let [i, row] of [columns, ...rows()].entries()) {
      let tr = h.firstChild.insertRow()
      for (let cell of row) {
        let el = document.createElement(i ? 'td' : 'th')
        el.textContent = cell
        tr.append(el)
      }
    }
  $('#export').disabled = !total
  $('#saveWarning').textContent = saveError ? ' 存储不可用，当前数据只保留至关闭页面。' : ''
}
$('#export').onclick = () => {
  let url = URL.createObjectURL(
    new Blob(['\ufeff' + [columns, ...rows()].map((row) => row.join(',')).join('\r\n')], {
      type: 'text/csv;charset=utf-8',
    }),
  )
  let a = document.createElement('a')
  a.href = url
  a.download = '轨道突袭-战报.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
let renderer
try {
  renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
} catch {}
let page = 'hangar',
  selected = 0,
  mapIndex = 0,
  match,
  turn = -0.48,
  drag = null,
  anim = 0
const camera = new T.PerspectiveCamera(26, 1, 0.1, 300),
  hangar = dock(),
  mechs = units.map((_, i) => robot(i)),
  worlds = maps.map((_, i) => arena(i))
const canvas = renderer?.domElement
const deck = $('#studio'),
  scrub = $('.scrub input')
let manualOrbit = false,
  studio = false,
  clip = 0,
  clock = 0,
  playing = false,
  speed = 1,
  closeUp = false,
  elevation = 0.155
const portrait = () => matchMedia('(orientation:portrait),(max-width:620px) and (min-height:480px)').matches
let showcase = false
const raw = $('#raw')
function duration() {
  const m = mechs[selected]
  return raw.value && !showcase ? m.asset.clips.get(raw.value).end / 60 : (m.periods || periods)[clip]
}
raw.onchange = () => {
  showcase = raw.value === 'show'
  if (!manualOrbit && raw.value.startsWith('atk02')) turn = -1.05
  if (!manualOrbit && raw.value.startsWith('atk03')) turn = -0.71
  if (showcase) {
    clip = 0
    manualOrbit = false
    turn = -0.32
  }
  resize()
  clock = 0
  playing = true
  $('#playClip').textContent = '暂停'
  for (const [k, b] of [...$('#clips').children].entries())
    b.setAttribute('aria-pressed', (!raw.value || showcase) && k === clip)
}
function chooseClip(i) {
  showcase = false
  raw.value = ''
  clip = i
  if (studio) resize()
  clock = 0
  playing = true
  if (!manualOrbit) turn = [-0.48, -0.86, -1.27, -2.37, -0.75, -0.91, -0.96, -0.68][i]
  $('#playClip').textContent = '暂停'
  for (const [k, b] of [...$('#clips').children].entries()) b.setAttribute('aria-pressed', k === i)
}
poses.forEach((name, i) => {
  let b = document.createElement('button')
  b.textContent = name
  b.onclick = () => chooseClip(i)
  $('#clips').append(b)
})
function review(open) {
  if (!renderer) return
  manualOrbit = false
  studio = open
  if (!open) silence()
  drag = null
  closeUp = false
  speed = 1
  elevation = 0.155
  $('#speed').textContent = '1×'
  $('#zoom').setAttribute('aria-pressed', 'false')
  $('#hangar').classList.toggle('studio', open)
  $('header').hidden = open
  deck.hidden = !open
  $('#modelName').textContent = units[selected].name + '　/　0' + (selected + 1)
  showcase = false
  const asset = mechs[selected].asset
  const buttons = $('#clips')
  for (const [slot,k] of [5,2,6].entries()) {
    const gun = asset?.card?.gear[slot]
    const label = gun?.id === 42126 ? '旋回击' : gun?.id === 42124 ? '破碎球' :
      gun?.type === 1 ? '近战' : ['主武器','主射','副射'][slot]
    buttons.children[k].textContent = gun ? (slot+1)+'号 · '+label : poses[k]
  }
  if (buttons.children.length > 7) buttons.lastChild.remove()
  if (mechs[selected].finisher?.duration) {
    const button = document.createElement('button')
    button.textContent = '必杀'
    button.onclick = () => chooseClip(7)
    buttons.append(button)
  }
  raw.replaceChildren()
  raw.hidden = !asset
  $('#modelName').hidden = !!asset
  if (asset) {
    elevation = 0.045
    raw.add(new Option('全部动作  /  ' + asset.clips.size, ''))
    raw.add(new Option(mechs[selected].finisher?.duration ? '八段连播' : '七段连播', 'show'))
    for (const tag of [...asset.clips.keys()].sort())
      raw.add(new Option(tag + '  ·  ' + (asset.clips.get(tag).end + 1) + ' 帧', tag))
  }
  if (open) chooseClip(1)
  else turn = asset ? 0.19 : -0.48
  resize()
}
$('#review').onclick = () => {
  review(true)
  if (mechs[selected].asset) {
    raw.value = 'show'
    raw.onchange()
  }
}
$('#return').onclick = () => review(false)
$('#playClip').onclick = () => {
  playing = !playing
  $('#playClip').textContent = playing ? '暂停' : '播放'
}
$('#speed').onclick = () => {
  speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1
  $('#speed').textContent = speed + '×'
}
$('#zoom').onclick = () => {
  closeUp = !closeUp
  $('#zoom').setAttribute('aria-pressed', closeUp)
  resize()
}
$('#viewReset').onclick = () => {
  manualOrbit = false
  turn = -0.48
  elevation = 0.155
  closeUp = false
  $('#zoom').setAttribute('aria-pressed', false)
  resize()
}
scrub.oninput = () => {
  playing = false
  $('#playClip').textContent = '播放'
  clock = (Number(scrub.value) * duration()) / 1000
}
window.addEventListener('keydown', (e) => {
  if (studio && e.key === 'Escape') review(false)
})
function studioCamera(w, h) {
  camera.fov = 24
  const top = $('.rail').getBoundingClientRect().bottom + 6,
    bottom = $('#deck').getBoundingClientRect().top - 5
  const local = !!mechs[selected].asset
  const wide =
    showcase ||
    (local && (raw.value ? /boost|jump|dash|atk0_|^atk0$/.test(raw.value) : [3, 4, 6].includes(clip)))
  const center = closeUp ? (local ? 2.69 : 2.38) : wide ? 3.03 : local ? 2.28 : 2.02
  const d =
    Math.max(
      ((wide ? 7.25 : local ? 5.95 : 4.91) * h) / Math.max(100, bottom - top),
      ((wide ? 9.9 : local ? 8.8 : 5.68) * h) / w,
    ) /
    (2 * Math.tan(Math.PI / 15))
  const distance = closeUp ? d * (local ? 0.46 : 0.647) : d
  camera.position.set(0, center + distance * Math.sin(elevation), distance * Math.cos(elevation))
  camera.lookAt(0, center, 0)
  camera.setViewOffset(w, h, 0, (h - top - bottom) / 2, w, h)
}
function resize() {
  if (!renderer) return
  let area = page === 'game' ? $('#field') : $('#viewer'),
    w = area.clientWidth,
    h = area.clientHeight
  if (!w || !h) return
  renderer.setPixelRatio(Math.min(devicePixelRatio, page === 'game' ? 1.5 : 2))
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.clearViewOffset()
  if (studio) studioCamera(w, h)
  else if (page === 'hangar') {
    const narrow = portrait()
    camera.fov = 25
    const local = !!mechs[selected].asset
    const d = Math.max(narrow ? 13 : 12.4, (local ? 18.8 : 14.8) / camera.aspect)
    camera.position.set(0, 1.744 + d * (local ? 0.065 : 0.169), d)
    camera.lookAt(0, 1.744, 0)
    camera.setViewOffset(w, h, 0, h * 0.018, w, h)
  } else camera.fov = camera.aspect < 1 ? 65 : 53
  camera.updateProjectionMatrix()
}
window.addEventListener('resize', resize)
function show(next) {
  page = next
  document.querySelectorAll('main').forEach((m) => (m.hidden = m.id !== page))
  $('header').hidden = page === 'game'
  document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.to === page))
  if (page === 'report') report()
  if (page === 'hangar' && renderer) {
    $('#viewer').append(canvas)
    hangar.add(mechs[selected].root)
    resize()
  }
  if (page === 'game') {
    $('#field').append(canvas)
    resize()
  }
  $('#' + next).scrollTop = 0
}
document.querySelectorAll('[data-to],[data-home]').forEach(
  (b) =>
    (b.onclick = () => {
      beep()
      show(b.dataset.to || 'hangar')
    }),
)
function select(i) {
  mechs[selected].root.removeFromParent()
  selected = i
  let u = units[i]
  anim = 0
  turn = mechs[i].asset ? 0.19 : -0.48
  $('h1').classList.toggle('code', !!mechs[i].asset)
  resize()
  hangar.add(mechs[i].root)
  $('.ghost').textContent = u.en
  $('.serial b').textContent = u.card ? grade(u.card) + ' 级' : u.role
  $('.serial span').textContent = u.card ? u.name : u.en
  $('h1').textContent = u.card?.title?.replaceAll('\n', ' ') || u.name
  $('#hangar').dataset.unit = u.name
  $('#hangar').classList.toggle('hasCard', !!u.card)
  $('#unitSheet').hidden = !u.card
  if (u.card) {
    const c = u.card
    const progress = room?.training(mechs[i].asset.id)
    if (progress) {
      const label = $('.serial span')
      label.title = progressText(progress)
      label.textContent = 'Lv.' + progress.level + ' ' + progress.title + '  ' +
        (progress.goal ? progress.value + '/' + progress.goal + ' EXP' : 'MAX')
    }
    const row = (name, hint, icon, index) => {
      const b = document.createElement('button')
      const title = document.createElement('strong'),
        meta = document.createElement('small'),
        art = document.createElement('i')
      title.textContent = name.replaceAll('\\n', ' ').replaceAll('\n', ' ')
      meta.textContent = hint
      const need = icon ? (index === 3 ? ultimateLevel : 0) : passiveLevel(index)
      if (progress && progress.level < need) {
        b.classList.add('levelLocked')
        meta.textContent = 'Lv.' + need + ' 解锁'
      }
      b.title = title.textContent + ' · ' + meta.textContent
      b.onclick = () => {
        $('#details').click()
        const item = icon
          ? document.querySelectorAll('#spec .weaponRow')[index]
          : Array.from(document.querySelectorAll('#spec b')).find((b) => b.textContent.startsWith(name))
              ?.parentElement
        if (item) {
          item.classList.add('selectedLine')
          item.scrollIntoView({ block: 'center' })
        }
      }
      if (icon) {
        art.className = 'weaponArt'
        drawWeapon(art, icon, c.gear[index])
      } else drawSkill(art, c.passives[index])
      b.append(art, title, meta)
      return b
    }
    $('#passList').replaceChildren(...c.passives.map((p, j) => row(p.name, skillRequirement(p, j), null, j)))
    $('#gearList').replaceChildren(
      ...c.gear.map((g, j) => {
        const w = weaponSpec(g, j, mechs[i].asset)
        const note =
          j === 3
            ? ultNames[ultimateSpec(g).mode]
            : describe(g) ||
              w.utility ||
              (w.melee
                ? '近战'
                : { beam: '光束', cannon: '光炮', solid: '实弹', scatter: '散弹' }[family(g)] || '射击')
        return row(
          g?.name || ['近击', '射击', '未配备', '必杀'][j],
          note + (w.melee && w.sequence.length > 1 && j < 3
            ? ' · ' + (w.cap ? '1发' : '') + w.sequence.length + '段'
            : w.sequence[0].shots ? ' · ' + w.sequence[0].shots.length + '连发'
            : j < 3 && g && !w.utility ? ' · ' + (w.cap ? w.cap + '发' : '∞') : ''),
          weaponIcon(g, j),
          j,
        )
      }),
    )
  }
  $('.loadout strong').textContent = u.role
  $('.loadout span').textContent = u.desc
  $('#details').hidden = !u.card
  $('#roster small').textContent = '0' + (i + 1) + ' / 03'
  $('#hangar').dataset.kit = u.kit || '0000'
  $('#bars').innerHTML = [
    ['耐久', u.hp, u.card ? 19500 : 1800],
    ['机动', Math.round(u.mobility ?? u.speed * 8), 90],
    ['推进', u.boost, 120],
    ['射程', u.reach, 75],
  ]
    .map(
      ([l, v, max]) =>
        '<div class="stat"><label>' +
        l +
        '</label><div class="meter"><span style="width:' +
        Math.min(100, Math.round((v * 100) / max)) +
        '%"></span></div><b>' +
        v +
        '</b></div>',
    )
    .join('')
  document.querySelectorAll('.pick').forEach((b, k) => b.setAttribute('aria-pressed', k === i))
}
$('#details').onclick = () => {
  const u = units[selected],
    c = u.card
  if (!c) return
  popup('UNIT  /  ' + c.id, '技能与武装', '<div id="spec"></div>', [['返回机库']])
  const add = (name, body, graphic, source) => {
    const p = document.createElement('p'),
      b = document.createElement('b')
    b.textContent = name
    p.append(b, document.createElement('br'), document.createTextNode(body))
    if (graphic || source) {
      const badge = document.createElement('i')
      if (graphic) drawWeapon(badge, graphic, source)
      else drawSkill(badge, source)
      p.classList.add(graphic ? 'weaponRow' : 'skillRow')
      p.prepend(badge)
    }
    $('#spec').append(p)
  }
  function burstLabel(w) {
    const { shots, first, interval } = w.sequence[0]
    const gaps = shots.slice(1).map((t,i) => Math.round(1000 * (t - shots[i])))
    const lo = Math.min(...gaps), hi = Math.max(...gaps)
    return '　' + shots.length + ' 连发　起手 ' + first.toFixed(3) + ' 秒　发间 ' +
      (lo === hi ? lo : lo + '–' + hi) + ' ms　每轮 ' + interval.toFixed(3) + ' 秒　' +
      (w.grouped ? '每轮耗弹 1' : '逐发耗弹')
  }
  const progress = room?.training(mechs[selected].asset.id)
  if (progress) add(progressText(progress), 'Lv.2 必杀技　Lv.3 技能一　Lv.4 技能二' +
    (progress.next ? '　下一级解锁 ' + progress.next : ''))
  add(grade(c) + ' · ' + c.title, '耐久 ' + u.hp + '　攻击 ' + c.attack + '　防御 ' + c.defense)
  const body = bodyFor(c)
  add('机体尺寸 · 客户端参数 ' + body.size,
    '模型全高 ' + body.top.toFixed(2) + ' m　' + bodyLabel(c) +
    '　主高按待机姿势估算，判定宽为对战换算值。' +
    (c.other ? '　变形后　' + bodyLabel(pack.catalog.get(c.other)) : ''))
  add(
    '机动与索敌 · 试玩换算',
    '步行 ' + u.speed.toFixed(2) + ' m/s　推进 ' + (u.speed * u.thrust).toFixed(2) + ' m/s' +
      '　推进槽 ' +
      u.boost + '　每秒消耗 ' + (c.burn || 24) + '　持续推进 ' + (u.boost / (c.burn || 24)).toFixed(2) + ' 秒' +
      '　响应 ' +
      u.response.toFixed(2) +
      '　资料索敌值 ' +
      u.lockRange +
      ' m（跟踪不限距离）',
  )
  if (u.kit && u.kit !== '0000') add('整备方案', kitLabel(u.kit))
  if (c.other)
    add('形态切换　·　R', c.other.toUpperCase() + '　' + (c.reversible ? '双向变形' : '本次出击仅可切换一次'))
  for (const [index, p] of c.passives.entries()) add(p.name + '　·　' + skillRequirement(p, index, 101, 0, false, progress?.level), p.desc, null, p)
  add(
    '武器时序 · 试算',
    '近战从出手开始计时。命中后切武器或点推进可收刀。射击间隔从上一发算起，空仓还要等装填。',
  )
  c.gear.forEach((g, i) => {
    if (!g) add(['近击', '主射', '副射', '必杀'][i], '缺少对应武器记录，使用试玩默认值', weaponIcon(g, i))
    const w = weaponSpec(g, i, mechs[selected].asset)
    const statusText = i < 3 ? effectDetail(g) : ''
    const cls = w.utility ? 'utility' : family(g)
    const kind = cls === 'cannon' ? 'heavy' : cls === 'solid' ? 'shell' : 'beam'
    const typeLabel = {
      cannon: '光炮',
      beam: '光束',
      solid: '实弹',
      scatter: '散弹 ×7',
      pods: w.pod?.blade ? '浮游刃' : '浮游炮',
      melee: '近战',
      utility: '辅助',
    }[cls]
    const shape = meleeShape(g, mechs[selected].combatScale)
    const reaches = cls === 'melee' && i < 3 ? w.sequence.flatMap(p => {
      const track = mechs[selected].trace?.(g,p)
      return p.hits.map((_,j)=>contactPose(shape,track?.strokes[j]).reach)
    }) : [shape.reach]
    const minReach = Math.min(...reaches).toFixed(2), maxReach = Math.max(...reaches).toFixed(2)
    const detail =
      cls === 'melee'
        ? (shape.orbit ? '　周身环扫 ' : '　触及 ') + minReach + (minReach===maxReach?'':'–'+maxReach) + ' m　' +
          (!w.cap ? '免耗气推进 0.15–1 秒，停步出刀　' : '原地即时出招　') +
          (!w.cap && w.sequence.length > 1 ? '收刀后 1.05 秒内可续段　' : '') +
          (w.continuousSpin ? '点按一次耗 1 发，连续硬直　' :
          (w.sequence.length > 1 ? (w.cap ? '每套耗 1 发，' : '') + '连按 ' + w.sequence.length + ' 段　' : '')) +
          w.sequence.map(p => p.hits.length).join(' + ') + ' 次判定'
        : cls === 'utility'
          ? ''
          : '　判定宽 ' + footprint(g, kind).width.toFixed(2) + ' m'
    if (g)
      add(
        (i === 3 ? ultNames[ultimateSpec(g).mode] : i + 1 + ' 号 · ' + typeLabel) + '　' + g.name,
        (statusText ? statusText + '　' : '') +
          '威力 ' +
          g.power +
          '　攻速 ' +
          g.factor.toFixed(2) +
          (i === 3 ? '' : detail) +
          (i < 3 && !w.utility ? '　每击倒地值 ' + w.stagger + ' / 1000' : '') +
          (i < 3 && cls === 'melee' ? '' : '　距离 ' + (i === 3 ? ultimateSpec(g).range : weaponDistance(g)) + ' m') +
          (w.pod
            ? '　追击间隔 ' + w.pod.cadence + ' 秒　最多同时 ' + w.pod.limit + ' 枚'
            : i !== 3 && !w.utility && w.path.speed
              ? '　' +
                (w.path.arc ? '抛物线' : w.path.guided ? '可追踪' : '直射') +
                ' ' +
                w.path.speed.toFixed(1) +
                ' m/s' +
                (w.path.explicit ? '（换算）' : '（估算）')
              : '') +
          (i === 3
            ? ''
            : (w.melee
                ? '　命中 / 可收刀 / 下一刀（秒） ' +
                  w.sequence
                    .map((p) => [p.hits[0], p.cancel, p.interval].map((v) => v.toFixed(2)).join(' / '))
                    .join(' → ')
                : w.utility
                  ? '　间隔 ' + w.delay.toFixed(2) + ' 秒'
                  : w.sequence[0].shots
                    ? burstLabel(w)
                    : '　起手 ' +
                    w.sequence[0].first.toFixed(2) +
                    (w.cap === 1 ? ' 秒　再次射击至少 ' : ' 秒　连射间隔 ') +
                    (w.cap === 1 ? Math.max(w.delay, w.refill + w.sequence[0].first) : w.delay).toFixed(3) +
                    ' 秒') +
              (w.cap
                ? '　弹量 ' +
                  w.cap +
                  '　' +
                  (w.full ? '整仓' : '单发') +
                  '装填 ' +
                  w.refill.toFixed(2) +
                  ' 秒'
                : '') +
              (w.radius ? '　爆风半径 ' + Number(w.radius.toFixed(2)) + ' m' : '') +
              (w.stagger ? '　' + (w.stagger >= 1000 ? '强制倒地' : '倒地值 +' + w.stagger) : '')),
        weaponIcon(g, i, mechs[selected].weapons?.[i]),
        g,
      )
  })
  add(
    c.reference ? 'V5.3 战斗参数 · 资料站分级' : 'V5.3 本地机体 · 兼容参数',
    '单发间隔按动作时长和武器表估算，未计入技能加成。有弹速记录时按每秒 60 帧换算，其余按类别估算。',
  )
}
const previews = []
function mapUI() {
  if (previews.length) $('#map img').src = previews[mapIndex]
  $('#map b').textContent = maps[mapIndex].name
  $('#map small').textContent = maps[mapIndex].id
    ? 'TRN ' + maps[mapIndex].id + '  /  切换场地'
    : '人机对战  /  1 VS 1'
}
const stageSelect = $('#stageSelect')
function releaseWorld(world) {
  world?.scene.traverse((obj) => {
    obj.geometry?.dispose()
    for (const mat of [obj.material].flat()) {
      mat?.map?.dispose()
      mat?.dispose()
    }
  })
}
let lastExtra = -1
async function switchStage(index) {
  if (stageSelect.disabled) return
  if (!worlds[index]) {
    stageSelect.disabled =
      $('#map').disabled =
      $('#go').disabled =
      $('#import').disabled =
      $('#quick').disabled =
      $('#review').disabled =
        true
    $('#map b').textContent = '正在装配场地…'
    try {
      await stagePack.preload?.('map_' + maps[index].id)
      const w = await loadStage(stagePack, maps[index])
      const cam = new T.PerspectiveCamera(50, 612 / 232, 0.1, 300)
      cam.position.set(11, 14 + (w.groundAt?.(0, 10) || 0), 22)
      cam.lookAt(0, w.groundAt?.(0, 0) || 0, 0)
      renderer.setSize(612, 232, false)
      renderer.render(w.scene, cam)
      previews[index] = canvas.toDataURL('image/jpeg', 0.87)
      if (lastExtra >= 0) {
        releaseWorld(worlds[lastExtra])
        worlds[lastExtra] = null
      }
      lastExtra = index
      worlds[index] = w
    } catch {
      sayMapError()
      index = mapIndex
    } finally {
      stageSelect.disabled =
        $('#map').disabled =
        $('#go').disabled =
        $('#import').disabled =
        $('#quick').disabled =
        $('#review').disabled =
          false
      resize()
    }
  }
  mapIndex = index
  stageSelect.value = String(index)
  mapUI()
  beep()
}
function sayMapError() {
  popup('TRN', '场地读取失败', '<p>当前资源包缺少这张地图的地形或贴图，已保留原场地。</p>', [['返回']])
}
stageSelect.onchange = () => switchStage(Number(stageSelect.value))
$('#map').onclick = () => switchStage((mapIndex + 1) % maps.length)
function preview(only) {
  const temp = new T.PerspectiveCamera(27, 1, 0.1, 300)
  units.forEach((u, i) => {
    if (only !== undefined && only !== i) return
    const b = document.createElement('button')
    b.className = 'pick'
    b.setAttribute('aria-label', u.name)
    b.innerHTML = '<span>' + u.name + '</span>'
    if (u.name.length > 6) b.classList.add('long')
    if (renderer) {
      let model = mechs[i].root
      hangar.add(model)
      model.rotation.y = -0.52
      renderer.setSize(246, 246, false)
      temp.position.set(0, 3, 5.67)
      temp.lookAt(0, 2.58, 0)
      renderer.render(hangar, temp)
      const img = new Image()
      img.src = canvas.toDataURL()
      img.alt = ''
      b.prepend(img)
      capturePilot(model, renderer)
    }
    b.onclick = () => {
      beep(380 + i * 110, 0.14, 730)
      select(i)
      room?.remember(mechs[i].asset?.id)
    }
    if (only === undefined) $('#choices').append(b)
    else $('#choices').children[i].replaceWith(b)
  })
  if (renderer && only === undefined)
    for (let { scene } of worlds) {
      renderer.setSize(612, 232, false)
      temp.aspect = 612 / 232
      temp.fov = 40
      temp.position.set(22, 11, 22)
      temp.lookAt(-8, 4, -5)
      temp.updateProjectionMatrix()
      renderer.render(scene, temp)
      previews.push(canvas.toDataURL())
    }
}
const defaults = units.map((u) => ({ ...u })),
  originals = mechs.slice()
const library = $('#library'),
  filter = $('#filter'),
  codes = $('#codes'),
  feedback = $('#feedback'),
  install = $('#install')
let room, opponent
const photoCam = new T.PerspectiveCamera(27, 1, 0.1, 100)
photoCam.position.set(0, 3, 6.1)
photoCam.lookAt(0, 2.6, 0)
async function renderPortrait(id) {
  const current = mechs.findIndex((m) => m.asset?.id === id)
  if (current >= 0) return $('#choices').children[current].querySelector('img').src
  const source = pack
  if (source.online) return './portraits/' + id + '.webp'
  const asset = await loadUnit(source, id, () => {})
  let m
  try {
    if (!$('#collection').open || source !== pack || page !== 'hangar') throw Error('已退出')
    m = imported(asset)
    mechs[selected].root.removeFromParent()
    hangar.add(m.root)
    m.root.rotation.y = -0.47
    renderer.setSize(196, 196, false)
    renderer.render(hangar, photoCam)
    return canvas.toDataURL()
  } finally {
    if (m) {
      m.root.removeFromParent()
      m.dispose()
      hangar.add(mechs[selected].root)
      resize()
    } else asset.dispose()
  }
}
async function workshopModel(id) {
  const source = pack
  await source.preload?.(id)
  const asset = await loadUnit(source, id, () => {})
  let model
  try {
    model = imported(asset)
  } catch (e) {
    asset.dispose()
    throw e
  }
  const cam = new T.PerspectiveCamera(29, 1, 0.1, 100)
  cam.position.set(0, 3, 11.1)
  cam.lookAt(0, 1.72, 0)
  return {
    draw(pic, code, angle, time = 0.15) {
      paint(asset, code)
      model.preview(0, time)
      model.root.rotation.y = angle
      mechs[selected].root.removeFromParent()
      hangar.add(model.root)
      try {
        // Copy the live render directly, avoiding PNG encoding and resizing WebGL while dragging.
        const size = Math.min(canvas.width, canvas.height, 640)
        const edge = size / renderer.getPixelRatio()
        renderer.setViewport(0, 0, edge, edge)
        renderer.render(hangar, cam)
        if (pic.width !== size || pic.height !== size) pic.width = pic.height = size
        const ctx = pic.getContext('2d')
        ctx.clearRect(0, 0, size, size)
        ctx.drawImage(canvas, 0, canvas.height - size, size, size, 0, 0, size, size)
      } finally {
        model.root.removeFromParent()
        hangar.add(mechs[selected].root)
        renderer.setViewport(
          0,
          0,
          canvas.width / renderer.getPixelRatio(),
          canvas.height / renderer.getPixelRatio(),
        )
        renderer.render(hangar, camera)
      }
    },
    dispose() {
      model.dispose()
    },
  }
}
function refit(id, code) {
  for (const [i, m] of mechs.entries()) {
    if (m.asset?.id !== id) continue
    paint(m.asset, code)
    Object.assign(units[i], fitted(m.asset.card, defaults[i], code), {
      name: id.toUpperCase(),
      en: units[i].en,
    })
    preview(i)
  }
  select(selected)
}
async function assemble(ids, active) {
  const pending = new Map()
  let nextOpponent
  const load = async (id) => {
    await pack.preload?.(id)
    const a = await loadUnit(pack, id, () => {})
    try {
      return imported(a)
    } catch (e) {
      a.dispose()
      throw e
    }
  }
  try {
    for (const [i, id] of ids.entries()) {
      if ((!pack.online || i === active) && mechs[i].asset?.id !== id) pending.set(i, await load(id))
    }
    const enemyId = pack.pilots.find(
      (n) => !ids.includes(n) && pack.catalog?.has(n) && pack.catalog.get(n).gear[1],
    )
    if (enemyId && !pack.online) {
      const enemy = await load(enemyId)
      nextOpponent = {
        model: enemy,
        unit: { ...tune(enemy.asset.card, defaults[1]), name: enemyId.toUpperCase() },
      }
    }
    await expandStages()
  } catch (e) {
    for (const m of pending.values()) m.dispose()
    nextOpponent?.model.dispose()
    throw e
  }
  opponent?.model.dispose()
  opponent = nextOpponent
  for (const [i, m] of pending) equip(m, i, false)
  select(active)
  $('#hint span').hidden = true
}
let stagePack
let pack,
  busy = false
async function expandStages() {
  if (!pack || stagePack === pack) return
  const entries = []
  for (const c of pack.online ? stages.slice(0, 1) : stages) {
    try {
      feedback.textContent = '加载地图 · ' + c.name
      const world = await loadStage(pack, c)
      const cam = new T.PerspectiveCamera(50, 612 / 232, 0.1, 300)
      cam.position.set(...(c.id === '0122' ? [8, 13, 28] : [14, 15, 23]))
      cam.lookAt(0, 2, 0)
      renderer.setSize(612, 232, false)
      renderer.render(world.scene, cam)
      entries.push([world, c, canvas.toDataURL()])
    } catch (e) {
      console.warn(c.id, e.message)
    }
  }
  if (!entries.length) return
  const old = worlds.splice(2)
  for (const world of old) releaseWorld(world)
  lastExtra = -1
  previews.length = maps.length = 2
  for (const [world, c, img] of entries) {
    maps.push(c)
    worlds.push(world)
    previews.push(img)
  }
  for (const c of pack.online ? [...stages.slice(1), ...extraStages] : extraStages) {
    maps.push(c)
    worlds.push(null)
    previews.push('')
  }
  stageSelect.hidden = false
  stageSelect.replaceChildren(...maps.map((m, i) => new Option((m.id || 'OR') + ' · ' + m.name, i)))
  mapIndex = 2
  stageSelect.value = '2'
  stagePack = pack
  mapUI()
  resize()
}
function list() {
  const q = filter.value
    .trim()
    .toLowerCase()
    .replace(/\.mod$/, '')
  const title = (n) => pack.catalog?.get(n)?.title || ''
  const rank = $('#libRank').value
  const names = (
    q
      ? pack.names.filter(
          (n) =>
            n.includes(q) ||
            title(n).toLowerCase().includes(q) ||
            searchable(pack.catalog?.get(n)).toLowerCase().includes(q),
        )
      : pack.pilots
  ).filter((n) => !rank || pack.catalog?.get(n)?.rank === rank)
  names.sort((a, b) => Number(pack.pilotSet.has(b)) - Number(pack.pilotSet.has(a)))
  const candidates = names.filter((n) => n.startsWith(q)).concat(names.filter((n) => !n.startsWith(q)))
  codes.replaceChildren(
    ...candidates.map(
      (n) =>
        new Option(
          (pack.catalog?.has(n) ? grade(pack.catalog.get(n)) + '　' : '') + n.toUpperCase() + '　' + title(n),
          n,
        ),
    ),
  )
  install.disabled = !names.length
  feedback.textContent = names.length
    ? (q ? '匹配 ' : '已筛选 ') +
      names.length +
      ' 个模型' +
      (pack.online ? '。选好后点「装配到机库」下载。' : '。选择含待机、移动和射击动作的人形机体。')
    : '没有匹配的机体或武器。'
}
function equip(model, i = selected, finalize = true) {
  mechs[selected].root.removeFromParent()
  mechs[i].root.removeFromParent()
  mechs[i].dispose?.()
  mechs[i] = model
  const a = model.asset
  const kit = room?.kit(a?.id)
  if (a) paint(a, kit)
  units[i] = a
    ? {
        ...(a.card ? fitted(a.card, defaults[i], kit) : defaults[i]),
        name: a.id.toUpperCase(),
        en: pack?.online ? 'ORBIT' : 'LOCAL',
        desc: a.card?.title || a.clips.size + ' 段动作 · ' + a.nodes.length + ' 个节点',
      }
    : defaults[i]
  preview(i)
  if (!finalize) return
  select(selected)
  library.close()
  beep()
}
function lock(v) {
  busy = v
  for (const s of [
    '#dismiss',
    '#pack',
    '#libRank',
    '#filter',
    '#codes',
    '#restore',
    '#install',
    '#team',
    '#squads',
  ])
    $(s).disabled = v
  install.disabled = v || !codes.value
}
library.oncancel = (e) => {
  if (busy) e.preventDefault()
}
$('#import').onclick = () => {
  $('#slot').textContent = '当前 · ' + units[selected].name
  $('#basePick').hidden = !!pack?.online
  $('#basePick').value = String(selected)
  $('#restore').hidden = !!pack?.online || !mechs[selected].asset
  if (pack) list()
  library.showModal()
  if (pack) filter.select()
}
$('#basePick').replaceChildren(...defaults.map((u, i) => new Option('内置机体 · ' + u.name, i)))
$('#basePick').onchange = () => {
  const i = +$('#basePick').value
  select(i)
  equip(originals[i])
  library.close()
}
$('#dismiss').onclick = () => library.close()
$('#restore').onclick = () => equip(originals[selected])
filter.oninput = list
$('#libRank').onchange = list
$('#pack').onchange = async (e) => {
  if (!e.target.files.length) return
  lock(true)
  feedback.textContent = '正在读取本地索引…'
  try {
    pack = e.target.files[0].online ? e.target.files[0] : await openPack(e.target.files)
    try {
      pack.catalog ??= await readCatalog(pack)
    } catch (e) {
      console.warn(e.message)
    }
    if (pack.catalog) {
      applyReference(pack.catalog)
      bindSkillImages(pack)
      bindWeaponImages(pack)
    }
    configureSquads()
    room?.dispose()
    room = collection(pack, presets, {
      apply: assemble,
      preview: workshopModel,
      renderer,
      restore: () => renderer.render(hangar, camera),
      refit,
      portrait: renderPortrait,
      beep,
      home: () => {
        if (page !== 'hangar') show('hangar')
      },
    })
    $('#roomOpen').hidden = $('#drawOpen').hidden = !room
    $('#catalog').hidden = false
    $('#team').hidden = pack.online || !presets.every((n) => pack.names.includes(n))
    $('#squads').hidden = true
    $('#squads').value = '0'
    $('#squads').onchange()
    list()
  } catch (err) {
    feedback.textContent = err.message
  } finally {
    e.target.value = ''
    lock(false)
    if (pack) filter.focus()
  }
}
install.onclick = async () => {
  lock(true)
  feedback.textContent = '正在读取网格和贴图…'
  let asset
  try {
    const existing = mechs.findIndex((model) => model.asset?.id === codes.value)
    if (room && existing >= 0) {
      select(existing)
      room.remember(codes.value)
      library.close()
      beep()
      return
    }
    if (pack.online) {
      feedback.textContent = '下载中　' + codes.value.toUpperCase()
      await pack.preload(codes.value)
    }
    asset = await loadUnit(
      pack,
      codes.value,
      (i, n) => (feedback.textContent = '正在绑定骨骼动作　' + i + ' / ' + n),
    )
    await expandStages()
    equip(imported(asset))
    room?.remember(asset.id)
  } catch (err) {
    asset?.dispose()
    feedback.textContent = err.message || '导入失败，请检查资源包是否匹配。'
  } finally {
    lock(false)
  }
}
const squads = [...starters]
const quick = $('#quick')
function configureSquads() {
  squads.length = 5
  pack.pilots = pack.catalog ? compatible(pack) : pack.names
  const pilots = pack.pilots.filter((n) => !starters.flat().includes(n))
  pack.pilotSet = new Set(pack.pilots)
  for (let i = 0; i < pilots.length; i += 3)
    squads.push([pilots[i], pilots[i + 1] || pilots[0], pilots[i + 2] || pilots[1] || pilots[0]])
  quick.replaceChildren()
  $('#squads').replaceChildren()
  for (const [i, ids] of squads.entries()) {
    const text = String(i + 1).padStart(2, '0') + '　' + ids.join(' / ').toUpperCase()
    $('#squads').add(new Option(text, i))
    quick.add(new Option('快捷组 ' + text, i))
  }
}
quick.onchange = () => {
  $('#import').click()
  $('#squads').value = quick.value
  $('#squads').onchange()
  $('#team').click()
}
$('#squads').onchange = () => {
  $('#team small').textContent = (
    room && $('#squads').value === '0' ? room.team : squads[Number($('#squads').value)]
  )
    .join(' / ')
    .toUpperCase()
}
$('#team').onclick = async () => {
  lock(true)
  const roster = []
  try {
    if (room && $('#squads').value === '0' && room.team.some((id, i) => id !== presets[i])) {
      await assemble(room.team, room.selected)
      library.close()
      return
    }
    const picks = squads[Number($('#squads').value)]
    if (pack.online) await Promise.all(picks.map(pack.preload))
    for (const id of picks) {
      const asset = await loadUnit(
        pack,
        id,
        (i, n) => (feedback.textContent = id.toUpperCase() + '　动作 ' + i + ' / ' + n),
      )
      try {
        roster.push(imported(asset))
      } catch (err) {
        asset.dispose()
        throw err
      }
    }
    await expandStages()
    roster.forEach((model, i) => equip(model, i, false))
    opponent?.model.dispose()
    opponent = null
    select(room?.selected || 0)
    quick.hidden = true
    quick.value = $('#squads').value
    quick.dataset.current = quick.value
    $('#hint span').hidden = true
    library.close()
    beep()
  } catch (err) {
    quick.value = quick.dataset.current || '0'
    for (const model of roster) model.dispose()
    feedback.textContent = err.message || '其中一台模型未能读取，请单独选择。'
  } finally {
    lock(false)
  }
}
filter.onkeydown = (e) => {
  if (e.key === 'Enter' && !install.disabled) install.click()
}
preview()
mapUI()
select(0)
show('hangar')
if (!renderer) {
  $('#hint').textContent = '需要支持 WebGL 2 的浏览器'
  $('#go').disabled = true
}
const viewer = $('#viewer')
viewer.onpointerdown = (e) => {
  viewer.setPointerCapture(e.pointerId)
  drag = { x: e.clientX, y: e.clientY, turn, elevation }
}
viewer.onpointermove = (e) => {
  if (drag) {
    turn = drag.turn + (e.clientX - drag.x) * 0.012
    if (studio) {
      manualOrbit = true
      elevation = Math.max(-0.16, Math.min(0.84, drag.elevation + (e.clientY - drag.y) * 0.005))
      studioCamera(viewer.clientWidth, viewer.clientHeight)
    }
  }
}
viewer.onlostpointercapture = () => (drag = null)
// Keep taps in the control layer. Do not consume pinch-to-restore when the browser is already zoomed.
const normalScale = () => !window.visualViewport || window.visualViewport.scale <= 1.01
const playSurface = (node) => node?.closest?.('#game,#viewer')
const cancelGesture = (e) => {
  if (e.cancelable && normalScale() && playSurface(e.target)) e.preventDefault()
}
for (const event of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick'])
  document.addEventListener(event, cancelGesture, { passive: false, capture: true })
document.addEventListener(
  'touchmove',
  (e) => {
    if (e.touches.length > 1) cancelGesture(e)
  },
  { passive: false, capture: true },
)
// Safari may synthesize zoom for rapid taps even with touch-action on children.
// These controls handle pointer events. Cancelling touchend cannot drop an attack.
document.addEventListener(
  'touchend',
  (e) => {
    if (
      e.target.closest?.('#weapons,#pad,#game #actions button:not(#transform),#viewer') ||
      e.target.id === 'hud'
    )
      cancelGesture(e)
  },
  { passive: false, capture: true },
)
const fullView = $('#fullView')
function syncFullView() {
  const on = !!document.fullscreenElement
  fullView.hidden = !document.fullscreenEnabled || !document.documentElement.requestFullscreen
  fullView.title = on ? '退出全屏' : '全屏'
  fullView.setAttribute('aria-label', fullView.title)
  fullView
    .querySelector('path')
    .setAttribute('d', on ? 'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5' : 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5')
  resize()
}
fullView.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else {
      await document.documentElement.requestFullscreen()
      ownsScreen = true
    }
  } catch {}
  syncFullView()
}
document.addEventListener('fullscreenchange', syncFullView)
window.visualViewport?.addEventListener('resize', resize)
syncFullView()
const phoneControls = matchMedia('(pointer:coarse)')
let allowPortrait = false,
  ownsScreen = false,
  locked = false,
  screenRequest = 0
function checkOrientation() {
  const wait = !!match && phoneControls.matches && !allowPortrait && innerHeight > innerWidth
  $('#turnPhone').hidden = !wait
  $('#hud').inert = wait
  match?.waitForLandscape(wait)
}
window.addEventListener('resize', checkOrientation)
$('#keepPortrait').onclick = () => {
  allowPortrait = true
  checkOrientation()
}
$('#turnBack').onclick = () => leave()
async function preferLandscape() {
  if (!phoneControls.matches) return
  const request = ++screenRequest
  const root = document.documentElement
  if (!document.fullscreenElement && document.fullscreenEnabled && root.requestFullscreen) {
    try {
      await root.requestFullscreen()
      ownsScreen = document.fullscreenElement === root
    } catch {}
  }
  if (request !== screenRequest) {
    if (!match) releaseScreen()
    return
  }
  try {
    if (screen.orientation?.lock) {
      await screen.orientation.lock('landscape')
      locked = true
    }
  } catch {}
  if (!match) releaseScreen()
  else checkOrientation()
}
function releaseScreen() {
  screenRequest++
  if (locked) {
    try {
      screen.orientation.unlock()
    } catch {}
  }
  if (ownsScreen && document.fullscreenElement === document.documentElement)
    document.exitFullscreen().catch(() => {})
  locked = ownsScreen = false
}
function leave(next = 'hangar') {
  match?.dispose()
  match = null
  checkOrientation()
  releaseScreen()
  show(next)
  if (next === 'hangar' && room) select(selected)
}
function start(arena = null, nextForm = null) {
  if (match) match.dispose()
  allowPortrait = false
  show('game')
  beep(225, 0.34, 890)
  const pilot = mechs[selected].asset?.id
  match = battle({
    arena,
    level: room && pack.catalog.has(pilot) ? room.training(pilot).level : undefined,
    models: mechs,
    async loadOther(card) {
      if (nextForm) return nextForm
      const alt = pack.catalog.byId.get(card.nextId)
      await pack.preload?.(alt.code)
      const asset = await loadUnit(pack, alt.code, () => {}, alt)
      try {
        const model = imported(asset)
        const kit = units[selected].kit
        paint(asset, kit)
        return { model, unit: { ...fitted(alt, defaults[selected], kit), name: alt.code.toUpperCase() } }
      } catch (err) {
        asset.dispose()
        throw err
      }
    },
    opponent,
    world: worlds[mapIndex],
    selected,
    mapIndex,
    camera,
    beep,
    sample,
    silence,
    popup,
    exit: arena?.returnToRoom || (() => leave()),
    finish(r) {
      const reward = room?.reward(r.result === '胜利', pilot)
      r.name = units[r.u].name
      r.mapName = maps[r.m].name
      history.unshift(r)
      history = history.slice(0, 30)
      try {
        localStorage.setItem('orbitRush.rounds', JSON.stringify(history))
      } catch {
        saveError = true
      }
      const card = mechs[selected].asset?.card
      showResult({
        r, reward, model: mechs[selected].root,
        name: card?.title ? grade(card) + ' · ' + card.title : r.name,
        actions: arena ? [['返回房间', arena.returnToRoom]] : [
          ['再来一局', start],
          ['查看战报', () => leave('report')],
          ['返回机库', () => leave()],
        ],
        cancel: arena?.returnToRoom || (() => leave()),
      })
    },
  })
  checkOrientation()
  preferLandscape()
}
function openStages() {
  stageSelect.hidden = false
  stageSelect.replaceChildren(...maps.map((m, i) => new Option(m.name, i)))
  stageSelect.value = String(mapIndex)
  $('#stageDialog').showModal()
}
$('#stageBack').onclick = () => $('#stageDialog').close()
$('#rollStage').onclick = () =>
  switchStage((mapIndex + 1 + Math.floor(Math.random() * (maps.length - 1))) % maps.length)
$('#stageGo').onclick = () => {
  if (!stageSelect.disabled) {
    $('#stageDialog').close()
    start()
  }
}
$('#go').onclick = openStages
let last = performance.now(),
  still = matchMedia('(prefers-reduced-motion:reduce)').matches
function frame(t) {
  let dt = Math.max(0, Math.min(0.08, (t - last) / 1000))
  last = t
  if (page === 'hangar') {
    if (!still) anim += dt
    let m = mechs[selected]
    if (studio) {
      if (playing) {
        clock += dt * speed
        if (clock >= duration()) {
          clock %= duration()
          if (showcase) {
            clip = (clip + 1) % (m.periods || periods).length
            for (const [k, b] of [...$('#clips').children].entries())
              b.setAttribute('aria-pressed', k === clip)
          }
        }
        if (showcase && !manualOrbit) {
          const angle = [0.22, -0.62, -0.86, -2.33, -0.64, -0.82, -0.83, -0.69][clip]
          turn += (angle - turn) * (1 - Math.exp(-dt * speed * 4))
        }
      }
      m.preview(clip, Math.min(clock, duration() - 0.00001), showcase ? '' : raw.value)
      scrub.value = Math.round((clock / duration()) * 1000)
      $('.scrub output').textContent = clock.toFixed(2) + ' / ' + duration().toFixed(2) + ' s'
    } else m.preview(0, anim)
    m.root.rotation.y = turn
    if (studio) m.previewFX?.(camera, playing ? sample : null)
    renderer.render(hangar, camera)
  } else if (match && !match.paused && !match.waiting) {
    match.update(dt)
    renderer.render(worlds[mapIndex].scene, camera)
  }
  requestAnimationFrame(frame)
}
if (renderer) requestAnimationFrame(frame)
