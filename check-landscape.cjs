const { chromium } = require('playwright'),
  { pathToFileURL } = require('node:url'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const vertical = { width: 390, height: 844 },
      horizontal = { width: 844, height: 390 }
    const p = await b.newPage({ isMobile: true, hasTouch: true, viewport: vertical })
    const errors = []
    p.on('pageerror', (err) => errors.push(err.message))
    await p.addInitScript(() => {
      window.tried = []
      Object.defineProperty(document, 'fullscreenElement', { get: () => window.fullRoot || null })
      document.exitFullscreen = async () => {
        window.tried.push('exit')
        window.fullRoot = null
      }
      Object.defineProperty(screen.orientation, 'unlock', { value: () => window.tried.push('unlock') })
      Object.defineProperty(document, 'fullscreenEnabled', { value: true })
      Element.prototype.requestFullscreen = async () => {
        window.tried.push('screen')
        if (window.supported) {
          window.fullRoot = document.documentElement
          return
        }
        throw Error('disabled')
      }
      Object.defineProperty(screen.orientation, 'lock', {
        value: async (value) => {
          window.tried.push(value)
          if (window.supported) return
          throw Error('disabled')
        },
      })
    })
    await p.goto(pathToFileURL(process.cwd() + '/index.html').href)
    const guard = p.locator('#turnPhone')
    await p.tap('#go')
    await guard.waitFor()
    assert.deepEqual(await p.evaluate(() => window.tried), ['screen', 'landscape'])
    await p.screenshot({ path: 'test-visual/local-turn.png' })
    const clock = () => p.textContent('#clock')
    const first = await clock()
    await p.waitForTimeout(1200)
    assert.equal(await clock(), first)
    await p.setViewportSize(horizontal)
    await guard.waitFor({ state: 'hidden' })
    await p.waitForFunction(() => !!document.querySelector('#field').dataset.distance)
    await p.waitForFunction(() => document.querySelector('#clock').textContent !== '1:30')
    await p.setViewportSize(vertical)
    await guard.waitFor()
    const paused = await clock()
    await p.waitForTimeout(1150)
    assert.equal(await clock(), paused)
    await p.tap('#keepPortrait')
    await guard.waitFor({ state: 'hidden' })
    await p.tap('#pause')
    await p.tap('#panel button:last-child')
    await p.tap('#go')
    await guard.waitFor()
    await p.tap('#turnBack')
    await p.locator('#go').waitFor()
    await p.evaluate(() => {
      window.tried = []
      window.supported = true
    })
    await p.tap('#go')
    await guard.waitFor()
    await p.setViewportSize(horizontal)
    await guard.waitFor({ state: 'hidden' })
    await p.tap('#pause')
    await p.tap('#panel button:last-child')
    assert.deepEqual(await p.evaluate(() => window.tried), ['screen', 'landscape', 'unlock', 'exit'])
    assert.deepEqual(errors, [])
    console.log('Landscape fallback, frozen timer, resume and exit passed')
  } finally {
    await b.close()
  }
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
