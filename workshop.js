import { bodyFor } from './body.js'
import { describe } from './weapon-effects.js'
import { Color, Float32BufferAttribute } from 'three'
import { tune, skillRequirement } from './catalog.js'
import { grade } from './reference.js'

// Only choice indices travel over the wire. Both pilots compute the same stats locally.
export const standard = '0000'
export const kitOK = (code) => typeof code === 'string' && /^[0-3][0-3][0-5]{2}$/.test(code)
export const parts = [
  ['标准', '保持原始属性', 1, 1, 1],
  ['装甲', '耐久 +8%　机动 −5%', 1.08, 0.95, 1],
  ['轻量', '机动 +8%　耐久 −5%', 0.95, 1.08, 1],
  ['燃料', '推进 +12%　机动 −4%', 1, 0.96, 1.12],
]
export const chips = [
  { name: '空槽', desc: '不附加技能' },
  { name: '回充', desc: 'SP 1 格 · 推进恢复 +15%', mod: 'charge', rate: 1.15 },
  { name: '疾行', desc: 'SP 1 格 · 移速 +6%', mod: 'speed', rate: 1.06 },
  { name: '护盾', desc: 'SP 1 格 · 受到伤害 −5%', mod: 'armor', rate: 0.95 },
].map((c, i) => ({ ...c, hp: 100, effect: '', id: -i, chip: true }))
export const colors = ['#ffffff', '#65cfff', '#ff7775', '#ffc252', '#79e8b2', '#b899ff']
const names = ['原色', '极光蓝', '珊瑚红', '琥珀金', '薄荷绿', '紫晶']
export function fitted(card, defaults, code = standard) {
  const u = tune(card, defaults)
  if (!kitOK(code)) code = standard
  const [, , hp, speed, boost] = parts[code[0]]
  u.hp = Math.round(u.hp * hp)
  u.speed *= speed
  u.mobility *= speed
  u.boost = Math.round(u.boost * boost)
  u.kit = code
  return u
}
export function kitLabel(code = standard) {
  return parts[code[0]][0] + ' / ' + chips[code[1]].name
}
export function fitSkill(unit, mods, sp) {
  const chip = chips[unit.kit?.[1]]
  if (!chip?.mod) return
  if (sp >= 100 / 3) {
    mods[chip.mod] *= chip.rate
    mods.active.push(chip)
  }
  return chip
}
// MOD vertices are rigidly bound to one joint. Apply hue to the model alone,
// without touching shared textures, weapon effects or the silhouette material.
export function paint(asset, code = standard) {
  if (!asset) return
  const { geometry, surfaces, nodes } = asset
  const swatch = code.slice(2)
  if ((geometry.userData.paint || '00') === swatch) return
  geometry.userData.paint = swatch
  if (swatch === '00') geometry.deleteAttribute('color')
  else {
    const leg = []
    nodes.forEach(({ name, parent }, i) => {
      leg[i] = !!leg[parent] || /^(bip)?[lr]1[1-4]|thigh|calf|foot/i.test(name)
    })
    const skin = geometry.attributes.skinIndex
    const buf = new Float32Array(skin.count * 3)
    const hues = [new Color(colors[swatch[0]]), new Color(colors[swatch[1]])]
    for (let i = 0; i < skin.count; i++) hues[leg[skin.getX(i)] ? 1 : 0].toArray(buf, i * 3)
    if (geometry.attributes.color) {
      geometry.attributes.color.array.set(buf)
      geometry.attributes.color.needsUpdate = true
    } else geometry.setAttribute('color', new Float32BufferAttribute(buf, 3))
  }
  for (const mat of surfaces)
    if (mat.vertexColors !== (swatch !== '00')) {
      mat.vertexColors = swatch !== '00'
      mat.needsUpdate = true
    }
}
const $ = (s) => document.querySelector(s)
export function workshop({ card, training, kit, commit, preview, beep }) {
  const dialog = $('#factory')
  let id,
    code,
    rig,
    job = 0,
    angle = 0,
    drag = null
  let queued
  function draw() {
    if (!rig) return
    rig.draw(pic, code, angle)
    pic.dataset.loaded = 'true'
  }
  function render() {
    const c = card(id),
      u = fitted(c, {}, code),
      stock = fitted(c, {})
    $('#partHint').textContent = parts[code[0]][1]
    $('#chipHint').textContent = chips[code[1]].desc
    const body = bodyFor(c)
    $('#fitBody').replaceChildren(...[
      ['模型全高', body.top], ['机体主高', body.height], ['判定宽', body.width],
    ].map(([label, value]) => {
      const el = document.createElement('div')
      const number = document.createElement('b')
      number.textContent = value.toFixed(2)
      el.append(label, number)
      return el
    }))
    $('#fitValues').replaceChildren(
      ...[
        ['耐久', stock.hp, u.hp, 21000],
        ['机动', Math.round(stock.mobility ?? stock.speed * 8), Math.round(u.mobility ?? u.speed * 8), 110],
        ['推进', stock.boost, u.boost, 155],
      ].map(([label, raw, val, max]) => {
        const el = document.createElement('div')
        el.textContent = label
        el.style.setProperty('--level', Math.min(val / max, 1) * 100 + '%')
        const b = document.createElement('b')
        b.className = val < raw ? 'minus' : val > raw ? 'plus' : ''
        b.textContent = val === raw ? val : raw + ' → ' + val
        el.append(b)
        return el
      }),
    )
    for (const el of dialog.querySelectorAll('[data-choice]'))
      el.setAttribute('aria-pressed', code[el.dataset.slot] === el.dataset.choice)
    $('#fitSave').disabled = code === kit(id)
    draw()
  }
  function choices(parent, i, labels) {
    $(parent).replaceChildren(
      ...labels.map((label, j) => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.dataset.choice = j
        btn.dataset.slot = i
        btn.title = label
        btn.setAttribute('aria-label', label)
        if (i > 1) btn.style.background = colors[j]
        else btn.textContent = label
        btn.onclick = () => {
          code = code.slice(0, i) + j + code.slice(i + 1)
          render()
        }
        return btn
      }),
    )
  }
  choices(
    '#partChoices',
    0,
    parts.map((p) => p[0]),
  )
  choices(
    '#chipChoices',
    1,
    chips.map((c) => c.name),
  )
  choices('#bodyChoices', 2, names)
  choices('#legChoices', 3, names)
  const pic = $('#paintView')
  pic.onpointerdown = (e) => {
    pic.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, angle, id: e.pointerId }
  }
  pic.onpointermove = (e) => {
    if (e.pointerId === drag?.id) {
      angle = drag.angle + (e.clientX - drag.x) * 0.017
      if (!queued)
        queued = requestAnimationFrame(() => {
          queued = null
          draw()
        })
    }
  }
  pic.onlostpointercapture = () => (drag = null)
  $('#fitClose').onclick = () => dialog.close()
  $('#fitDefault').onclick = () => {
    code = standard
    render()
  }
  $('#fitSave').onclick = () => {
    commit(id, code)
    beep()
    dialog.close()
  }
  function release() {
    job++
    rig?.dispose()
    rig = null
    drag = null
    cancelAnimationFrame(queued)
    queued = null
    delete pic.dataset.loaded
    pic.width = pic.height = 1
  }
  dialog.onclose = () => {
    if (!dialog.open) release()
  }
  return async (unit) => {
    release()
    id = unit
    code = kit(id)
    angle = 0.2
    const c = card(id)
    $('#fitName').textContent = grade(c) + ' · ' + c.title
    $('#fitInnate').textContent =
      c.passives.map((s, i) => s.name + ' ' + skillRequirement(s, i, 101, 0, false, training(id).level)).join('　/　') || '无固有技能'
    $('#fitGear').textContent = c.gear
      .map((g, i) =>
        g ? i + 1 + ' ' + g.name + (i < 3 && describe(g) ? '（' + describe(g) + '）' : '') : '',
      )
      .filter(Boolean)
      .join('　')
    $('#paintTip').textContent = '正在装配预览…'
    dialog.querySelector('details').open = false
    dialog.showModal()
    dialog.scrollTop = 0
    render()
    const current = job
    try {
      const next = await preview(unit)
      if (job !== current || !dialog.open) {
        next.dispose()
        return
      }
      rig = next
      draw()
      $('#paintTip').textContent = '左右拖动旋转'
    } catch {
      if (current === job) $('#paintTip').textContent = '预览加载失败，仍可保存方案'
    }
  }
}
