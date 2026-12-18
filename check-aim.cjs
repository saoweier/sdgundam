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
assert.equal(mod.exports.detectable(target, false, 91, 38, () => true, true), true)
assert.equal(mod.exports.detectable({ ...target, stealth: 1 }, false, 91, 38, () => true, true), false)
for (const build of [mod.exports.targeting, mod.exports.persistentTargeting]) {
  const lock = build()
  const other = { ...target }
  const tick = (distance, wall, competitor = false) => {
    const visible = mod.exports.detectable(target, false, distance, 38, () => wall, lock.current() === target)
    const candidates = visible ? [{ unit: target, error: distance > 38 ? 2 : 0.07 }] : []
    if (competitor) candidates.push({ unit: other, error: 0 })
    return lock.update(candidates, 0.016, true).locked
  }
  assert.equal(tick(60, false), null)
  assert.equal(tick(12, true), null)
  assert.equal(tick(12, false), target)
  assert.equal(tick(60, false, true), target)
  assert.equal(tick(12, true, true), target)
  assert.equal(tick(80, true), target)
  lock.clear()
  assert.equal(tick(80, true), null)
  assert.equal(tick(12, true, true), other)
}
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

const sticky = mod.exports.persistentTargeting()
const track = (...angles) =>
  sticky.update(
    angles.flatMap((error, i) => (error == null ? [] : [{ unit: i + 1, error }])),
    0.016,
    true,
  ).locked
