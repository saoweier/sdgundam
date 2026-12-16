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
    await p.setViewportSize({ width: 1080, height: 720 })
    await p.click('#storeTab')
    await p.waitForFunction(() => document.querySelectorAll('#offers img[src]').length === 5)
    await shot('store')
    await p.click('#nextShop')
    await p.fill('#shopQuery', 'fszy3')
    await p.waitForFunction(() => document.querySelector('#highlight img[src]'))
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('mobile-store')
    await p.click('#redeem')
    assert.equal(await p.textContent('#tickets'), '12')
    await p.click('#redeem')
    const after = Number(await p.textContent('#tickets'))
    assert.ok(after < 12)
    await p.click('#drawTab')
    await p.locator('.pools button').nth(2).click()
    await p.click('#drawOne')
    assert.equal(Number(await p.textContent('#tickets')), after - 1)
    await p.waitForFunction(() => document.querySelector('#drawResults img[src]'))
    await shot('mobile-pool')
    await p.click('#roomClose')
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    await p.click('#roomOpen')
    assert.equal(Number(await p.textContent('#tickets')), after - 1)
    assert.equal(await p.locator('#album button').count(), 6)
    console.log('shop and pool passed')
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
