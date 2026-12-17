const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
function verifyRules() {
  const es = require('esbuild'),
    m = {}
  new Function(
    'module',
    es.buildSync({
      stdin: {
        contents:
          "export * from './ordnance.js';export {createRack,spend,tickRack} from './catalog.js';export {Vector3} from 'three'",
        resolveDir: process.cwd(),
      },
      bundle: true,
      platform: 'node',
      format: 'cjs',
      write: false,
    }).outputFiles[0].text,
  )(m)
  const { damageScale, blastRadius, intersect, Vector3, createRack, spend, tickRack } = m.exports
  const near = { p: new Vector3(0, 0, 1), hp: 5000, size: 0.5 },
    origin = new Vector3(0, 0.02, 0)
  const shield = (a, b) => intersect(a, b, { x: 0, z: 0.45, w: 3, d: 0.1, h: 2 })
  const open = () => false
  assert.equal(damageScale(origin, 2.5, near, false, shield), 0)
  assert.equal(damageScale(origin, 2.5, near, true, open), 1)
  for (const status of [{ protected: 1 }, { down: 0.5 }, { hp: 0 }])
    for (const direct of [true, false])
      assert.equal(damageScale(origin, 2.5, { ...near, ...status }, direct, open), 0)
  assert.ok(damageScale(origin, 2.5, near, false, open) > 0)
  assert.equal(damageScale(origin, 2.5, { ...near, p: new Vector3(0, 3, 0) }, false, open), 0)
  const round = { type: 2, power: 600, name: '磁轨炮', extentA: 100, extentB: 70 }
  assert.equal(blastRadius(round), 2.5)
  assert.equal(blastRadius({ ...round, type: 3 }), 0)
  assert.equal(blastRadius({ ...round, name: '机枪' }), 0)
  for (const magazine of [true, false]) {
    const a = {
      rack: createRack({ gear: [null, { ...round, rounds: 4, magazine, refillFrames: 120 }] }),
      mods: { reload: [1, 1, 1] },
    }
    const w = a.rack[1]
    spend(w)
    tickRack(a, 0.5)
    assert.equal(w.timer, magazine ? 0 : 1.5)
    for (let i = 0; i < 3; i++) spend(w)
    tickRack(a, 2)
    assert.equal(w.ammo, magazine ? 4 : 1)
  }
}
verifyRules()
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
    // Disable sticky touch aim before testing ground shots with the manual reticle.
    await p.keyboard.press('f')
    const fireAt = async (dx, dy) => {
      await restart()
      await p.waitForFunction(() => !document.querySelector('#transform').disabled, null, { polling: 35 })
      await p.keyboard.press('3')
      await p.mouse.move(526, 269)
      await p.mouse.down({ button: 'right' })
      await p.mouse.move(526 + dx, 269 + dy)
      await p.mouse.up({ button: 'right' })
      await tick(2)
      await p.keyboard.press('j')
      await until((s) => s.blastContact, 35)
      // Allow both independently swept railgun rounds to settle.
      const state = await tick(3)
      console.log(
        dx,
        dy,
        state.foe,
        state.blastContact,
        state.blastPoint,
        state.blastDamage,
        state.blastScale,
      )
      const hp = Number((await p.textContent('#target b')).split('　').at(-1))
      assert.equal(14850 - hp, +state.blastDamage)
      assert.equal(state.blastRadius, '2.5')
      return state
    }
    const direct = await fireAt(-40, 20)
    const near = await fireAt(-64, 30)
    await tick(7)
    await shot('blast-near')
    const edge = await fireAt(-64, 28)
    const out = await fireAt(-130, 30)
    const air = await fireAt(0, 0)
    assert.equal(direct.blastContact, 'unit')
    assert.equal(+direct.blastDamage, 1508)
    for (const h of [near, edge, out]) assert.equal(h.blastContact, 'ground')
    assert.ok(
      +direct.blastDamage > +near.blastDamage &&
        +near.blastDamage > +edge.blastDamage &&
        +edge.blastDamage > 0,
    )
    assert.equal(+out.blastDamage, 0)
    assert.equal(air.blastContact, 'range')
    assert.equal(+air.blastDamage, 0)
    await restart()
    await p.keyboard.press('3')
    await p.keyboard.down('j')
    for (const n of [3, 2, 1, 0]) {
      const state = await until((s) => Number(s.ammo.split(',')[2]) === n, 42)
      const ammo = await p.locator('#weapons button').nth(2).getAttribute('data-ammo')
      assert.equal(ammo, ['empty', 'low', 'mid', 'high'][n])
      const pct = await p
        .locator('#weapons button')
        .nth(2)
        .evaluate((el) => el.style.getPropertyValue('--stock'))
      assert.equal(pct, 25 * n + '%')
      console.log(n, ammo, pct)
      await shot('ammo-' + n)
    }
    await p.keyboard.up('j')
    await until((s) => s.ammo === '0,10,1', 120)
    assert.equal(await p.getAttribute('#weapons button:nth-child(3)', 'data-ammo'), 'low')
    await shot('ammo-refill')
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
