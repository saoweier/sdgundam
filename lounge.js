import { maxLevel } from './progression.js'
import { bodyFor } from './body.js'
import { standard, kitOK, kitLabel, fitted } from './workshop.js'
import { connectDuel, newCode } from './duel-link.js'
import { grade } from './reference.js'
import { stock, points } from './room-rules.js'
const $ = (s) => document.querySelector(s)
const node = (tag, cls, txt) => {
  const e = document.createElement(tag)
  e.className = cls
  e.textContent = txt
  return e
}
const modes = { points: '常规战', stock: '死亡竞赛', duel: '三分战' }
const ranks = ['', 'S', 'A', 'B', 'C', 'ABC', 'SAB', 'SA', 'AB', 'BC']
export function lounge({ pack, maps, mapIndex, own, room, prepare, play, back }) {
  const panel = $('#lounge'),
    hub = $('#hall'),
    table = $('#arenaTable')
  const main = $('#roomAction'),
    log = $('#roomLog'),
    settings = $('#rulesBar')
  const ids = pack.pilots,
    card = (id) => pack.catalog.get(id)
  const valid = (id) => ids.includes(id) && !!card(id)
  let conf = { map: mapIndex, mode: 'points', seconds: 300, rank: '' }
  let enemyKit = standard, enemyLevel = maxLevel
  let me = own,
    them = '',
    role = '',
    link = null,
    paired = false,
    busy = false,
    ready = false,
    otherReady = false,
    active = false,
    rev = 0,
    instance = 0
  let matchId = 0,
    handle = null,
    dead = false
  const send = (d) => link?.send(d)
  const host = () => role === 'host',
    solo = () => role === 'cpu'
  const status = (s) => (log.textContent = s)
  function rollMap() {
    // Only the host (or solo player) samples. Peers preload the same resolved index.
    if (!conf.random || role === 'guest') return
    conf.map =
      maps.length > 1 ? (conf.map + 1 + Math.floor(Math.random() * (maps.length - 1))) % maps.length : 0
    rev++
  }
  const eligible = (id) => valid(id) && (!conf.rank || conf.rank.includes(card(id).rank))
  const safeConfig = (c) =>
    c &&
    Number.isInteger(c.map) &&
    !!maps[c.map] &&
    Object.hasOwn(modes, c.mode) &&
    [90, 180, 300].includes(c.seconds) &&
    ranks.includes(c.rank)
  function list(select, id, opposite) {
    const choices = ids.filter(eligible)
    if (opposite && !choices.includes(id)) id = choices.find((v) => v !== opposite) || choices[0]
    select.replaceChildren(
      ...choices.map(
        (n) => new Option(grade(card(n)) + ' · ' + card(n).title + '  /  ' + n.toUpperCase(), n),
      ),
    )
    select.value = id
    return id
  }
  function seat(id, side, done, title) {
    const e = $('#' + side + 'Seat')
    const children = [
      node('strong', 'sideState', done ? '已准备' : id ? '选择中' : '空位'),
      node('small', 'sideTitle', title),
    ]
    e.classList.toggle('ineligible', !!id && !eligible(id))
    if (id) {
      const c = card(id),
        kit = side === 'self' ? room.kit(id) : enemyKit
      if (!eligible(id)) children[0].textContent = '等级不符'
      e.dataset.kit = kit
      const img = node('img', 'sidePortrait', '')
      img.alt = ''
      img.src = './portraits/' + id + '.webp'
      children.push(
        img,
        node('b', 'sideRank', grade(c) + (side === 'self' || !solo() ? ' · Lv.' + (side === 'self' ? room.training(id).level : enemyLevel) : '')),
        node('h3', 'sideName', c.title),
        node(
          'span',
          'sideMeta',
          'HP ' +
            fitted(c, {}, kit).hp +
            '  /  ' +
            (conf.mode === 'stock'
              ? stock[c.rank].length + ' 次出击'
              : conf.mode === 'points'
                ? '击破 ' + points[c.rank] + ' 分'
                : id.toUpperCase()),
        ),
      )
      const body = bodyFor(c)
      children.push(node('small', 'sideKit', '判定宽 ' + body.width.toFixed(2) + ' m' +
        (kit === standard ? '' : ' · ' + kitLabel(kit))))
    } else children.push(node('div', 'emptySeat', '等待对手'))
    e.replaceChildren(...children)
    e.classList.toggle('ready', !!done)
  }
  function render(rebuild = false) {
    const guest = role === 'guest'
    if (rebuild) {
      for (const k of ['map', 'rank', 'mode', 'seconds'])
        settings.elements[k].value = k === 'map' && conf.random ? 'random' : String(conf[k])
      list($('#selfPick'), me)
      if (solo()) them = list($('#rivalPick'), them, me)
    }
    $('#rivalPick').hidden = !solo()
    $('#invite').hidden = !host()
    for (const e of settings.elements) e.disabled = guest || busy || ready
    $('#selfPick').disabled = busy || ready || (guest && !paired)
    $('#rivalPick').disabled = busy || ready
    $('#roomFit').disabled = $('#selfPick').disabled
    $('#unready').hidden = !ready || busy || (!solo() && !(host() && otherReady))

    seat(me, 'self', ready, guest ? '红方  /  我方' : '蓝方  /  房主')
    seat(
      them,
      'rival',
      otherReady,
      solo()
        ? conf.mode === 'range'
          ? '红方  /  移动靶 × 3'
          : '红方  /  训练电脑'
        : guest
          ? '蓝方  /  房主'
          : '红方  /  挑战者',
    )
    table.classList.toggle('asGuest', guest)
    main.disabled = busy || !eligible(me) || !eligible(them) || (!solo() && !paired)
    main.textContent = busy
      ? '装载中…'
      : ready
        ? solo() || (host() && otherReady)
          ? '开始对战'
          : '取消准备'
        : '准备'
    $('#roomRule').textContent =
      conf.mode === 'range'
        ? matchMedia('(pointer: coarse)').matches
          ? '移动靶 × 3 · 点按脱锁，长按换目标'
          : '移动靶 × 3 · 拖动准星切换目标'
        : conf.mode === 'points'
          ? '击破得分   S 5  /  A 4  /  B 3  /  C 2'
          : conf.mode === 'stock'
            ? '出击次数   S 2  /  A 2  /  B 3  /  C 4'
            : '先得 3 分获胜'
    if (conf.random && ready) $('#roomRule').textContent = '随机地图 · ' + maps[conf.map].name
    if (!eligible(me)) status('请重新选择符合等级的出击机')
    else if (them && !eligible(them)) status('等待对方重选符合等级的机体')
  }
  function sync() {
    if (!paired) return
    send(
      host()
        ? { t: 'config', rev, conf, id: me, kit: room.kit(me), level: room.training(me).level, ready }
        : { t: 'member', rev, id: me, kit: room.kit(me), level: room.training(me).level, ready },
    )
  }
  function cancel() {
    instance++
    busy = false
    ready = false
    otherReady = solo()
    handle?.dispose()
    handle = null
  }
  function stop() {
    link?.close()
    link = null
    paired = false
    cancel()
    active = false
  }
  function refreshPilot() {
    me = room.current
    $('#hallPic').src = './portraits/' + me + '.webp'
    $('#hallUnit').textContent = grade(card(me)) + ' · ' + card(me).title
    $('#hallConfig').textContent = kitLabel(room.kit(me))
  }
  $('#hallChange').onclick = () => room.open(false, refreshPilot)
  $('#roomFit').onclick = () =>
    room.edit(me, () => {
      if (dead || !role || active) return
      if (host()) rev++
      cancel()
      status('整备已更新 · 请重新准备')
      render(true)
      sync()
    })
  function lobby(msg = '') {
    refreshPilot()
    stop()
    role = ''
    panel.classList.remove('tableOn')
    hub.hidden = false
    table.hidden = true
    $('#loungeName').textContent = '对战大厅'
    $('#hubLog').textContent = msg || '好友对战使用 PeerJS 建立点对点连接，仅向信任的朋友分享房号。'
    if (!panel.open) panel.showModal()
  }
  function terminate(msg) {
    if (dead) return
    if ($('#factory').open) $('#factory').close()
    if (active) back()
    lobby(msg)
  }
  function enter(type, code) {
    stop()
    role = type
    enemyKit = standard
    enemyLevel = maxLevel
    settings.elements.mode.querySelector('[value="range"]')?.remove()
    if (solo()) settings.elements.mode.add(new Option('多目标训练', 'range'))
    rev = 0
    matchId = 0
    panel.classList.add('tableOn')
    hub.hidden = true
    table.hidden = false
    conf = { map: mapIndex, mode: 'points', seconds: 300, rank: '' }
    otherReady = solo()
    them = solo() ? ids.find((n) => n !== me && card(n).rank === card(me).rank && card(n).gear[1]) : ''
    $('#loungeName').textContent = solo() ? '练习房' : '好友房  ·  ' + code
    status(solo() ? '选择机体和场地后准备' : '正在连接…')
    render(true)
    if (solo()) return
    $('#invite').onclick = async () => {
      const url = location.href.split('#')[0] + '#room=' + code
      try {
        await navigator.clipboard.writeText(url)
        status('邀请链接已复制')
      } catch {
        status('分享房号 ' + code + ' 给好友')
      }
    }
    link = connectDuel(code, host(), {
      status,
      connected() {
        paired = true
        status('已连接 · 双方准备后由房主开战')
        if (host()) sync()
      },
      receive,
      closed: terminate,
    })
  }
  function receive(d) {
    if (!d || typeof d !== 'object') return
    if ((d.t === 'config' || d.t === 'member') &&
        (!kitOK(d.kit) || !Number.isInteger(d.level) || d.level < 1 || d.level > maxLevel)) return
    if (d.t === 'endMatch' && d.match === matchId) {
      return returnToRoom('对方返回了房间')
    }
    if (active) {
      if (d.t === 'game' && d.match === matchId) session.receive?.(d.event)
      return
    }
    if (
      d.t === 'config' &&
      !host() &&
      Number.isInteger(d.rev) &&
      d.rev >= rev &&
      safeConfig(d.conf) &&
      valid(d.id)
    ) {
      const changed = rev !== d.rev || them !== d.id || enemyKit !== d.kit || enemyLevel !== d.level
      enemyKit = d.kit
      enemyLevel = d.level
      if (changed) cancel()
      conf = d.conf
      rev = d.rev
      them = d.id
      otherReady = !!d.ready && eligible(d.id)
      if (changed) status('房间已更新 · 请重新准备')
      render(changed)
      if (changed) sync()
    } else if (d.t === 'member' && host() && d.rev === rev && valid(d.id)) {
      if (them !== d.id || enemyKit !== d.kit || enemyLevel !== d.level) {
        enemyKit = d.kit
        enemyLevel = d.level
        cancel()
        them = d.id
        status('出击机已更新 · 请重新准备')
        sync()
      }
      otherReady = !!d.ready && eligible(d.id)
      if (ready) status(otherReady ? '双方就绪' : '等待对方准备')
      render()
    } else if (
      d.t === 'play' &&
      !host() &&
      d.rev === rev &&
      ready &&
      otherReady &&
      Number.isSafeInteger(d.match) &&
      d.match > matchId
    ) {
      matchId = d.match
      send({ t: 'ack', match: matchId })
      launch()
    } else if (d.t === 'ack' && host() && busy && d.match === matchId && ready && otherReady) launch()
  }
  let session
  function launch() {
    if (!handle || active) return
    const rig = handle
    handle = null
    active = true
    busy = false
    panel.close()
    session = solo() ? null : { host: host(), send: (event) => send({ t: 'game', event, match: matchId }) }
    play(rig, {
      ...conf,
      rivalLevel: enemyLevel,
      net: session,
      returnToRoom: () => {
        send({ t: 'endMatch', match: matchId })
        returnToRoom('已返回房间')
      },
    })
  }
  function returnToRoom(message) {
    if (!active && !busy) return
    if (active) back()
    active = false
    cancel()
    rollMap()
    sync()
    render()
    status(message)
    if (!panel.open) panel.showModal()
  }
  function revise(e) {
    if (busy || ready) return
    if (role !== 'guest') {
      conf.seconds = +settings.elements.seconds.value
      const random = settings.elements.map.value === 'random'
      const draw = random && !conf.random
      conf.random = random
      if (draw) conf.map = Math.floor(Math.random() * maps.length)
      if (!random) conf.map = +settings.elements.map.value
      for (const k of ['mode', 'rank']) conf[k] = settings.elements[k].value
      rev++
    }
    if (e.target === $('#selfPick') && $('#selfPick').value) me = $('#selfPick').value
    if (solo()) them = $('#rivalPick').value
    cancel()
    status('设置已更新 · 请准备')
    render(true)
    sync()
  }
  settings.onchange = $('#selfPick').onchange = $('#rivalPick').onchange = revise
  settings.onsubmit = (e) => e.preventDefault()
  settings.elements.map.replaceChildren(
    new Option('随机地图', 'random'),
    ...maps.map((m, i) => new Option(m.name, i)),
  )
  $('#unready').onclick = () => {
    if (!ready || busy) return
    ready = false
    handle?.dispose()
    handle = null
    sync()
    render()
    status('已取消准备')
  }
  main.onclick = async () => {
    if (busy) return
    if (ready) {
      if (solo()) return launch()
      if (host() && otherReady) {
        busy = true
        matchId++
        render()
        status('等待对方确认…')
        send({ t: 'play', match: matchId, rev })
        const cur = matchId
        setTimeout(() => {
          if (!active && busy && cur === matchId && !dead) {
            busy = false
            render()
            status('确认超时，请重试')
          }
        }, 8000)
      } else {
        $('#unready').onclick()
      }
      return
    }
    if (!eligible(me) || !eligible(them)) return
    const token = ++instance
    busy = true
    render()
    status('正在装配双方机体与场地…')
    try {
      const next = await prepare(me, them, conf.map, solo(), conf.mode === 'range', enemyKit)
      if (token !== instance || dead) {
        next.dispose()
        return
      }
      handle = next
      busy = false
      ready = true
      sync()
      render()
      status(
        solo() ? '双方就绪' : host() ? (otherReady ? '双方就绪' : '等待对方准备') : '已准备，等待房主开始',
      )
    } catch (e) {
      if (instance === token) {
        busy = false
        status('装配失败，请重试')
        render()
      }
    }
  }
  $('#cpuRoom').onclick = () => enter('cpu')
  $('#createRoom').onclick = () => enter('host', newCode())
  $('#joinRoom').onclick = () => {
    const code = $('#roomCode').value.trim()
    if (!/^[0-9]{6}$/.test(code)) {
      $('#hubLog').textContent = '请输入 6 位数字房号'
      return
    }
    enter('guest', code)
  }
  $('#roomCode').value = location.hash.match(/^#room=(\d{6})$/)?.[1] || ''
  $('#roomCode').onkeydown = (e) => {
    if (e.key === 'Enter') $('#joinRoom').click()
  }
  function exit() {
    if (role) return lobby()
    dead = true
    stop()
    panel.close()
    if (location.hash.startsWith('#room='))
      history.replaceState(null, '', location.pathname + location.search)
  }
  panel.oncancel = (e) => {
    e.preventDefault()
    exit()
  }
  $('#exitHall').onclick = exit
  lobby()
}
