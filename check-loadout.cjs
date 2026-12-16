const { chromium } = require('playwright'),
  { start } = require('./local.cjs'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true })
    p.setDefaultTimeout(12000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    for (let i = 0; i < 5; i++) {
      if (i) {
        await p.locator('#quick').evaluate((el, i) => {
          el.value = i
          el.onchange()
        }, i)
        await p.waitForFunction(() => !document.querySelector('#team').disabled)
      }
      for (let j = 0; j < 3; j++) {
        await p.locator('.pick').nth(j).click()
        await p.tap('#review')
        await p.locator('#clips button').filter({ hasText: '必杀' }).tap()
        await p.locator('.scrub input').fill('660')
        await p.waitForTimeout(60)
        console.log(i, j, await p.textContent('.scrub output'))
        await p.tap('#return')
        if (j === 0) {
          await p.tap('#go')
          for (const [width, height] of [
            [844, 390],
            [390, 844],
          ]) {
            await p.setViewportSize({ width, height })
            if (width < height) {
              await p.tap('#keepPortrait')
              await p.locator('#turnPhone').waitFor({ state: 'hidden' })
            }
            const slots = p.locator('#weapons button:visible')
            console.log(width, await slots.allTextContents())
            for (let k = 0; k < (await slots.count()); k++) {
              await slots.nth(k).tap()
              assert.equal(await p.getAttribute('#field', 'data-weapon'), String(k + 1))
            }
            await p.tap('#fire')
            if (!i) {
              await p.waitForFunction(() => document.querySelector('#field').dataset.kind === 'shell')
              await p.screenshot({ path: 'test-visual/local-touch' + width + '.png' })
            }
          }
          await p.setViewportSize({ width: 844, height: 390 })
          await p.tap('#pause')
          await p.getByText('退出本局', { exact: true }).tap()
        }
      }
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
