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
          'Weapon-HUD.mp4',
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      )
    const keys = new Set()
    await p.waitForFunction(() => !document.querySelector('#transform').disabled, null, {
      polling: 60,
      timeout: 10000,
    })
    for (let n = 0; n < 198; n++) {
      if (n === 9) await p.keyboard.press('1')
      if (n === 37) await p.keyboard.press('q')
      if (n === 40) await p.keyboard.down('f')
      if (n === 46 || n === 71 || n === 136 || n === 174) await p.keyboard.press('j')
      if (n === 63) await p.keyboard.press('3')
      if (n === 91) await p.keyboard.press('r')
      if (n === 114) {
        await p.keyboard.down('d')
        await p.keyboard.down('Shift')
      }
      if (n === 127) {
        await p.keyboard.up('d')
        await p.keyboard.up('Shift')
      }
      if (n === 151) await p.keyboard.press('r')
      const state = await tick(2)
      if (n % 10 === 0) console.log(n, state.form, state.weapon, state.ammo)
      keys.add(state.form + '-' + state.weapon)
      if (!dry) video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 94 }))
    }
    if (!dry) {
      video.stdin.end()
      const [code] = await require('node:events').once(video, 'close')
      assert.equal(code, 0)
    }
    for (const x of ['fszy1-1', 'fszy1-2', 'fszy1-3', 'fszy2-1']) assert.ok(keys.has(x))
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
