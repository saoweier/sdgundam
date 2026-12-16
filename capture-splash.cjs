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
    await p.click('#go')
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
    const dry = process.argv.includes('--dry')
    const { spawn } = require('node:child_process')
    const video =
      !dry &&
      spawn(
        'ffmpeg',
        [
          '-hide_banner',
          '-loglevel',
          'error',
          '-y',
          '-f',
          'image2pipe',
          '-framerate',
          '30',
          '-i',
          '-',
          '-c:v',
          'libx264',
          '-pix_fmt',
          'yuv420p',
          '-crf',
          '18',
          '-movflags',
          '+faststart',
          'Splash-Ammo.mp4',
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      )
    for (const sel of ['#pause', '#panel button:last-child', '#go'])
      await p.locator(sel).evaluate((el) => el.click())
    await tick(2)
    await p.waitForFunction(() => !document.querySelector('#transform').disabled, null, {
      polling: 60,
      timeout: 10000,
    })
    await p.keyboard.press('3')
    await p.mouse.move(526, 269)
    await p.mouse.down({ button: 'right' })
    await p.mouse.move(476, 292)
    await p.mouse.up({ button: 'right' })
    await tick(2)
    await p.keyboard.down('j')
    let splash = false,
      empty = false,
      refilled = false,
      last = ''
    for (let n = 0; n < 170; n++) {
      const state = await tick(2)
      const change = state.ammo + ' ' + (state.blastPoint || '')
      if (last !== change) console.log(n, change, state.blastDamage)
      last = change
      if (state.blastContact === 'ground' && +state.blastDamage > 0) splash = true
      if (!empty && state.ammo === '0,10,0') {
        empty = true
        await p.keyboard.up('j')
      }
      if (empty && state.ammo === '0,10,1') refilled = true
      if (n === 141) await p.keyboard.press('2')
      if (n === 142) {
        await p.keyboard.down('f')
        await p.keyboard.down('j')
      }
      if (!dry) video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 94 }))
    }
    if (!dry) {
      video.stdin.end()
      const [code] = await require('node:events').once(video, 'close')
      assert.equal(code, 0)
    }
    assert.ok(splash && empty && refilled)
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
