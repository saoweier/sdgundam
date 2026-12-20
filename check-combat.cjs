const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    require('node:fs').mkdirSync('test-visual', { recursive: true })
    const record = process.argv.includes('--record')
    const video =
      record &&
      require('node:child_process').spawn(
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
          'Combat-Showcase.mp4',
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      )
    const done = video && require('node:events').once(video, 'exit')
    const inspect = async (code) => {
      console.log(code)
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
      if (code !== 'fszy1') {
        await p.click('#import')
        await p.fill('#filter', code)
        await p.selectOption('#codes', code)
        await p.click('#install')
        await p.locator('#library').waitFor({ state: 'hidden', timeout: 8000 })
      }
      await p.click('#go')
      await p.click('#stageGo')
      await p.evaluate(() => {
        window.frozen = true
        window.testTime = performance.now()
      })
      await p.waitForFunction(() => window.next.length > 0, null, { polling: 30, timeout: 10000 })
      await p.evaluate(() => {
        window.testTime = performance.now()
      })
      const step = async (n) =>
        p.evaluate((n) => {
          for (let i = 0; i < n; i++)
            window.next.splice(0).forEach((cb) => cb((window.testTime += 1000 / 60)))
          return { ...document.querySelector('#field').dataset }
        }, n)
      const tick = async (n) => {
        if (!record) return step(n)
        let state
        for (let i = 0; i < n; i++) {
          state = await step(1)
          video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 93 }))
        }
        return state
      }
      const until = async (pred, count = 130) => {
        let state
        for (let i = 0; i < count; i++) {
          state = await tick(3)
          if (pred(state)) return state
        }
        throw Error(JSON.stringify(state))
      }
      const key = (k) => p.keyboard.press(k)
      await p.keyboard.down('f')
      if (['mina1', 'kexi1'].includes(code)) {
        await key('1')
        await p.keyboard.down('w')
        await p.keyboard.down('Shift')
        await until((s) => +s.distance < (code === 'kexi1' ? 3.85 : 3.0))
        await p.keyboard.up('Shift')
        await key('j')
        const one = await until((s) => s.meleeSlot === '1', 42)
        await p.keyboard.up('w')
        console.log('1', one.meleeDamage, one.stagger)
        assert.equal(+one.stagger, 200)
        await key('3')
        await key('j')
        let three = await until((s) => s.meleeSlot === '3', 20)
        console.log('3', three.meleeDamage, three.stagger, three.enemyDown)
        if (code === 'mina1') {
          assert.equal(+three.stagger, 240)
          three = await until((s) => s.meleePart === '7', 18)
          console.log('7 hits', three.stagger)
          assert.equal(+three.stagger, 480)
          assert.equal(+three.enemyDown, 0)
        } else assert.ok(+three.enemyDown > 0)
        await shot('combo-' + code)
        await tick(15)
        if (code === 'mina1') {
          assert.ok(await p.locator('#target.hasStagger').count())
          assert.equal(+(await step(66)).stagger, 0)
          assert.equal(await p.locator('#target.hasStagger').count(), 0)
        }
      } else {
        await key('2')
        await tick(6)
        await key('j')
        let launch = await until((s) => !!s.family, 12)
        console.log(launch.family, launch.diameter, launch.pellets)
        assert.equal(launch.family, { fszy1: 'beam', moon1: 'scatter', del1: 'cannon' }[code])
        if (code === 'del1') assert.ok(+launch.diameter >= 0.98)
        if (code === 'fszy1') assert.ok(+launch.diameter < 0.98)
        if (code === 'moon1') assert.equal(+launch.pellets, 7)
        await tick(2)
        await shot(launch.family)
        const after = await until((s) => +s.contacts > 0, 22)
        console.log('contacts', after.contacts)
        await tick(26)
        if (code !== 'moon1') {
          await key('3')
          await key('j')
          const sub = await until((s) => s.family !== launch.family, 16)
          console.log(sub.family, sub.pellets)
          assert.equal(sub.family, code === 'del1' ? 'pods' : 'solid')
          if (code === 'del1') assert.equal(+sub.pellets, 1)
          await tick(code === 'del1' ? 14 : 6)
          await shot(sub.family)
          await tick(40)
        }
      }
      assert.deepEqual(errors, [])
      await p.close()
    }
    try {
      for (const code of ['fszy1', 'del1', 'moon1', 'mina1', 'kexi1']) await inspect(code)
    } finally {
      if (video) {
        video.stdin.end()
        assert.equal((await done)[0], 0)
      }
    }
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
