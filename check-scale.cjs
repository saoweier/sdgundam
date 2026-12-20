const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const tab = await browser.newPage({ viewport: { width: 900, height: 430 }, hasTouch: true })
    const errors = []
    tab.on('pageerror', (e) => errors.push(e.message))
    require('fs').mkdirSync('test-visual', { recursive: true })
    await tab.addInitScript(() => {
      const raf = requestAnimationFrame.bind(window)
      window.pending = []
      window.requestAnimationFrame = (fn) => (window.stopClock ? pending.push(fn) : raf(fn))
    })
    await start(tab, process.env.ORBIT_PACK || 'D:/CEM')
    await tab.evaluate(() => (window.stopClock = true))
    await tab.waitForTimeout(150)
    const tick = async (count) =>
      tab.evaluate((n) => {
        window.now ??= performance.now()
        for (let i = 0; i < n; i++) pending.splice(0).forEach((fn) => fn((window.now += 1000 / 60)))
        return { ...document.querySelector('#field').dataset }
      }, count)
    const shot = async (n) => tab.screenshot({ path: 'test-visual/local-scale-' + n + '.png' })
    const click = (sel) => tab.locator(sel).evaluate((el) => el.click())
    const pauseExit = async () => {
      await click('#pause')
      await click('#panel button:last-child')
    }
    await tick(2)
    assert.equal(await tab.locator('#stageSelect option').count(), require('./pvp-stages.json').length)
    for (let i = 0; i < require('./pvp-stages.json').length; i++) {
      await click('#go')
      await tab.selectOption('#stageSelect', String(i))
      await tab.waitForFunction(() => !document.querySelector('#go').disabled, null, { polling: 60 })
      assert.equal(await tab.inputValue('#stageSelect'), String(i))
      await click('#stageGo')
      const state = await tick(3)
      console.log(i, state.distance, state.size, state.enemySize)
      assert.equal(state.map, String(i))
      assert.equal(state.terrainScale, '2.5')
      assert.ok(+state.size > 0.5 && +state.size < 0.53)
      assert.ok(+state.distance > 12 && +state.distance < 20)
      await shot(i)
      if (i === 2) {
        await tab.setViewportSize({ width: 390, height: 844 })
        await tab.waitForTimeout(120)
        await tick(3)
        await shot('portrait')
        await tab.setViewportSize({ width: 900, height: 430 })
        await tab.waitForTimeout(120)
        await tab.keyboard.down('w')
        await tab.keyboard.down('Shift')
        await tick(30)
        await shot('near')
        await tab.keyboard.up('Shift')
        await tab.keyboard.up('w')
      }
      if (i === 11) {
        await tab.keyboard.down('Space')
        await tab.keyboard.down('d')
        await tick(34)
        await shot('air')
        await tab.keyboard.up('Space')
        await tab.keyboard.up('d')
      }
      await pauseExit()
      await tick(1)
      assert.equal(await tab.locator('#hangar').isVisible(), true)
    }
    await shot('hangar')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
