import { drawGold } from './progression.js'
import frame from './capsule-frame.json'
import { capsuleStage } from './capsule-stage.js'
import { grade } from './reference.js'

const $ = s => document.querySelector(s)
const still = matchMedia('(prefers-reduced-motion: reduce)')
export function capsule({pack, renderer, restore, beep, preview, portrait, inspect, draw, refreshPool, saved}) {
  const modal = $('#capsuleShow'), picture = $('#dispenser'), screen = $('#rollScreen')
  const prize = $('#prizeCanvas'), art = $('.prizeFigure img')
  $('#boxPreview').style.setProperty('--prize-frame', 'url("' + frame + '")')
  const sparks = document.createElement('div')
  sparks.className = 'sparkField'
  for (let i = 0; i < 36; i++) {
    const dot = document.createElement('i')
    dot.style.setProperty('--angle', i * 137.5 + 'deg')
    dot.style.setProperty('--delay', (i * 37 % 250) + 'ms')
    dot.style.setProperty('--reach', (26 + (i * 23 % 32)) + 'vmin')
    sparks.append(dot)
  }
  $('.prizeDock').querySelector('.rays').after(sparks.cloneNode(true))
  $('#rollScreen').after(sparks)
  let stage, preparing, disposed = false, raf, redraw, count, prizes, current, rig, revision = 0
  let waiting, featured, pending
  const phase = () => modal.dataset.phase
  function enter(next) {
    modal.dataset.phase = next
  }
  function refresh() {
    if (disposed || !picture.clientWidth) return
    if (stage) {
      stage.draw(picture, 'idle', 0)
      picture.dataset.loaded = 'true'
    } else if (!preparing) {
      preparing = capsuleStage(pack, renderer, restore).then(result => {
        if (disposed) return result.dispose()
        stage = result
        refresh()
      }).catch(() => { preparing = null })
    }
  }
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(redraw)
    redraw = requestAnimationFrame(() => {
      refresh()
      if (phase() === 'ready') stage?.draw(screen, 'ready', 40)
    })
  })
  observer.observe(picture)
  function release() {
    revision++
    cancelAnimationFrame(raf)
    rig?.dispose()
    rig = null
    prize.hidden = true
    art.hidden = false
    art.removeAttribute('src')
  }
  function close() {
    clearTimeout(waiting)
    pending?.then(model => model?.dispose())
    pending = null
    release()
    enter('off')
    modal.close()
  }
  function select(index) {
    release()
    current = index
    const id = prizes[index], unit = pack.catalog.get(id), request = revision
    const rank = grade(unit)
    modal.dataset.rank = unit.rank
    $('.prizeName strong').textContent = rank
    $('.prizeName h2').textContent = unit.title || id.toUpperCase()
    $('#prizeSpecs').textContent = '耐久 ' + unit.hp + '　/　' + unit.gear.slice(0,3).filter(Boolean).map(w => w.name).join(' · ')
    $('#prizeNote').textContent = (prizes.length > 1 ? prizes.length + ' 台机体' : '') + (saved() ? '已加入我的房间' : '已获得，存档失败，仅本次有效')
    Array.from($('#prizeList').children).forEach((el,i) => el.setAttribute('aria-pressed', i === current))
    const thumb = $('#prizeList').children[current].querySelector('img')
    if (thumb.src) art.src = thumb.src
    const load = pending || preview(id)
    pending = null
    load.then(model => {
      if (!model) return
      if (revision !== request) return model.dispose()
      rig = model
      const start = performance.now()
      const rotate = now => {
        const time = still.matches ? 2 : Math.max(0, now - start) / 1000
        const angle = -0.34 + (still.matches ? 0 : 0.19 * Math.sin(time * 1.2)) - 2.25 * Math.max(0, 1 - time / 0.85) ** 3
        rig.draw(prize, undefined, angle, time)
        prize.hidden = false
        art.hidden = true
        if (!still.matches && time < 5) raf = requestAnimationFrame(rotate)
      }
      rotate(start)
    }).catch(() => {}) // A missing model leaves its cached portrait and the full award controls.
  }
  function reveal() {
    if (!['loading','roll','ready','split'].includes(phase())) return
    cancelAnimationFrame(raf)
    clearTimeout(waiting)
    enter('prize')
    refreshPool()
    const list = $('#prizeList')
    list.replaceChildren(...prizes.map((id, i) => {
      const el = document.createElement('button'), unit = pack.catalog.get(id)
      el.type = 'button'
      el.setAttribute('aria-label', unit.title || id)
      el.innerHTML = '<img alt=""><b></b>'
      el.lastChild.textContent = grade(unit)
      el.onclick = () => select(i)
      portrait(id).then(url => {
        if (!el.isConnected) return
        el.firstChild.src = url
        if (phase() === 'prize' && current === i) art.src = url
      }).catch(() => {})
      return el
    }))
    list.hidden = prizes.length === 1
    select(featured)
    beep(523, 0.36, 784)
    beep(784, 0.55, 1046)
    $('#finishDraw').focus({preventScroll:true})
  }
  function run(next, duration, update, done) {
    enter(next)
    let start
    function tick(now) {
      if (phase() !== next) return
      start ??= now
      const t = Math.min(duration, (now - start) / 1000)
      try { update(t) } catch { return reveal() }
      if (t >= duration) done()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
  }
  function ready() {
    enter('ready')
    $('#rollStatus').textContent = ''
    beep(440, 0.2, 880)
    $('#openEgg').focus({preventScroll:true})
  }
  function openEgg() {
    if (phase() !== 'ready') return
    if (still.matches || !stage) return reveal()
    let burst = false
    beep(300, 0.5, 1200)
    run('split', 1.22, t => {
      if (!burst && t > 0.68) {
        burst = true
        beep(1250, 0.32, 250)
      }
      stage.draw(screen, 'split', t / 1.22 * 55)
    }, reveal)
  }
  function start() {
    if (phase() !== 'confirm') return
    // The draw is committed once. Animation, skip and preview only read this snapshot.
    enter('loading')
    prizes = draw(count)
    if (!prizes) return close()
    screen.getContext('2d').clearRect(0, 0, screen.width, screen.height)
    $('#skipDraw').focus({preventScroll:true})
    // Lead with the highest rank in a batch, preserving the recorded draw order.
    const ranks = prizes.map(id => 'ABC'.indexOf(pack.catalog.get(id).rank))
    featured = ranks.indexOf(Math.min(...ranks))
    pending = preview(prizes[featured]).catch(() => null)
    if (still.matches) return reveal()
    if (stage) return play()
    $('#rollStatus').textContent = '准备中'
    refresh()
    waiting = setTimeout(reveal, 4500)
    preparing?.then(() => {
      if (phase() !== 'loading' || disposed) return
      clearTimeout(waiting)
      if (stage) play()
      else reveal()
    })
  }
  function play() {
    let cue = -1
    run('roll', 3.55, t => {
      const step = [0,0.54,0.84,1.18,1.43,1.66,1.85,2.25,2.72,3.23].filter(v => t >= v).length - 1
      if (cue !== step) {
        cue = step
        const [a,b] = [[160,420],[1200,800],[860,1250],[185,88],[260,96],[290,100],[330,150],[165,670],[330,92],[170,82]][step]
        beep(a, step === 7 ? 0.38 : 0.15, b)
        $('#rollStatus').textContent = step >= 7 ? '出蛋中' : '抽取中'
      }
      if (t < 2.35) stage.draw(screen, 'turn', Math.max(0, (t - 0.35) * 40))
      else stage.draw(screen, 'roll', (t - 2.35) * 40 / 1.2)
    }, ready)
  }
  $('#noDraw').onclick = close
  $('#yesDraw').onclick = start
  $('#skipDraw').onclick = reveal
  $('#finishDraw').onclick = close
  $('#viewPrize').onclick = () => {
    const id = prizes[current]
    close()
    inspect(id)
  }
  $('#openEgg').onclick = openEgg
  modal.oncancel = e => {
    e.preventDefault()
    if (phase() === 'confirm' || phase() === 'prize') close()
    else reveal()
  }
  return {
    refresh,
    confirm(n, balance, title, payGold) {
      if (modal.open) return
      count = n
      $('#costPanel h3').textContent = title + '　·　' + (n === 1 ? '单次抽取' : '五连抽取')
      const cost = n * (payGold ? drawGold : 1)
      $('.costLine span').textContent = payGold ? '现有 G 币' : '现有扭蛋券'
      document.querySelectorAll('.costLine b').forEach((el,i) => {
        el.textContent = (i === 1 ? '−' : '') + [balance, cost, balance - cost][i].toLocaleString('zh-CN') + (payGold ? ' G币' : ' 张')
      })
      enter('confirm')
      modal.showModal()
      $('#yesDraw').focus({preventScroll:true})
    },
    dispose() {
      disposed = true
      observer.disconnect()
      for (const field of modal.querySelectorAll('.sparkField')) field.remove()
      cancelAnimationFrame(redraw)
      close()
      stage?.dispose()
    },
  }
}
