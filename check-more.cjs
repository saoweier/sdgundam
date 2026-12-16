const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true })
    p.setDefaultTimeout(10000)
    p.on('pageerror', (error) => console.error(error.message))
    p.on('console', (e) => {
      if (!e.text().includes('stall') && ['warning', 'error'].includes(e.type()))
        console.log(e.text().slice(0, 500))
    })
    await start(p, 'D:/CEM')
    const shot = async (n) => {
      await p.waitForTimeout(180)
      await p.screenshot({ path: 'test-visual/local-' + n + '.png' })
    }
    const exit = async () => {
      await p.click('#pause')
      await p.getByText('退出本局', { exact: true }).click()
    }
    for (let i = 0; i < 3; i++) {
      console.log(await p.textContent('#map b'))
      await p.click('#go')
      await shot('map' + i)
      await p.keyboard.down('a')
      await p.keyboard.down('Shift')
      await p.keyboard.down('Space')
      await p.waitForTimeout(570)
      console.log(await p.textContent('#life'), await p.getAttribute('#field', 'data-motion'))
      await p.keyboard.up('Space')
      await p.keyboard.up('a')
      await p.keyboard.down('d')
      await shot('flying' + i)
      console.log(await p.textContent('#life'), await p.getAttribute('#field', 'data-motion'))
      await p.keyboard.up('Shift')
      await p.keyboard.up('d')
      await exit()
      await p.click('#map')
    }
    for (const i of ['1', '2', '3', '4']) {
      await p.locator('#quick').evaluate((el, i) => {
        el.value = i
        el.onchange()
      }, i)
      await p.waitForFunction(() => !document.querySelector('#team').disabled)
      console.log(i, await p.textContent('#feedback'), await p.locator('.pick span').allTextContents())
      if (await p.isVisible('#library')) {
        await p.click('#dismiss')
        continue
      }
      for (let j = 0; j < 3; j++) {
        await p.locator('.pick').nth(j).click()
        console.log(await p.textContent('.loadout span'))
        await shot('sq' + i + j)
      }
    }
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.message)
  process.exitCode = 1
})
