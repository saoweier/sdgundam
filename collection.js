import { capsule } from './capsule.js'
import { machinesFor, shopOnly } from './lottery.js'
import { displayBays } from './bays.js'
import { bodyFor, bodyLabel } from './body.js'
import { searchable } from './weapon-effects.js'
import { workshop, fitted, kitOK, standard, kitLabel } from './workshop.js'
import { grade, rating } from './reference.js'
import { drawGold, payout, progress, progressText, storePrice, unlockText } from './progression.js'
const $ = (s) => document.querySelector(s)
const key = 'orbitRush.collection.v1'
export function collection(pack, starter, { apply, portrait, beep, home, preview, refit, renderer, restore }) {
  const dialog = $('#collection')
  const pool = Array.from(new Set(pack.pilots.filter((id) => pack.catalog?.has(id))))
  if (!starter.every((n) => pool.includes(n))) return null
  const valid = new Set(pool)
  let saved,
    volatile = false
  try {
    saved = JSON.parse(localStorage.getItem(key) || '{}') || {}
  } catch {
    saved = {}
  }
  const owned = new Set(
    [...starter, 'baixue1', ...(Array.isArray(saved.owned) ? saved.owned : [])].filter((id) => valid.has(id)),
  )
  let team =
    Array.isArray(saved.team) &&
    saved.team.length === 3 &&
    new Set(saved.team).size === 3 &&
    saved.team.every((id) => valid.has(id))
      ? saved.team
      : [...starter]
  let tickets = Number.isInteger(saved.tickets) && saved.tickets >= 0 ? saved.tickets : 12
  let recent = Array.isArray(saved.recent) ? saved.recent.filter((id) => owned.has(id)).slice(0, 5) : []
  let selected = Math.max(0, Math.min(2, Number(saved.selected) || 0)) | 0
  const kits = Object.fromEntries(
    Object.entries(saved.kits || {}).filter(([id, v]) => valid.has(id) && kitOK(v)),
  )
  const kit = (id) => (Object.hasOwn(kits, id) ? kits[id] : standard)
  const bays = displayBays(pack, renderer, restore, kit, $('#album'))
  let focusId = team[selected],
    page = 0,
    afterClose = null,
    loading = false,
    drawing = false
  const stars = new Set((Array.isArray(saved.stars) ? saved.stars : []).filter((id) => owned.has(id)))
  const stats = Object.fromEntries(
    pool
      .map((id) => [id, saved.stats?.[id] || [0, 0]])
      .filter(([, x]) => Array.isArray(x) && x.length === 2 && x.every(Number.isSafeInteger) && x[0] > 0 && x[1] >= 0 && x[1] <= x[0]),
  )
  // Migrate each pilot's old W/L record only once. Zero is a legitimate saved balance.
  const nonnegative = n => Number.isSafeInteger(n) && n >= 0
  const xp = Object.fromEntries(pool.map(id => {
    const [games, wins] = stats[id] || [0, 0]
    const legacy = (games - wins) * payout(false).xp + wins * payout(true).xp
    return [id, nonnegative(saved.xp?.[id]) ? saved.xp[id] : legacy]
  }).filter(([, value]) => value > 0))
  let gold = nonnegative(saved.gold) ? saved.gold : Object.values(stats).reduce(
    (sum, [games, wins]) => sum + (games - wins) * payout(false).gold + wins * payout(true).gold, 0)
  const training = id => progress(pack.catalog.get(id), xp[id] || 0)
  let payGold = false
  const balance = () => payGold ? gold : tickets
  const priceText = n => n.toLocaleString('zh-CN') + (payGold ? ' G币' : ' 券')
  function debit(price) {
    if (balance() < price) return false
    if (payGold) gold -= price
    else tickets -= price
    return true
  }
  const persist = () => {
    try {
      localStorage.setItem(
        key,
        JSON.stringify({
          team,
          kits,
          owned: [...owned],
          tickets, gold, xp,
          recent,
          lastDraw,
          selected,
          stars: [...stars],
          stats,
        }),
      )
      volatile = false
    } catch {
      volatile = true
    }
  }
  const card = (id) => pack.catalog.get(id)
  const art = new Map()
  const queue = new Set()
  let working = false,
    alive = true
  // Load only visible portraits. Discard temporary render rigs after each thumbnail.
  async function pump() {
    if (working) return
    working = true
    while (queue.size && dialog.open && alive && !loading) {
      const id = queue.values().next().value
      queue.delete(id)
      if (art.has(id)) continue
      try {
        const url = await portrait(id)
        art.set(id, url)
        if (alive)
          for (const img of dialog.querySelectorAll('img')) if (img.dataset.unit === id) img.src = url
      } catch {}
    }
    working = false
  }
  const watch = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          const id = e.target.dataset.unit
          if (!art.has(id)) queue.add(id)
          watch.unobserve(e.target)
        }
      pump()
    },
    { root: dialog },
  )
  function tile(id, bay = false) {
    const g = card(id),
      el = document.createElement('button')
    el.type = 'button'
    el.className = 'unitTile'
    el.dataset.unit = id
    el.dataset.rank = g.rank
    el.innerHTML = (bay
      ? '<div class="bayStage"><canvas aria-hidden="true"></canvas><span>装配中</span></div>'
      : '<img alt="">') + '<strong></strong><b></b><small></small><em></em>'
    if (bay) el.setAttribute('aria-busy', 'true')
    else {
      const img = el.querySelector('img')
      img.dataset.unit = id
      if (art.has(id)) img.src = art.get(id)
      else watch.observe(img)
    }
    el.querySelector('strong').textContent = grade(g)
    el.querySelector('b').textContent = g.title || id
    el.querySelector('small').textContent = (stars.has(id) ? '★ ' : '') + id.toUpperCase()
    el.querySelector('em').textContent =
      id === team[selected] ? '出击中' : !owned.has(id) ? '试驾' : recent.includes(id) ? 'NEW' : ''
    el.setAttribute('aria-pressed', focusId === id)
    el.title =
      (g.title || id) +
      '　耐久 ' +
      g.hp +
      '　' +
      g.gear
        .filter(Boolean)
        .map((w) => w.name)
        .join(' / ')
    el.onclick = () => inspect(id)
    return el
  }
  function inspect(id) {
    if (loading) return
    focusId = id
    if (drawing) {
      $('#findUnit').value = $('#rankFilter').value = ''
      $('#poolScope').value = owned.has(id) ? 'owned' : 'all'
      page = -1
    }
    beep()
    render(false)
  }
  // The left preview has independent framing. Keep the thumbnail while loading
  // and never allow an older request to overwrite a new selection.
  const turntable = $('#pilotModel')
  let focusRig, focusKey, request = 0, timer, angle, drag
  function releasePreview() {
    request++
    clearTimeout(timer)
    focusRig?.dispose()
    focusRig = focusKey = drag = null
    turntable.hidden = true
    $('#pilotArt').hidden = false
  }
  function showPreview(id, code) {
    const key = id + '/' + code
    if (key === focusKey) return
    releasePreview()
    focusKey = key
    const ticket = request
    timer = setTimeout(async () => {
      try {
        const rig = await preview(id)
        if (ticket !== request || !dialog.open || !alive || drawing) return rig.dispose()
        focusRig = rig
        angle = -0.34
        rig.draw(turntable, code, angle)
        turntable.hidden = false
        $('#pilotArt').hidden = true
      } catch {
        if (ticket === request) releasePreview()
      }
    }, 180)
  }
  turntable.onpointerdown = e => {
    turntable.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x: e.clientX, angle }
  }
  turntable.onlostpointercapture = () => (drag = null)
  turntable.onpointermove = e => {
    if (!focusRig || drag?.id !== e.pointerId) return
    angle = drag.angle + (e.clientX - drag.x) * 0.017
    focusRig.draw(turntable, kit(focusId), angle)
  }
  function pilot() {
    const id = focusId,
      g = card(id),
      code = kit(id),
      unit = fitted(g, {}, code)
    const pinned = stars.has(id),
      [games, wins] = stats[id] || [0, 0]
    const img = $('#pilotArt')
    img.dataset.unit = id
    if (art.has(id)) img.src = art.get(id)
    else {
      img.removeAttribute('src')
      watch.observe(img)
    }
    $('#pilotState').textContent = id === team[selected] ? '出击中' : owned.has(id) ? '预览' : '试驾'
    $('#pilotName').textContent = grade(g) + ' · ' + g.title
    $('#pilotCode').textContent = id.toUpperCase() + '　' + games + ' 战 ' + wins + ' 胜'
    const state = training(id)
    $('#pilotProgress').textContent = progressText(state)
    $('#pilotProgress').title = state.next ? '下一级解锁 ' + state.next : '累计经验 ' + state.total
    $('#pilotStats').textContent =
      'HP ' + unit.hp + '　机动 ' + Math.round(unit.mobility ?? unit.speed * 8) + '　推进 ' + unit.boost
    $('#pilotBody').textContent = bodyLabel(g)
    $('#pilotScale').textContent = '尺寸 ' + bodyFor(g).size
    $('#pilotBuild').textContent = kitLabel(code)
    showPreview(id, code)
    $('#favUnit').textContent = pinned ? '★' : '☆'
    $('#favUnit').title = pinned ? '取消收藏' : '收藏'
    $('#favUnit').setAttribute('aria-label', $('#favUnit').title)
    $('#favUnit').setAttribute('aria-pressed', pinned)
    $('#favUnit').hidden = !owned.has(id)
    $('#saveTeam').textContent =
      id === team[selected] ? (afterClose ? '返回大厅' : '返回机库') : owned.has(id) ? '设为出击' : '试驾出击'
    $('#roomNote').textContent = volatile ? '进度仅本次有效' : '出击 · ' + team[selected].toUpperCase()
  }
  function compare(large) {
    dialog.classList.toggle('comparing', large)
    $('#bayZoom').setAttribute('aria-pressed', large)
    $('#bayZoom').textContent = large ? '返回房间' : '放大对比'
    dialog.scrollTop = 0
  }
  $('#bayZoom').onclick = () => compare(!dialog.classList.contains('comparing'))
  function album() {
    watch.disconnect()
    queue.clear()
    const q = $('#findUnit').value.toLowerCase().trim(),
      rank = $('#rankFilter').value
    const list = ($('#poolScope').value === 'all' ? [...pool] : [...owned].reverse()).filter(
      (id) =>
        (!rank || card(id).rank === rank) &&
        (!q ||
          [id, card(id).title, searchable(card(id)), searchable(card(card(id).other))]
            .join(' ')
            .toLowerCase()
            .includes(q)),
    )
    const order = $('#unitOrder').value
    if (order === 'star') list.sort((a, b) => Number(stars.has(b)) - Number(stars.has(a)))
    if (order === 'rank') list.sort((a, b) => rating[card(b).rank] - rating[card(a).rank])
    if (order === 'use') list.sort((a, b) => (stats[b]?.[0] || 0) - (stats[a]?.[0] || 0))
    if (order === 'slim' || order === 'wide') {
      const direction = order === 'slim' ? 1 : -1
      list.sort((a, b) => direction * (bodyFor(card(a)).width - bodyFor(card(b)).width))
    }
    const pages = Math.ceil(list.length / 6)
    if (page < 0) page = Math.floor(list.indexOf(focusId) / 6)
    page = Math.max(0, Math.min(page, pages - 1))
    const items = list.slice(6 * page, 6 * page + 6)
    const el = $('#album')
    el.replaceChildren(...items.map((id) => {
      const button = tile(id, true)
      const width = document.createElement('span')
      width.className = 'bayWidth'
      width.textContent = '↔ ' + bodyFor(card(id)).width.toFixed(2)
      width.title = '受击判定宽度（米）'
      const height = document.createElement('span')
      height.className = 'bayHeight'
      height.textContent = '主高 ' + bodyFor(card(id)).height.toFixed(2) + ' m'
      button.append(width, height)
      return button
    }))
    if (!items.length) el.textContent = '没有匹配的机体'
    else while (el.children.length < 6) {
      const empty = document.createElement('i')
      empty.innerHTML = '<div class="bayStage"><canvas aria-hidden="true"></canvas></div><b>空位</b>'
      el.append(empty)
    }
    $('#fleetPage').textContent = (pages ? page + 1 : 0) + ' / ' + pages
    $('#prevFleet').disabled = page === 0
    $('#nextFleet').disabled = page + 1 >= pages
    bays.show()
    pilot()
  }
  $('#prevFleet').onclick = () => {
    page--
    album()
  }
  $('#nextFleet').onclick = () => {
    page++
    album()
  }
  const resetList = () => {
    page = 0
    album()
  }
  const edit = workshop({
    card, training,
    kit,
    preview,
    beep,
    commit(id, code) {
      kits[id] = code
      persist()
      refit(id, code)
      if (dialog.open) album()
      onChange?.()
    },
  })
  let onChange
  $('#editFit').onclick = () => {
    onChange = null
    edit(focusId)
  }
  function remember(id) {
    if (!valid.has(id)) return
    const pos = team.indexOf(id)
    if (pos < 0) team[selected] = id
    else selected = pos
    persist()
  }
  let machine = 0,
    shopPage = 0,
    focus = '',
    confirming = false
  const boxes = machinesFor(pool, card)
  let lastDraw = Array.isArray(saved.lastDraw)
    ? saved.lastDraw.filter(id => owned.has(id) && !shopOnly(card(id))).slice(0, 5)
    : []
  let box = 0
  const content = () => boxes[machine][box] || []
  const weight = (id) => ({ A: 3, B: 6, C: 10 })[card(id).rank] || 1
  const total = (ids) => ids.reduce((sum, id) => sum + weight(id), 0)
  function changeBox(step) {
    const count = boxes[machine].length
    if (!count) return
    box = (box + step + count) % count
    render(true)
  }
  $('#prevBox').onclick = () => changeBox(-1)
  $('#nextBox').onclick = () => changeBox(1)
  $('#poolScope').onchange = $('#unitOrder').onchange = resetList
  $('#favUnit').onclick = () => {
    const id = focusId
    if (stars.has(id)) stars.delete(id)
    else stars.add(id)
    persist()
    render(false)
  }
  const cost = id => storePrice(card(id).rank, payGold)
  function shop() {
    const q = $('#shopQuery').value.toLowerCase().trim(),
      rank = $('#shopRank').value
    const list = pool.filter(
      (id) =>
        (rank === 'exclusive' ? shopOnly(card(id)) : !rank || card(id).rank === rank) &&
        (!q ||
          [id, card(id).title, searchable(card(id)), searchable(card(card(id).other))]
            .join(' ')
            .toLowerCase()
            .includes(q)),
    )
    const pages = Math.ceil(list.length / 5)
    shopPage = Math.max(0, Math.min(shopPage, pages - 1))
    const picks = list.slice(shopPage * 5, shopPage * 5 + 5)
    if (!picks.includes(focus)) focus = picks.find((id) => !owned.has(id)) || picks[0]
    $('#prevShop').disabled = !shopPage
    $('#nextShop').disabled = shopPage + 1 >= pages
    $('#storeCount').textContent = pages
      ? shopPage + 1 + ' / ' + pages + '　共 ' + list.length + ' 台'
      : '没有匹配的机体'
    $('.storeDisplay').hidden = !focus
    $('#offers').replaceChildren(
      ...picks.map((id) => {
        const el = tile(id)
        el.setAttribute('aria-pressed', focus === id)
        el.querySelector('em').textContent = owned.has(id) ? '已拥有' : priceText(cost(id))
        el.onclick = () => {
          focus = id
          confirming = false
          render('shop')
        }
        return el
      }),
    )
    if (!focus) return
    const g = card(focus),
      price = cost(focus),
      have = owned.has(focus)
    const img = document.createElement('img')
    img.alt = ''
    img.dataset.unit = focus
    if (art.has(focus)) img.src = art.get(focus)
    else watch.observe(img)
    $('#highlight').replaceChildren(img)
    $('#offerCode').textContent = grade(g) + '  RANK　/　' + focus.toUpperCase() + (shopOnly(g) ? '　商城限定' : '')
    $('#offerName').textContent = g.title
    $('#offerInfo').textContent =
      '耐久 ' +
      g.hp +
      '　攻击 ' +
      g.attack +
      '　防御 ' +
      g.defense +
      '　' +
      (g.other ? '可变形' : '') +
      '\n' +
      g.passives.map((s) => s.name).join(' · ')
    const redeem = $('#redeem')
    redeem.disabled = !have && price > balance()
    redeem.textContent = have ? '前往整备'
      : (confirming ? '确认兑换　−' : price > balance() ? '余额不足　需 ' : '兑换　') + priceText(price)
    $('#statusMsg').textContent = have ? '已收藏'
      : confirming ? '兑换后剩余 ' + priceText(balance() - price) : '点右上角切换扭蛋券或 G 币'
    redeem.onclick = () => {
      if (loading) return
      if (owned.has(focus)) {
        inspect(focus)
        return
      }
      if (balance() < price) return
      if (!confirming) {
        confirming = true
        shop()
        return
      }
      if (!debit(price)) return
      owned.add(focus)
      recent = [focus]
      persist()
      confirming = false
      beep(450, 0.32, 1140)
      render('shop')
    }
  }
  function changePage(step) {
    shopPage = step ? shopPage + step : 0
    confirming = false
    focus = ''
    render('shop')
  }
  $('#prevShop').onclick = () => changePage(-1)
  $('#nextShop').onclick = () => changePage(1)
  $('#shopRank').onchange = $('#shopQuery').oninput = () => changePage(0)
  $('#storeTab').onclick = () => {
    confirming = false
    render('shop')
  }
  const show = capsule({
    pack, renderer, restore, beep, preview, inspect, draw,
    refreshPool: () => render(true),
    saved: () => !volatile,
    portrait: async id => art.get(id) || portrait(id),
  })
  for (const useGold of [false, true]) {
    const button = $(useGold ? '#payGold' : '#payTickets')
    button.onclick = () => {
      if (payGold === useGold || loading || $('#capsuleShow').open) return
      payGold = useGold
      confirming = false
      render(drawing)
    }
  }
  const machines = [...document.querySelectorAll('.pools button')]
  machines.forEach(
    (el, i) =>
      (el.onclick = () => {
        box = 0
        machine = i
        render(true)
      }),
  )
  function render(draw) {
    const store = draw === 'shop'
    if (draw) {
      bays.clear()
      releasePreview()
    }
    dialog.classList.toggle('drawingPool', draw === true)
    drawing = draw
    if (!store) confirming = false
    watch.disconnect()
    queue.clear()
    $('#roomTitle').textContent = store ? '机体商城' : draw ? '扭蛋机' : '我的房间'
    $('#owned').textContent = '收藏　' + owned.size + ' / ' + pool.length
    $('#tickets').textContent = tickets
    $('#gold').textContent = gold.toLocaleString('zh-CN')
    $('#payGold').setAttribute('aria-pressed', payGold)
    $('#payTickets').setAttribute('aria-pressed', !payGold)
    $('#roomView').hidden = draw
    $('#drawView').hidden = !draw || store
    $('#storeView').hidden = !store
    $('#storeTab').setAttribute('aria-pressed', store)
    $('#myTab').setAttribute('aria-pressed', !draw)
    $('#drawTab').setAttribute('aria-pressed', draw === true)
    if (store) shop()
    else if (draw) {
      machines.forEach((el, i) => {
        el.disabled = !boxes[i].length
        el.setAttribute('aria-pressed', i === machine)
      })
      $('#prevBox').disabled = $('#nextBox').disabled = boxes[machine].length <= 1
      $('.drawInfo h3').textContent = ['常规补给', '变形精选', '强制倒地武装'][machine]
      const pool = content(),
        available = pool.filter((id) => !owned.has(id)),
        left = available.length
      const sum = total(available)
      $('#boxName').textContent =
        String(box + 1).padStart(2, '0') + ' 号机'
      $('#boxPreview').replaceChildren(
        ...pool.map((id) => {
          const el = tile(id),
            have = owned.has(id)
          el.querySelector('em').textContent = have ? '已获得' : ((weight(id) * 100) / sum).toFixed(1) + '%'
          if (!have) el.disabled = true
          return el
        }),
      )
      $('#poolInfo').textContent = left
        ? '共 ' + boxes[machine].length + ' 台　·　剩余 ' + left + ' / ' + pool.length
        : pool.length ? '本机已集齐，请切换机台' : '暂无可抽机体'
      const price = payGold ? drawGold : 1
      $('#drawOne span').textContent = payGold ? priceText(price) : '× 1'
      $('#drawFive span').textContent = payGold ? priceText(price * 5) : '× 5'
      $('#drawOne').disabled = balance() < price || !left
      $('#drawFive').disabled = balance() < 5 * price || left < 5
      $('#drawHint').textContent = balance() < price ? '余额不足 · 可切换支付方式'
        : left && left < 5 ? '不足五台，可单抽' : '不重复 · 点右上角切换支付'
      $('#drawResults').replaceChildren(...lastDraw.map(id => tile(id)))
      $('#drawResults').hidden = !lastDraw.length
      $('#newLabel').textContent = lastDraw.length ? '上次获得' : '对战奖励'
      $('.lastPool span').textContent = lastDraw.length ? '点击机体查看详情' : '完成 +200 G币　胜利额外 +200 G币'
      show.refresh()
    } else {
      album()
    }
    if (volatile) $('#owned').textContent = '仅本次有效'
  }
  function draw(n) {
    const available = content().filter((id) => !owned.has(id))
    if (available.length < n || loading || !debit(n * (payGold ? drawGold : 1))) return
    recent = []
    for (let i = 0; i < n; i++) {
      let roll = Math.random() * total(available)
      const index = available.findIndex((id) => (roll -= weight(id)) < 0)
      const [id] = available.splice(index < 0 ? available.length - 1 : index, 1)
      owned.add(id)
      recent.push(id)
    }
    lastDraw = recent.slice()
    persist()
    return lastDraw.slice()
  }
  function open(draw, callback = null) {
    if ($('#go').disabled || loading) return
    afterClose = callback
    focusId = team[selected]
    page = -1
    $('#poolScope').value = owned.has(focusId) ? 'owned' : 'all'
    $('#findUnit').value = $('#rankFilter').value = ''
    home()
    dialog.showModal()
    render(draw)
    dialog.scrollTop = 0
  }
  $('#roomOpen').hidden = $('#drawOpen').hidden = false
  $('#roomOpen').onclick = () => open(false)
  $('#drawOpen').onclick = () => open(true)
  $('#myTab').onclick = () => render(false)
  $('#drawTab').onclick = () => render(true)
  const confirmDraw = n => show.confirm(n, balance(), $('#boxName').textContent, payGold)
  $('#drawOne').onclick = () => confirmDraw(1)
  $('#drawFive').onclick = () => confirmDraw(5)
  $('#findUnit').oninput = $('#rankFilter').onchange = resetList
  $('#roomClose').onclick = () => dialog.close()
  dialog.oncancel = (e) => {
    if (loading) e.preventDefault()
  }
  dialog.onclose = () => {
    compare(false)
    bays.clear()
    releasePreview()
    queue.clear()
    watch.disconnect()
    afterClose?.(team[selected])
    afterClose = null
  }
  $('#saveTeam').onclick = async () => {
    if (loading) return
    loading = true
    dialog.querySelectorAll('button,input,select').forEach((b) => (b.disabled = true))
    $('#roomNote').textContent = '正在装配机体…'
    let failure
    try {
      const picks = [...team]
      const index = picks.includes(focusId) ? picks.indexOf(focusId) : selected
      picks[index] = focusId
      await apply(picks, index)
      remember(focusId)
      dialog.close()
      beep()
    } catch (e) {
      failure = '装配失败，已保留出击机。' + e.message
    } finally {
      loading = false
      dialog.querySelectorAll('button,input,select').forEach((b) => (b.disabled = false))
      if (dialog.open) album()
      if (failure) $('#roomNote').textContent = failure
      pump()
    }
  }
  return {
    kit,
    remember,
    open,
    edit(id, callback) {
      onChange = callback
      edit(id)
    },
    get current() {
      return team[selected]
    },
    get team() {
      return [...team]
    },
    get selected() {
      return selected
    },
    training,
    reward(win, id) {
      const gain = payout(win)
      let before, after, unlocked
      if (valid.has(id)) {
        const item = (stats[id] ??= [0, 0])
        before = training(id)
        item[0]++
        if (win) item[1]++
        xp[id] = before.total + gain.xp
        after = training(id)
        unlocked = unlockText(card(id), before, after)
      }
      tickets += gain.tickets
      gold += gain.gold
      persist()
      return { gain, gold, tickets, before, after, unlocked, volatile }
    },
    dispose() {
      show.dispose()
      bays.dispose()
      releasePreview()
      alive = false
      queue.clear()
      watch.disconnect()
    },
  }
}
