const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    require('node:fs').mkdirSync('test-visual', { recursive: true })
    const p = await b.newPage({ viewport: { width: 1080, height: 600 }, hasTouch: true })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (e) => {
      if (e.type() === 'error') console.log('ERR', e.text().slice(0, 400))
    })
    await p.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window)
      window.next = []
      window.requestAnimationFrame = (fn) => (window.frozen ? window.next.push(fn) : raf(fn))
      window.sounds = []
      const orig = AudioContext.prototype.decodeAudioData
      AudioContext.prototype.decodeAudioData = function (bytes) {
        return orig.call(this, bytes).then((buffer) => {
          window.sounds.push(buffer.duration)
          return buffer
        })
      }
    })
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    const shot = async (name) => p.screenshot({ path: 'test-visual/local-fx-' + name + '.png' })
    const click = (sel) => p.locator(sel).evaluate((e) => e.click())
    await p.click('#drawOpen')
    await p.click('#drawFive')
    await p.click('#yesDraw')
    await p.click('#skipDraw')
    assert.equal(await p.locator('#prizeList button').count(), 5)
    await p.click('#finishDraw')
    await p.waitForFunction(() => document.querySelectorAll('#drawResults img[src]').length === 5)
    assert.equal(await p.textContent('#tickets'), '7')
    await shot('draw')
    await p.click('#myTab')
    await p.click('#prevFleet')
    await p.waitForFunction(() => document.querySelectorAll('#album canvas[data-model]').length === 6)
    assert.equal(await p.locator('#album button').count(), 6)
    assert.equal(await p.innerText('#fleetPage'), '1 / 2')
    await p.fill('#findUnit', 'baixue1')
    await p.click('#album button[data-unit=baixue1]')
    await p.evaluate(() => (document.querySelector('#album').scrollTop = 0))
    await shot('room')
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('room-phone')
    await p.click('#saveTeam')
    await p.waitForSelector('#collection', { state: 'hidden' })
    await p.setViewportSize({ width: 1080, height: 600 })
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    assert.equal(await p.getAttribute('#hangar', 'data-unit'), 'BAIXUE1')
    await p.click('#roomOpen')
    assert.equal(await p.textContent('#tickets'), '7')
    await p.click('#roomClose')
    await p.click('#go')
    await p.click('#stageGo')
    await p.evaluate(() => {
      window.frozen = true
      window.testTime = performance.now()
    })
    await p.waitForFunction(() => window.next.length > 0, null, { polling: 30, timeout: 10000 })
    await p.evaluate(() => {
      window.testTime = performance.now()
    })
    const tick = async (n) =>
      p.evaluate((n) => {
        for (let i = 0; i < n; i++) window.next.splice(0).forEach((cb) => cb((window.testTime += 1000 / 60)))
        return { ...document.querySelector('#field').dataset }
      }, n)
    const restart = async () => {
      for (const sel of ['#pause', '#panel button:last-child', '#go', '#stageGo'])
        await p.locator(sel).evaluate((el) => el.click())
      await tick(2)
    }
    const until = async (pred, count = 130) => {
      let state
      for (let i = 0; i < count; i++) {
        state = await tick(3)
        if (pred(state)) return state
      }
      throw Error(JSON.stringify(state))
    }
    assert.equal((await tick(1)).aim, 'assist')
    await p.keyboard.down('j')
    const knocked = await until((s) => +s.enemyDown > 0, 28)
    console.log('cannon', knocked.enemyMotion, knocked.ammo)
    assert.equal(knocked.aim, 'manual')
    assert.equal(await p.locator('#target').isVisible(), false)
    const hp = await p.textContent('#target b')
    await tick(36)
    await shot('knockdown')
    await tick(67)
    assert.equal(await p.textContent('#target b'), hp)
    assert.equal(await p.locator('#target').isVisible(), false)
    await p.keyboard.up('j')
    await tick(38)
    assert.equal(await p.locator('#target').isVisible(), true)
    await click('#pause')
    await click('#panel button:last-child')
    await click('#roomOpen')
    await p.fill('#findUnit', 'fszy1')
    await click('#album button[data-unit=fszy1]')
    await click('#saveTeam')
    await p.waitForFunction(() => !document.querySelector('#collection').open, null, { polling: 50 })
    await click('#go')
    await click('#stageGo')
    await tick(1)
    await p.keyboard.down('w')
    await p.keyboard.down('Shift')
    await until((s) => +s.distance < 6)
    await p.keyboard.up('Shift')
    await p.keyboard.up('w')
    await p.keyboard.press('1')
    await p.keyboard.down('j')
    const values = new Set()
    let canceled = false
    for (let n = 0; n < 75; n++) {
      let state = await tick(3)
      values.add(+state.stagger)
      // FSZY1 has a long recovery after its fourth hit. Cancel to re-enter
      // before the sparring partner can retaliate. The meter must survive.
      if (!canceled && +state.stagger === 800) {
        canceled = true
        await p.keyboard.press('2')
        await p.keyboard.press('1')
      }
      if (+state.enemyDown > 0) break
    }
    console.log('melee', values)
    assert.ok([0, 200, 400, 600, 800].every((n) => values.has(n)))
    assert.ok(+(await tick(1)).enemyDown > 0)
    await p.keyboard.up('j')
    await restart()
    await p.keyboard.press('f')
    assert.equal((await tick(1)).autoAim, 'off')
    await p.mouse.move(680, 240)
    await p.mouse.down({ button: 'right' })
    const assist = await tick(22)
    assert.equal(assist.aim, 'assist')
    await p.keyboard.press('3')
    assert.equal((await tick(2)).aim, 'assist')
    await p.mouse.up({ button: 'right' })
    assert.equal((await tick(1)).aim, 'manual')
    await p.keyboard.press('2')
    await p.keyboard.down('f')
    await tick(60)
    await shot('tracking')
    const normal = await tick(50)
    const boosted = await tick(22)
    console.log('error', normal.aimError, boosted.aimError)
    assert.ok(+normal.aimError < 0.65 && Number.isFinite(+boosted.aimError) && boosted.aim === normal.aim)
    await p.keyboard.up('f')
    await p.mouse.down()
    await p.mouse.move(820, 170, { steps: 4 })
    await p.mouse.up()
    const manual = await tick(10)
    assert.ok(+manual.aimError > 3)
    await shot('manual')
    console.log('manual', manual.aimError)
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