assert.equal(track(0.6, 0.7, 1), 1)
assert.equal(track(3, 0.01, 1), 1)
sticky.next()
assert.equal(track(3, 0.01, 1), 2)
sticky.next()
assert.equal(track(0.1, 0.2, 1), 3)
sticky.next()
assert.equal(track(null, 0.3, 0.1), 2)
assert.equal(track(0.1, null, 0.4), 1)
assert.equal(track(), null)
const { fireTrim } = mod.exports
assert.deepEqual(fireTrim(2, -2, 78), { x: 0, y: 0 })
assert.ok(fireTrim(12, 0, 78).x < fireTrim(32, 0, 78).x)
assert.ok(Math.abs(fireTrim(500, 0, 78).x - 0.118) < 0.0001)
const desktop = process.argv.includes('--desktop')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: !desktop, isMobile: !desktop })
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
  const tap = (selector) => (desktop ? p.click(selector) : p.tap(selector))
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
  const cap = (n) => p.screenshot({ path: 'test-visual/aim-' + (desktop ? 'pc-' : '') + n + '.png' })
  const cdp = await p.context().newCDPSession(p)
  const drag = async (dx, dy = 0, trigger = false) => {
    const from = trigger
      ? await p.locator('#fire').evaluate((e) => {
          const r = e.getBoundingClientRect()
          return [r.x + r.width / 2, r.y + r.height / 2]
        })
      : [460, 210]
    if (desktop) {
      await p.mouse.move(...from)
      await p.mouse.down()
      await p.mouse.move(from[0] + (dx * 2.45) / 1.65, from[1] + (dy * 2.45) / 1.65, { steps: 5 })
      await p.mouse.up()
      return
    }
    const touch = (type, a) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: a === null ? [] : [{ id: 7, x: from[0] + dx * a, y: from[1] + dy * a }],
      })
    await touch('touchStart', 0)
    for (let i = 1; i <= 5; i++) await touch('touchMove', i / 5)
    await touch('touchEnd', null)
  }
  async function finger(button) {
    const r = await p.locator(button).boundingBox()
    const touch = (type, dx = 0, dy = 0) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: ['touchEnd', 'touchCancel'].includes(type)
          ? []
          : [{ id: 9, x: r.x + r.width / 2 + dx, y: r.y + r.height / 2 + dy }],
      })
    await touch('touchStart')
    return touch
  }
  const holdLock = async () => {
    const touch = await finger('#assist')
    await p.waitForTimeout(510)
    await touch('touchEnd')
  }
  try {
    await p.goto(process.env.ORBIT_LIVE_URL || 'https://orbit.test/')
    await p.waitForSelector('#boot', { state: 'detached', timeout: 75000 })
    await tap('#go')
    await tap('#cpuRoom')
    await p.selectOption('[name=mode]', 'range')
    await p.selectOption('#rivalPick', 'fengling1')
    await cap('setup')
    await tap('#roomAction')
    await p.waitForFunction(() => document.querySelector('#roomAction').innerText === '开始对战', null, {
      timeout: 60000,
    })
    await tap('#roomAction')
    await watch('tracking', 'locked')
    await p.waitForTimeout(450)
    assert.equal((await state()).targetIndex, '1')
    console.log('acquired', await state())
    assert.equal(await p.locator('#sight.guided').count(),1)
    await cap('start')
    if (desktop) {
      await drag(-60, 0, true)
      await watch('targetIndex', '2')
      await watch('tracking', 'locked')
      await p.waitForTimeout(350)
      console.log('switched', await state())
      await cap('switch')
      await drag(Math.round(((0.45 - Number((await state()).yaw)) * 390) / 2.45))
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
      assert.ok(await p.isVisible('#sight i'))
      assert.equal(await p.locator('#sight.guided').count(),0)
      await cap('free')
      console.log('free', later)
      await drag(-80, 35)
      await watch('tracking', 'locked')
      await tap('#assist')
      await watch('autoAim', 'off')
      assert.equal(await p.getAttribute('#assist', 'aria-pressed'), 'false')
      await drag(Math.round((-Number((await state()).yaw) * 390) / 2.45))
      await watch('tracking', 'free')
      await p.keyboard.press('f')
      await watch('tracking', 'locked')
      await tap('#weapons button:first-child')
      await watch('weapon', '1')
      await drag(Math.round(((-0.45 - Number((await state()).yaw)) * 390) / 2.45))
      await watch('targetIndex', '2')
      await watch('tracking', 'locked')
    } else {
      await watch('aimMode', 'persistent')
      await drag(125, -65)
      assert.equal((await state()).targetIndex, '1')
      await watch('tracking', 'locked')
      await holdLock()
      await watch('targetIndex', '2')
      await p.waitForTimeout(400)
      await cap('switch')
      for (const n of [3, 1]) {
        await holdLock()
        await watch('targetIndex', String(n))
        await p.waitForTimeout(400)
        await watch('tracking', 'locked')
      }
      const shot = await finger('#fire')
      await shot('touchMove', 32, -24)
      await p.waitForFunction(() => document.querySelector('#field').dataset.lastTrim !== '0,0')
      const [x, y] = (await p.getAttribute('#field', 'data-last-trim')).split(',').map(Number)
      assert.ok(x > 0.035 && y < -0.02)
      assert.equal((await state()).targetIndex, '1')
      assert.equal(await p.innerText('#sight span'), '修正')
      await cap('trim')
      await shot('touchMove', -18, 12)
      await p.waitForFunction(() => document.querySelector('#field').dataset.trim.startsWith('-'))
      assert.equal((await state()).targetIndex, '1')
      await shot('touchEnd')
      await watch('trim', '0,0')
      await watch('tracking', 'locked')
      const waitForRifle = () =>
        p.waitForFunction(() => document.querySelector('#weapons button:nth-child(2)').dataset.cooldown === '0.000')
      await waitForRifle()
      await tap('#fire')
      await watch('lastTrim', '0,0')
      await waitForRifle()
      const flick = await finger('#fire')
      await flick('touchMove', -34, 0)
      await flick('touchEnd')
      await p.waitForFunction(() => document.querySelector('#field').dataset.lastTrim.startsWith('-'))
      await watch('trim', '0,0')
      await waitForRifle()
      const abort = await finger('#fire')
      await abort('touchMove', 0, 32)
      await abort('touchCancel')
      await watch('trim', '0,0')
      await tap('#assist')
      await watch('autoAim', 'off')
      await drag(85, -38)
      await watch('tracking', 'free')
      const free = await state()
      await p.waitForTimeout(390)
      assert.equal((await state()).yaw, free.yaw)
      assert.ok(await p.isVisible('#sight i'))
      assert.equal(await p.locator('#sight.guided').count(),0)
      await cap('free')
      await tap('#assist')
      await watch('tracking', 'locked')
      await tap('#weapons button:first-child')
      await watch('weapon', '1')
      await drag(-48, -30, true)
      await watch('trim', '0,0')
      for (let i = 0; i < 3 && (await state()).targetIndex !== '2'; i++) {
        await holdLock()
        await p.waitForTimeout(150)
      }
      await watch('targetIndex', '2')
      await p.waitForTimeout(450)
      console.log('cycle, trim, recenter, cancel, manual, melee OK', x, y)
    }
    await tap('#weapons button:nth-child(2)')
    await p.keyboard.down('j')
    await p.waitForFunction(() => document.querySelector('#blue').innerText === '1', null, { timeout: 45000 })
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
        if (!desktop && (await state()).targetIndex !== String(id)) await holdLock()
        if (desktop)
          await drag(Math.round((((id === 1 ? 0 : 0.39) - Number((await state()).yaw)) * 390) / 2.45))
        await watch('targetIndex', String(id))
        await watch('tracking', 'locked')
        await p.keyboard.down('j')
        await p.waitForFunction((n) => Number(document.querySelector('#blue').innerText) === n, point, {
          timeout: 55000,
        })
        await p.keyboard.up('j')
        console.log('cleared', point)
      }
      assert.match(await p.innerText('#panel h2'), /胜利/)
      await p.waitForTimeout(1550)
      await cap('result')
      assert.equal(await p.textContent('.resultSheet .resultCell b'), '3')
      await tap('#panel button')
      assert.equal(await p.locator('.rangeMark').count(), 0)
      assert.deepEqual(errors, [])
      console.log('3 targets clear OK')
      return
    }
    await tap('#assist')
    await watch('autoAim', 'off')
    await tap('#pause')
    await tap('#panel button:last-child')
    assert.equal(await p.locator('.rangeMark').count(), 0)
    await p.selectOption('[name=mode]', 'duel')
    await tap('#roomAction')
    await p.waitForFunction(() => document.querySelector('#roomAction').innerText === '开始对战')
    await tap('#roomAction')
    await watch('mode', 'duel')
    assert.equal((await state()).autoAim, 'off')
    await tap('#assist')
    await watch('autoAim', 'on')
    // Deployments now start beyond radar. Approach before checking the lock.
    await p.keyboard.down('w')
    await p.keyboard.down('Shift')
    await watch('tracking', 'locked', 45000)
    await p.keyboard.up('Shift')
    await p.keyboard.up('w')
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
