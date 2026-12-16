const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  { start } = require('./local.cjs')
;(async () => {
  require('node:fs').mkdirSync('test-visual', { recursive: true })
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true })
    p.setDefaultTimeout(15000)
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.log(e.message)
    })
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 250))
    })
    await start(p, 'D:/CEM')
    const shot = (n) => p.screenshot({ path: 'test-visual/local-exp-' + n + '.jpg', quality: 86 })
    console.log(
      'groups',
      await p.locator('#quick option').count(),
      'maps',
      await p.locator('#stageSelect option').count(),
    )
    await shot('hangar')
    await p.click('#details')
    console.log(await p.textContent('#spec'))
    await shot('details')
    await p.click('#panel button')
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('tall')
    await p.setViewportSize({ width: 844, height: 390 })
    for (let i = 2; i < (await p.locator('#stageSelect option').count()); i++) {
      await p.selectOption('#stageSelect', String(i))
      await p.waitForFunction(() => !document.querySelector('#go').disabled)
      assert.equal(await p.inputValue('#stageSelect'), String(i))
      await p.click('#go')
      await p.waitForTimeout(180)
      await shot('map' + i)
      const inspect = () =>
        p.evaluate(() => [
          document.querySelector('#target small').textContent,
          document.querySelector('#field').dataset.distance,
          document.querySelector('#life b').textContent,
        ])
      const prev = await inspect()
      await p.keyboard.down('w')
      await p.waitForTimeout(430)
      await p.keyboard.up('w')
      console.log(i, prev.join(' '), '->', (await inspect())[1])
      await p.click('#pause')
      await p.getByText('退出本局', { exact: true }).click()
    }
    for (const i of [5, 10, 25, 50, 100, 150]) {
      await p.locator('#quick').evaluate((el, i) => {
        el.value = i
        el.onchange()
      }, i)
      await p.waitForFunction(() => !document.querySelector('#team').disabled)
      assert.equal(await p.isVisible('#library'), false, await p.textContent('#feedback'))
      console.log('loaded', i, await p.locator('.pick span').allTextContents())
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
