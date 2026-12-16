import { Peer } from 'peerjs'
export const newCode = () => String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000))
// A private, two-seat data channel. The broker only establishes the link.
export function connectDuel(code, host, { status, connected, receive, closed }) {
  const target = 'orbitrush-v3-' + code
  const peer = new Peer(host ? target : undefined, {
    debug: 0,
    config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] },
  })
  let link,
    stopped = false,
    last = 0,
    first = false
  const send = (data) => {
    if (link?.open && !stopped) link.send(JSON.stringify(data))
  }
  const tick = setInterval(() => {
    if (!last) return
    if (Date.now() - last > 20000) return stop('连接中断，请重新加入')
    if (link?.open) send({ t: 'ping' })
  }, 3000)
  function stop(msg) {
    if (stopped) return
    stopped = true
    clearInterval(tick)
    link?.close()
    peer.destroy()
    if (msg) closed(msg)
  }
  function wire(c) {
    if (link || stopped || c.label !== 'duel-v3') {
      c.close()
      return
    }
    link = c
    last = Date.now()
    c.on('open', () => {
      last = Date.now()
      first = true
      connected()
    })
    c.on('close', () => stop('对方已离开房间'))
    c.on('error', () => stop('直连失败，请换个网络或重新加入'))
    c.on('data', (s) => {
      if (stopped || typeof s !== 'string' || s.length > 1600) return
      let d
      try {
        d = JSON.parse(s)
      } catch {
        return
      }
      if (!d || typeof d.t !== 'string') return
      last = Date.now()
      if (d.t !== 'ping') receive(d)
    })
  }
  peer.on('connection', (c) => (host ? wire(c) : c.close()))
  peer.on('open', () => {
    if (host) status('等待对手加入')
    else {
      status('正在连接房主…')
      wire(peer.connect(target, { label: 'duel-v3', serialization: 'raw', reliable: true }))
    }
  })
  peer.on('error', (e) => {
    if (first && link?.open) return
    stop(
      e.type === 'peer-unavailable'
        ? '房间不存在或已关闭'
        : e.type === 'unavailable-id'
          ? '房号已占用，请重试'
          : '连接失败，请检查网络',
    )
  })
  const timer = setTimeout(() => {
    if (!peer.open && !first) stop('连接超时，可先进入练习房')
  }, 18000)
  return {
    send,
    close() {
      clearTimeout(timer)
      stop()
    },
  }
}
