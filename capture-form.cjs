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
      for (const sel of ['#pause', '#panel button:last-child', '#go'])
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

    const { spawn } = require('node:child_process')
    const video = spawn(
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
        'Flight-Transform.mp4',
      ],
      { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
    )
    await p.waitForFunction(() => !document.querySelector('#transform').disabled, null, { polling: 60 })
    for (let n = 0; n < 165; n++) {
      if (n === 10) await p.keyboard.down('Space')
      if (n === 22) await p.keyboard.press('r')
      if (n === 37) await p.keyboard.up('Space')
      if (n === 39) await p.keyboard.down('Shift')
      if (n === 44) await p.keyboard.down('f')
      if (n === 55) await p.keyboard.up('Shift')
      if (n === 60) await p.keyboard.press('j')
      if (n === 95) await p.keyboard.press('r')
      if (n === 130) await p.keyboard.down('j')
      const state = await tick(2)
      if (n % 20 === 0) console.log(n, state.form, state.motion)
      video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 }))
    }
    video.stdin.end()
    const [code] = await require('node:events').once(video, 'close')
    assert.equal(code, 0)
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
