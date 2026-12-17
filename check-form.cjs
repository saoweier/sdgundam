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
    const click = (sel) => p.locator(sel).evaluate((e) => e.click())
    for (const [i, base, form] of [
      [0, 'fszy1', 'fszy2'],
      [1, 'fengling1', 'fengling2'],
      [2, 'kexi1', 'kexi2'],
    ]) {
      if (i) {
        await click('#pause')
        await click('#panel button:last-child')
        await click('#choices button:nth-child(' + (i + 1) + ')')
        await click('#go')
        await click('#stageGo')
      }
      const start = await tick(2)
      assert.equal(start.form, base)
      await p.waitForFunction(() => !document.querySelector('#transform').disabled, null, {
        polling: 80,
        timeout: 10000,
      })
      if (!i) {
        await p.keyboard.press('j')
        assert.equal((await tick(13)).ammo, '0,10,4')
        assert.equal((await tick(1)).ammo, '0,9,4')
        await p.keyboard.down('Space')
        await tick(14)
        await p.keyboard.up('Space')
      }
      const before = await tick(1)
      if (i === 0) await p.keyboard.press('r')
      else await click('#transform')
      const stage = await tick(2)
      console.log(stage.changing, stage.form, stage.ammo, stage.en)
      assert.equal(stage.changing, 'change_ma')
      if (!i) await shot('transforming')
      const active = await tick(18)
      console.log('active', active.form, active.motion, active.ammo, active.size)
      assert.equal(active.form, form)
      assert.equal(active.changing, '')
      await p.waitForFunction(() => document.querySelector('#ult canvas') &&
        document.querySelector('#fire canvas') && [...document.querySelectorAll('#weapons button')]
          .every(b => b.hidden || b.querySelector('canvas')), null, {polling: 40, timeout: 5000})
      const images = await p.locator('#weapons canvas, #ult canvas').evaluateAll(nodes => nodes.map(c => c.dataset.texture))
      const expected = [['2028','2092'], ['0956','0958','3615'], ['2032','8692','2028','2088']][i]
      assert.deepEqual(images, expected)
      assert.equal(await p.getAttribute('#fire canvas', 'data-texture'),
        await p.getAttribute('#weapons [aria-pressed="true"] canvas', 'data-texture'))
      await shot('form' + i)
      if (!i) {
        assert.equal(active.weapon, '1')
        assert.equal(await p.locator('#weapons button:visible').count(), 1)
        assert.equal(
          await p.getAttribute('#fire i', 'data-icon'),
          await p.getAttribute('#weapons button:visible i', 'data-icon'),
        )
        assert.equal(active.ammo, '3,0,0')
        await p.keyboard.press('j')
        assert.equal((await tick(11)).ammo, '3,0,0')
        const fire = await tick(1)
        console.log(fire.motion, fire.kind, fire.ammo)
        assert.equal(fire.kind, 'beam')
        assert.equal(fire.ammo, '2,0,0')
        await shot('mafire')
        await p.setViewportSize({ width: 390, height: 844 })
        await p.waitForTimeout(130)
        if (await p.locator('#turnPhone').isVisible()) await click('#keepPortrait')
        await tick(1)
        await shot('maphone')
        const testHUD = async () => {
          const layout = await p.evaluate(() => {
            const rect = (s) => document.querySelector(s).getBoundingClientRect()
            return [rect('#spMeter').bottom, rect('#perks').top, rect('#perks').bottom, rect('#notice').top]
          })
          assert.ok(layout[0] < layout[1] && layout[2] < layout[3], String(layout))
        }
        await testHUD()
        await p.setViewportSize({ width: 844, height: 390 })
        await p.waitForTimeout(150)
        await tick(1)
        await shot('maland')
        assert.equal((await tick(1)).passives, '')
        assert.ok(await p.locator('#perks').isVisible())
        await p.setViewportSize({ width: 1080, height: 600 })
        await p.waitForTimeout(100)
        await tick(1)
      }
      await tick(79)
      await p.keyboard.press('r')
      const back = await tick(6)
      assert.equal(back.changing, 'change_ms')
      const after = await tick(52)
      assert.equal(after.form, base)
      assert.equal(after.weapon, '2')
      await p.waitForFunction(() => document.querySelector('#fire canvas')?.dataset.texture === '0958',
        null, {polling: 40, timeout: 5000})
      assert.equal(await p.getAttribute('#ult canvas', 'data-texture'), ['2088','2092','1510'][i])
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
