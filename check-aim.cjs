const { chromium } = require('playwright')
const assert = require('node:assert/strict'),
  path = require('node:path'),
  es = require('esbuild')
const dir = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
const mod = {}
new Function(
  'module',
  es.buildSync({ entryPoints: ['aim.js'], format: 'cjs', bundle: true, write: false }).outputFiles[0].text,
)(mod)
const target = { hp: 100, protected: 0, stealth: 0, mods: { jam: false } }
const visible = (u, wall = false, range = 38, radar = false) =>
  mod.exports.detectable({ ...target, ...u }, radar, 20, range, () => wall)
assert.equal(visible({}), true)
assert.equal(visible({}, true), false)
assert.equal(visible({ protected: 1 }), false)
assert.equal(visible({ hp: 0 }), false)
assert.equal(visible({ stealth: 1 }), false)
assert.equal(visible({ mods: { jam: true } }), false)
assert.equal(visible({}, false, 19), false)
assert.equal(visible({ mods: { jam: true } }, false, 38, true), true)
const tracker = mod.exports.targeting()
const pick = (a, b, dt = 0.016, on = true) =>
  tracker.update(
    [a != null && { unit: 'A', error: a }, b != null && { unit: 'B', error: b }].filter(Boolean),
    dt,
    on,
  ).locked
assert.equal(pick(0.25), null)
assert.equal(pick(0.11), 'A')
assert.equal(pick(0.18, 0.095), 'A')
tracker.drag()
assert.equal(pick(0.07, 0.11), null)
assert.equal(pick(0.08, null, 0.2), null)
assert.equal(pick(0.18, 0.04), 'B')
assert.equal(pick(0.04, null), 'A')
assert.equal(pick(null, null), null)
assert.equal(pick(0.01, 0.02, 0.2, false), null)
assert.equal(pick(0.01, 0.02), 'A')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
  p.setDefaultTimeout(11000)
  const errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(e.stack.slice(0, 240))
  })
  if (!process.env.ORBIT_LIVE_URL)
    await p.route('https://orbit.test/**', (r) =>
      r.fulfill({ path: path.resolve(dir, new URL(r.request().url()).pathname.slice(1) || 'index.html') }),
    )
  const state = () =>
    p.evaluate(() => {
      const { tracking, targetIndex, yaw, pitch, aimError, autoAim, mode, weapon } =
        document.querySelector('#field').dataset
      return {
        tracking,
        targetIndex,
        yaw,
        pitch,
        aimError,
        autoAim,
        mode,
        weapon,
        enemy: document.querySelector('#target b').innerText,
        score: document.querySelector('#blue').innerText,
      }
    })
  const watch = (name, value, timeout = 4500) =>
    p.waitForFunction(([n, v]) => document.querySelector('#field').dataset[n] === v, [name, value], {
      timeout,
    })
  const cap = (n) => p.screenshot({ path: 'test-visual/aim-' + n + '.png' })
  const cdp = await p.context().newCDPSession(p)
  const drag = async (dx, dy = 0, trigger = false) => {
    const from = trigger
      ? await p.locator('#fire').evaluate((e) => {
          const r = e.getBoundingClientRect()
          return [r.x + r.width / 2, r.y + r.height / 2]
        })
      : [460, 210]
    const touch = (type, a) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: a === null ? [] : [{ id: 7, x: from[0] + dx * a, y: from[1] + dy * a }],
      })
    await touch('touchStart', 0)
    for (let i = 1; i <= 5; i++) await touch('touchMove', i / 5)
    await touch('touchEnd', null)
  }
  try {
    await p.goto(process.env.ORBIT_LIVE_URL || 'https://orbit.test/')
    await p.waitForSelector('#boot', { state: 'detached', timeout: 75000 })
    await p.tap('#go')
    await p.tap('#cpuRoom')
    await p.selectOption('[name=mode]', 'range')
    await p.selectOption('#rivalPick', 'fengling1')
    await cap('setup')
    await p.tap('#roomAction')
    await p.waitForFunction(() => document.querySelector('#roomAction').innerText === '开始对战', null, {
      timeout: 60000,
    })
    await p.tap('#roomAction')
    await watch('tracking', 'locked')
    await p.waitForTimeout(450)
    assert.equal((await state()).targetIndex, '1')
    console.log('acquired', await state())
    await cap('start')
    await drag(-60, 0, true)
    await watch('targetIndex', '2')
    await watch('tracking', 'locked')
    await p.waitForTimeout(350)
    console.log('switched', await state())
    await cap('switch')
    await drag(118)
    await watch('targetIndex', '3')
    await watch('tracking', 'locked')
    await p.waitForTimeout(350)
    await drag(80, -35)
    await watch('tracking', 'seek')
    const free = await state()
    await p.waitForTimeout(720)
    const later = await state()
    assert.equal(later.yaw, free.yaw)
    assert.equal(later.pitch, free.pitch)
    await cap('free')
    console.log('free', later)
    await drag(-80, 35)
    await watch('tracking', 'locked')
    await p.tap('#assist')
    await watch('autoAim', 'off')
    assert.equal(await p.getAttribute('#assist', 'aria-pressed'), 'false')
    await drag(-59)
    await p.waitForTimeout(400)
    assert.equal((await state()).tracking, 'free')
    await p.keyboard.press('f')
    await watch('tracking', 'locked')
    await p.tap('#weapons button:first-child')
    await watch('weapon', '1')
    await drag(-59)
    await watch('targetIndex', '2')
    await watch('tracking', 'locked')
    await p.tap('#weapons button:nth-child(2)')
    await p.keyboard.down('j')
    await p.waitForFunction(() => document.querySelector('#blue').innerText === '1', null, { timeout: 22000 })
    await p.keyboard.up('j')
    await p.waitForTimeout(320)
    console.log('kill', await state())
    assert.notEqual((await state()).targetIndex, '2')
    await cap('kill')
    if (process.argv.includes('--finish')) {
      for (const [id, point] of [
        [1, 2],
        [3, 3],
      ]) {
        await drag(Math.round((((id === 1 ? 0 : 0.39) - Number((await state()).yaw)) * 390) / 2.45))
        await watch('targetIndex', String(id))
        await watch('tracking', 'locked')
        await p.keyboard.down('j')
        await p.waitForFunction((n) => Number(document.querySelector('#blue').innerText) === n, point, {
          timeout: 55000,
        })
        await p.keyboard.up('j')
        console.log('cleared',point)
      }
      assert.match(await p.innerText('#panel h2'), /胜利/)
      await p.tap('#panel button')
      assert.equal(await p.locator('.rangeMark').count(), 0)
      assert.deepEqual(errors, [])
      console.log('3 targets clear OK')
      return
    }
    await p.tap('#assist')
    await watch('autoAim', 'off')
    await p.tap('#pause')
    await p.tap('#panel button:last-child')
    assert.equal(await p.locator('.rangeMark').count(), 0)
    await p.selectOption('[name=mode]', 'duel')
    await p.tap('#roomAction')
    await p.waitForFunction(() => document.querySelector('#roomAction').innerText === '开始对战')
    await p.tap('#roomAction')
    await watch('mode', 'duel')
    assert.equal((await state()).autoAim, 'off')
    await p.tap('#assist')
    await watch('tracking', 'locked')
    assert.equal(await p.evaluate(() => visualViewport.scale), 1)
    assert.deepEqual(errors, [])
    console.log('aim checks OK')
  } catch (e) {
    console.log(e.message.slice(0, 250), await state())
    await cap('failed')
    process.exitCode = 1
  } finally {
    await b.close()
  }
})()
