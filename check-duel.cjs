const { chromium } = require('playwright'),
  path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
const dir = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
const live = process.env.ORBIT_LIVE_URL
const errors = []
;(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: [
      '--enable-unsafe-swiftshader',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
    ],
  })
  const pages = []
  const peers = new Map()
  async function load() {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true })
    pages.push(p)
    if (pages.length === 2) await p.addInitScript(() => {
      localStorage.setItem('orbitRush.collection.v1', JSON.stringify({xp:{fengling1:800}}))
    })
    if (process.argv.includes('--local-signaling')) {
      // Relay only discovery and SDP locally. Game data still uses the real WebRTC channel.
      await p.route('https://0.peerjs.com/**', (r) =>
        r.fulfill({ body: 'guest-1', headers: { 'Access-Control-Allow-Origin': '*' } }),
      )
      await p.routeWebSocket('wss://0.peerjs.com/**', (ws) => {
        const id = new URL(ws.url()).searchParams.get('id')
        peers.set(id, ws)
        ws.onClose(() => peers.delete(id))
        ws.onMessage((msg) => {
          const d = JSON.parse(msg)
          peers.get(d.dst)?.send(JSON.stringify({ ...d, src: id }))
        })
        ws.send(JSON.stringify({ type: 'OPEN' }))
      })
    }
    p.setDefaultTimeout(22000)
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.log(e.stack.slice(0, 370))
    })
    p.on('console', (m) => {
      if (['error', 'warning'].includes(m.type())) console.log(m.text().slice(0, 120))
    })
    if (!live)
      await p.route('https://orbit.test/**', (r) => {
        const name = new URL(r.request().url()).pathname.slice(1) || 'index.html'
        return r.fulfill({ path: path.resolve(dir, name) })
      })
    await p.goto(live || 'https://orbit.test/')
    await p.waitForSelector('#boot', { state: 'detached', timeout: 75000 })
    await p.tap('#go')
    await p.waitForSelector('#hall:visible')
    return p
  }
  const cap = (p, name) => p.screenshot({ path: 'test-visual/duel-' + name + '.png' })
  const waitReady = (p, label) =>
    p.waitForFunction((label) => document.querySelector('#roomAction').textContent === label, label)
  const info = (p) =>
    p.evaluate(() =>
      ['loungeName', 'roomLog', 'hubLog', 'roomAction', 'blue', 'red', 'clock', 'life', 'target']
        .map((i) => document.getElementById(i).innerText)
        .join('|')
        .slice(0, 240),
    )
  try {
    const h = await load()
    await cap(h, 'hall')
    await h.tap('#cpuRoom')
    await h.selectOption('[name=rank]', 'B')
    assert.equal(await h.locator('#selfPick option').count(), 94)
    assert.ok(await h.isDisabled('#roomAction'))
    await h.selectOption('#selfPick', { index: 0 })
    await h.selectOption('[name=mode]', 'stock')
    await h.selectOption('[name=map]', '3')
    await cap(h, 'table')
    await h.tap('#roomAction')
    await waitReady(h, '开始对战')
    await h.tap('#roomAction')
    await h.waitForFunction(() => document.querySelector('#field').dataset.mode === 'stock')
    assert.equal(await h.innerText('#blue'), '3')
    await cap(h, 'practice')
    await h.tap('#pause')
    await h.tap('#panel button:last-child')
    await h.tap('#exitHall')
    if (process.argv.includes('--cpu')) return
    const g = await load()
    await h.tap('#createRoom')
    await h.waitForFunction(() => document.querySelector('#roomLog').textContent.includes('等待对手'))
    const code = (await h.innerText('#loungeName')).slice(-6)
    await g.fill('#roomCode', code)
    await g.tap('#joinRoom')
    await h.waitForFunction(() => !document.querySelector('#roomAction').disabled)
    if (process.argv.includes('--burst')) await h.selectOption('#selfPick','gutie1')
    if (process.argv.includes('--pods')) await h.selectOption('#selfPick', '4674')
    if (process.argv.includes('--random')) {
      await h.selectOption('[name=map]', 'random')
      await g.waitForFunction(() => document.querySelector('[name=map]').value === 'random')
    }
    if (process.argv.includes('--effects')) await h.selectOption('#selfPick', 'xunlei2')
    await g.selectOption('#selfPick', 'fengling1')
    await h.waitForFunction(() => document.querySelector('#rivalSeat h3')?.innerText.includes('风灵'))
    assert.match(await h.textContent('#rivalSeat .sideRank'), /Lv\.3/)
    assert.match(await g.textContent('#rivalSeat .sideRank'), /Lv\.1/)
    await h.selectOption('[name=mode]', 'duel')
    await g.waitForFunction(() => document.querySelector('[name=mode]').value === 'duel')
    await g.tap('#roomFit')
    await g.tap('#partChoices button[data-choice="1"]')
    await g.tap('#fitSave')
    await h.waitForFunction(() => document.querySelector('#rivalSeat').dataset.kit === '1000')
    await g.tap('#roomAction')
    await waitReady(g, '取消准备')
    await h.tap('#roomAction')
    await waitReady(h, '开始对战')
    console.log('paired', await info(h))
    await cap(h, 'ready')
    await h.tap('#roomAction')
    await Promise.all(
      [h, g].map((p) => p.waitForFunction(() => document.querySelector('#field').dataset.match === 'peer')),
    )
    assert.equal(await h.getAttribute('#field','data-unit-level'),'1')
    assert.equal(await g.getAttribute('#field','data-unit-level'),'3')
    const positions = await Promise.all([h,g].map(p => p.evaluate(() => {
      const {distance, location, foe, tracking} = document.querySelector('#field').dataset
      return {distance:+distance, position:location.split(',').map(Number), foe:foe.split(',').map(Number), tracking}
    })))
    console.log('starts', positions)
    for (const [i,p] of positions.entries()) {
      assert.ok(p.distance > 65)
      for (const axis of [0,2]) {
        assert.ok(Math.abs(p.position[axis]+p.foe[axis]) < 0.1)
        assert.ok(Math.abs(p.position[axis]-positions[1-i].foe[axis]) < 0.1)
      }
    }
    if (process.argv.includes('--random')) {
      await Promise.all(
        [h, g].map((p) => p.waitForFunction(() => document.querySelector('#field').dataset.map)),
      )
      const map = (p) => p.getAttribute('#field', 'data-map')
      assert.equal(await map(h), await map(g))
      console.log('Both peers drew map', await map(h))
      assert.deepEqual(errors, [])
      return
    }
    // Cross the map before exercising weapons with finite reach.
    await Promise.all([h,g].map(async p => {
      await p.keyboard.down('w')
      await p.keyboard.down('Shift')
    }))
    await h.waitForFunction(() => +document.querySelector('#field').dataset.distance < 30, null, {timeout:60000})
    await Promise.all([h,g].map(async p => {
      await p.keyboard.up('Shift')
      await p.keyboard.up('w')
    }))
    if (process.argv.includes('--burst')) {
      await h.waitForFunction(() => document.querySelector('#field').dataset.aligned === 'true')
      await h.waitForTimeout(450)
      await h.keyboard.press('2')
      await h.keyboard.press('j')
      await Promise.all([h,g].map(p=>p.waitForFunction(() => +document.querySelector('#field').dataset.damageCount >= 10)))
      await cap(h, 'burst')
      const state = await Promise.all([h,g].map(p=>p.evaluate(()=>({...document.querySelector('#field').dataset}))))
      assert.equal(state[0].ammo.split(',')[1],'30')
      for (const s of state) assert.equal(s.damageCount,'10')
      assert.deepEqual(errors, [])
      console.log('GUTIE1 peer: 1 tap, 10 shots, 10 hits on both peers')
      return
    }
    if (process.argv.includes('--pods')) {
      await h.waitForFunction(() => document.querySelector('#field').dataset.tracking === 'locked')
      await h.keyboard.press('i')
      await g.waitForFunction(() => +document.querySelector('#field').dataset.enemyPods > 0)
      await h.tap('#assist')
      await h.waitForFunction(() => +document.querySelector('#field').dataset.damageCount >= 2)
      await g.waitForFunction(() => +document.querySelector('#field').dataset.damageCount >= 2)
      await cap(h, 'pursuit')
      await h.waitForFunction(() => document.querySelector('#field').dataset.pods === '0')
      console.log('Peer drone deployed, hit after unlock and returned')
      assert.deepEqual(errors, [])
      return
    }
    if (process.argv.includes('--effects')) {
      await h.keyboard.press('i')
      await g.waitForFunction(() => document.querySelector('#field').dataset.enemyStatus?.includes('隐身'))
      await h.waitForFunction(() => document.querySelector('#field').dataset.status?.includes('隐身'))
      await g.waitForFunction(() => document.querySelector('#target').hidden)
      await cap(g, 'cloak')
      await g.waitForFunction(() => !document.querySelector('#field').dataset.enemyStatus)
      await g.waitForFunction(() => document.querySelector('#field').dataset.tracking === 'locked')
      await g.keyboard.press('i')
      await h.waitForFunction(() => document.querySelector('#field').dataset.status?.includes('控制回路冲击'), null, {
        polling: 30,
      })
      console.log('peer cloak, reacquire, stun OK')
      assert.deepEqual(errors, [])
      return
    }
    if (process.argv.includes('--complete')) {
      await h.keyboard.down('f')
      await h.keyboard.down('j')
      await Promise.all([h, g].map((p) => p.waitForSelector('#modal[open]', { timeout: 85000 })))
      console.log('results', await h.textContent('#panel h2'), await g.textContent('#panel h2'))
      assert.match(await h.textContent('#panel h2'), /胜利/)
      assert.match(await g.textContent('#panel h2'), /战败/)
      await h.tap('#panel button')
      await g.waitForSelector('#arenaTable:visible')
      await g.tap('#roomAction')
      await waitReady(g, '取消准备')
      await h.tap('#roomAction')
      await waitReady(h, '开始对战')
      await h.tap('#roomAction')
      await g.waitForSelector('#game:visible')
      assert.deepEqual(errors, [])
      console.log('Rematch OK')
      return
    }
    await h.keyboard.down('f')
    await h.keyboard.down('j')
    await g.keyboard.down('f')
    await g.keyboard.down('j')
    await h.waitForTimeout(5300)
    console.log('host', await info(h), 'guest', await info(g))
    await cap(h, 'host')
    await cap(g, 'guest')
    for (const p of [h, g]) {
      await p.keyboard.up('j')
      await p.keyboard.up('f')
    }
    await h.waitForTimeout(800)
    const stats = (p) =>
      p.evaluate(() => [
        document
          .querySelector('#life b')
          .innerText.match(/(\d+) \/ (\d+)$/)
          ?.slice(1),
        document.querySelector('#target b').innerText,
      ])
    const left = await stats(h),
      right = await stats(g)
    console.log('HP', left, right)
    assert.ok(
      Number(left[0][0]) < Number(left[0][1]) ||
        Number(right[0][0]) < Number(right[0][1]) ||
        Number(await h.innerText('#blue')) + Number(await h.innerText('#red')) > 0,
    )
    assert.ok(left[1].includes(right[0][0]) && right[1].includes(left[0][0]))
    await h.tap('#pause')
    await h.tap('#panel button:last-child')
    await g.waitForSelector('#arenaTable:visible')
    await g.tap('#exitHall')
    await h.waitForSelector('#hall:visible')
    assert.deepEqual(errors, [])
    console.log('OK')
  } catch (e) {
    console.error(e.message.slice(0, 300))
    for (const [i, p] of pages.entries()) {
      console.log(await info(p))
      await cap(p, 'error' + i)
    }
    process.exitCode = 1
  } finally {
    await b.close()
  }
})()
