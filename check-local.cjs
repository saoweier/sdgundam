const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const dir = process.argv[2],
  code = process.argv[3]
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await browser.newPage({ viewport: { width: 1120, height: 670 } })
    p.setDefaultTimeout(12000)
    p.on('pageerror', (e) => console.error(e.message, e.stack?.slice(0, 400)))
    p.on('console', (e) => {
      if (e.type() === 'error') console.error(e.text().slice(0, 1100))
    })
    await p.goto(pathToFileURL(process.cwd() + '/index.html').href)
    await p.click('#import')
    await p.setInputFiles(
      '#pack',
      ['GPackData.zdx', 'GPackData.zpk'].map((f) => path.resolve(dir, f)),
    )
    await p.waitForFunction(() => !document.querySelector('#pack').disabled)
    console.log(await p.textContent('#feedback'))
    await p.fill('#filter', code)
    console.log(await p.inputValue('#codes'), await p.textContent('#feedback'))
    await p.click(process.argv[4] ? '#team' : '#install')
    await p.waitForFunction(() => !document.querySelector('#install').disabled)
    console.log(await p.textContent('#feedback'), await p.textContent('h1'))
    if (await p.isVisible('#library')) throw Error('Import failed')
    async function shot(n) {
      await p.waitForTimeout(300)
      await p.screenshot({ path: 'test-visual/local-' + n + '.png' })
    }
    if (process.argv[4]) {
      for (let i of [1, 2, 0]) {
        await p.locator('.pick').nth(i).click()
        await shot('slot' + i)
      }
    }
    await shot('dock')
    await p.click('#review')
    console.log('clips', await p.locator('#raw option').count())
    const pose = async (k, f, n) => {
      await p.selectOption('#raw', k)
      await p.locator('.scrub input').evaluate((el, x) => {
        el.value = x
        el.dispatchEvent(new Event('input'))
      }, f)
      await shot(n)
    }
    await pose('atk03_dash_forward', 425, 'open')
    await pose('atk02_stay', 300, 'shot')
    await pose('boost_forward_02', 500, 'boost')
    await p.click('#return')
    await p.setViewportSize({ width: 844, height: 390 })
    await shot('mobile')
    await p.click('#go')
    await p.keyboard.down('j')
    await p.keyboard.down('a')
    await shot('fight')
    await p.keyboard.press('Shift')
    await shot('dash')
    await p.keyboard.up('a')
    await p.keyboard.up('j')
    await p.keyboard.press('Space')
    await shot('jump')
    await p.keyboard.press('Escape')
    await p.locator('#panel button').last().click()
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('portrait')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e.message)
  process.exitCode = 1
})
