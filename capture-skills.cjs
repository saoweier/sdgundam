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
          'Skill-Combat.mp4',
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      )
    let first = -1,
      second = -1,
      special = -1,
      last = '',
      end = -1
    for (let n = 0; n < 600; n++) {
      const state = await tick(2)
      const status = state.passives + ' ' + (state.stage || '')
      if (status !== last || n % 60 === 0)
        console.log(n, status, Math.floor(+state.sp), await p.textContent('#life b'))
      last = status
      if (first < 0 && state.passives.includes('70222')) {
        first = n
        await p.keyboard.down('f')
        await p.keyboard.down('j')
      }
      if (second < 0 && state.passives.includes('70520')) second = n
      if (special < 0 && +state.sp >= 100) {
        await p.keyboard.up('j')
        if (second >= 0 && n > second + 24 && !+state.enemyProtection && !+state.stun) {
          special = n
          await p.keyboard.press('l')
        }
      }
      if (special >= 0 && n > special + 2 && !state.stage && end < 0) end = n
      if (!dry) video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 93 }))
      if ((end >= 0 && n > end + 16) || (special < 0 && n > 398)) break
    }
    if (!dry) {
      video.stdin.end()
      const [code] = await require('node:events').once(video, 'close')
      assert.equal(code, 0)
    }
    console.log({ first, second, special, end })
    assert.ok(first > 0 && second > first && special > second && end > special + 100)
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
