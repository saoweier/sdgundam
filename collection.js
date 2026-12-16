import { grade, rating } from './reference.js'
const $ = (s) => document.querySelector(s)
const key = 'orbitRush.collection.v1'
export function collection(pack, starter, { apply, portrait, beep, home }) {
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
    saved.team.every((id) => owned.has(id))
      ? saved.team
      : [...starter]
  let tickets = Number.isInteger(saved.tickets) && saved.tickets >= 0 ? saved.tickets : 12
  let recent = Array.isArray(saved.recent) ? saved.recent.filter((id) => owned.has(id)).slice(0, 5) : []
  let selected = Math.max(0, Math.min(2, Number(saved.selected) || 0)) | 0
  let slot = selected,
    draft = [...team],
    loading = false,
    drawing = false
  const stars = new Set((Array.isArray(saved.stars) ? saved.stars : []).filter((id) => owned.has(id)))
  const stats = Object.fromEntries(
    pool
      .map((id) => [id, saved.stats?.[id] || [0, 0]])
      .filter(([, x]) => Array.isArray(x) && x.length === 2 && x.every(Number.isSafeInteger) && x[0] > 0),
  )
  const persist = () => {
    try {
      localStorage.setItem(
        key,
        JSON.stringify({ team, owned: [...owned], tickets, recent, selected, stars: [...stars], stats }),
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
  function tile(id, i = -1) {
    const g = card(id),
      el = document.createElement('button')
    el.type = 'button'
    el.className = 'unitTile'
    el.dataset.unit = id
    el.dataset.rank = g.rank
    el.innerHTML = '<img alt=""><strong></strong><b></b><small></small><em></em>'
    const img = el.querySelector('img')
    img.dataset.unit = id
    if (art.has(id)) img.src = art.get(id)
    else watch.observe(img)
    el.querySelector('strong').textContent = grade(g)
    el.querySelector('b').textContent = g.title || id
    el.querySelector('small').textContent = (stars.has(id) ? '★ ' : '') + id.toUpperCase()
    const pos = draft.indexOf(id)
    el.querySelector('em').textContent =
      i >= 0 ? '0' + (i + 1) : pos >= 0 ? '已入队' : recent.includes(id) ? 'NEW' : ''
    el.title =
      (g.title || id) +
      '　耐久 ' +
      g.hp +
      '　' +
      g.gear
        .filter(Boolean)
        .map((w) => w.name)
        .join(' / ')
    if (i >= 0) el.setAttribute('aria-pressed', i === slot)
    el.onclick = () => {
      if (loading) return
      if (i >= 0) slot = i
      else {
        if (pos >= 0) draft[pos] = draft[slot]
        draft[slot] = id
        if (drawing) {
          $('#findUnit').value = ''
          $('#rankFilter').value = ''
        }
      }
      beep()
      render(false)
    }
    return el
  }
  function album() {
    const q = $('#findUnit').value.toLowerCase().trim(),
      rank = $('#rankFilter').value
    const list = [...owned]
      .reverse()
      .filter(
        (id) => (!rank || card(id).rank === rank) && (id + ' ' + card(id).title).toLowerCase().includes(q),
      )
    const order = $('#unitOrder').value
    if (order === 'star') list.sort((a, b) => Number(stars.has(b)) - Number(stars.has(a)))
    if (order === 'rank') list.sort((a, b) => rating[card(b).rank] - rating[card(a).rank])
    if (order === 'use') list.sort((a, b) => (stats[b]?.[0] || 0) - (stats[a]?.[0] || 0))
    $('#album').replaceChildren(...list.map((id) => tile(id)))
    if (!list.length) $('#album').textContent = '没有匹配的机体'
  }
  let machine = 0,
    shopPage = 0,
    focus = '',
    confirming = false
  const pools = [
    pool,
    pool.filter((id) => card(id).other),
    pool.filter((id) =>
      card(id)
        .gear.slice(0, 3)
        .some((w) => w?.stagger >= 1000),
    ),
  ]
  // Spread each grade across machines without duplicating rewards within a box.
  const boxes = pools.map((ids) => {
    const groups = Array.from({ length: Math.max(1, Math.ceil(ids.length / 6)) }, () => [])
    const sorted = [...ids].sort((a, b) => rating[card(b).rank] - rating[card(a).rank] || a.localeCompare(b))
    sorted.forEach((id, i) => groups[i % groups.length].push(id))
    for (const group of groups) {
      for (const id of sorted) {
        if (group.length >= 6) break
        if (!group.includes(id)) group.push(id)
      }
    }
    return groups
  })
  let box = 0
  const content = () => boxes[machine][box]
  const weight = (id) => ({ S: 1, A: 3, B: 6, C: 10 })[card(id).rank] || 1
  const total = (ids) => ids.reduce((sum, id) => sum + weight(id), 0)
  function changeBox(step) {
    const count = boxes[machine].length
    box = (box + step + count) % count
    render(true)
  }
  $('#prevBox').onclick = () => changeBox(-1)
  $('#nextBox').onclick = () => changeBox(1)
  $('#unitOrder').onchange = album
  $('#favUnit').onclick = () => {
    const id = draft[slot]
    if (stars.has(id)) stars.delete(id)
    else stars.add(id)
    persist()
    render(false)
  }
  const cost = (id) => ({ S: 6, A: 4, B: 3, C: 2 })[card(id).rank] || 3
  function shop() {
    const q = $('#shopQuery').value.toLowerCase().trim(),
      rank = $('#shopRank').value
    const list = pool.filter(
      (id) => (!rank || card(id).rank === rank) && (id + ' ' + card(id).title).toLowerCase().includes(q),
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
        el.querySelector('em').textContent = owned.has(id) ? '已拥有' : cost(id) + ' 券'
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
    $('#offerCode').textContent = g.rank + '  RANK　/　' + focus.toUpperCase()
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
    redeem.disabled = !have && price > tickets
    redeem.textContent = have
      ? '加入当前机位'
      : confirming
        ? '确认兑换　−' + price + ' 券'
        : price > tickets
          ? '券不足　需 ' + price + ' 张'
          : '兑换　×' + price + ' 券'
    $('#statusMsg').textContent = have
      ? '已收藏'
      : confirming
        ? '再次点击确认，使用本地扭蛋券。'
        : '仅使用对战获得的本地扭蛋券。'
    redeem.onclick = () => {
      if (loading) return
      if (owned.has(focus)) {
        const old = draft.indexOf(focus)
        if (old >= 0) draft[old] = draft[slot]
        draft[slot] = focus
        $('#findUnit').value = $('#rankFilter').value = ''
        render(false)
        return
      }
      if (tickets < price) return
      if (!confirming) {
        confirming = true
        shop()
        return
      }
      tickets -= price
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
    drawing = draw
    if (!store) confirming = false
    watch.disconnect()
    queue.clear()
    $('#roomTitle').textContent = store ? '机体商城' : draw ? '扭蛋机' : '我的房间'
    $('#owned').textContent = '收藏　' + owned.size + ' / ' + pool.length
    $('#tickets').textContent = tickets
    $('#roomView').hidden = draw
    $('#drawView').hidden = !draw || store
    $('#storeView').hidden = !store
    $('#storeTab').setAttribute('aria-pressed', store)
    $('#myTab').setAttribute('aria-pressed', !draw)
    $('#drawTab').setAttribute('aria-pressed', draw === true)
    if (store) shop()
    else if (draw) {
      machines.forEach((el, i) => el.setAttribute('aria-pressed', i === machine))
      $('.drawInfo h3').textContent = ['全机库补给', '可变形机体', '强制倒地武装'][machine]
      const pool = content(),
        available = pool.filter((id) => !owned.has(id)),
        left = available.length
      const sum = total(available)
      $('#boxName').textContent =
        String(box + 1).padStart(2, '0') + ' 号机 · ' + (pool.length - left) + ' / ' + pool.length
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
        ? '第 ' + (box + 1) + ' / ' + boxes[machine].length + ' 台扭蛋机　剩 ' + left + ' 件'
        : '本机已集齐，可切换下一台。'
      $('#drawOne').disabled = !tickets || !left
      $('#drawFive').disabled = tickets < 5 || left < 5
      $('#drawResults').replaceChildren(...recent.map((id) => tile(id)))
      $('#newLabel').textContent = recent.length ? '最近获得' : '初始赠送'
      if (!recent.length) $('#drawResults').replaceChildren(...[...owned].slice(0, 4).map((id) => tile(id)))
    } else {
      $('#lineup').replaceChildren(...draft.map((id, i) => tile(id, i)))
      const pinned = stars.has(draft[slot]),
        [games, wins] = stats[draft[slot]] || [0, 0]
      $('#favUnit').textContent = pinned ? '★ 取消' : '☆ 收藏'
      $('#favUnit').setAttribute('aria-pressed', pinned)
      $('#roomNote').textContent = volatile
        ? '无法写入本机，只保留本次进度'
        : grade(card(draft[slot])) + ' · ' + card(draft[slot]).title + '　' + games + ' 战 ' + wins + ' 胜'
      album()
    }
    if (volatile) $('#owned').textContent = '仅本次有效'
  }
  function draw(n) {
    const available = content().filter((id) => !owned.has(id))
    if (tickets < n || available.length < n || loading) return
    recent = []
    for (let i = 0; i < n; i++) {
      let roll = Math.random() * total(available)
      const index = available.findIndex((id) => (roll -= weight(id)) < 0)
      const [id] = available.splice(index < 0 ? available.length - 1 : index, 1)
      owned.add(id)
      recent.push(id)
    }
    tickets -= n
    persist()
    render(true)
    beep(310, 0.27, 980)
    const stage = $('.machine')
    stage.classList.remove('drawing')
    void stage.offsetWidth
    stage.classList.add('drawing')
    $('#drawResults').scrollIntoView({ block: 'nearest' })
  }
  function open(draw) {
    if ($('#go').disabled || loading) return
    draft = [...team]
    slot = selected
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
  $('#drawOne').onclick = () => draw(1)
  $('#drawFive').onclick = () => draw(5)
  $('#findUnit').oninput = $('#rankFilter').onchange = album
  $('#roomClose').onclick = () => dialog.close()
  dialog.oncancel = (e) => {
    if (loading) e.preventDefault()
  }
  dialog.onclose = () => {
    queue.clear()
    watch.disconnect()
  }
  $('#saveTeam').onclick = async () => {
    if (loading) return
    loading = true
    dialog.querySelectorAll('button,input,select').forEach((b) => (b.disabled = true))
    $('#roomNote').textContent = '正在装配机体…'
    try {
      await apply(draft, slot)
      team = [...draft]
      selected = slot
      persist()
      dialog.close()
      beep()
    } catch (e) {
      $('#roomNote').textContent = '装配失败，已保留原小队。' + e.message
    } finally {
      loading = false
      dialog.querySelectorAll('button,input,select').forEach((b) => (b.disabled = false))
      pump()
    }
  }
  return {
    get team() {
      return [...team]
    },
    get selected() {
      return selected
    },
    reward(win, id) {
      if (valid.has(id)) {
        const item = (stats[id] ??= [0, 0])
        item[0]++
        if (win) item[1]++
      }
      const n = win ? 2 : 1
      tickets += n
      persist()
      return n
    },
    dispose() {
      alive = false
      queue.clear()
      watch.disconnect()
    },
  }
}
