const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const { spawn, execFileSync } = require('node:child_process'),
  fs = require('node:fs')
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const out = 'test-visual/'
  fs.mkdirSync(out, { recursive: true })
  const fps = 30
  const syncOnly = process.argv.includes('--audio')
  const ff =
    !syncOnly &&
    spawn(
      'ffmpeg',
      [
        '-loglevel',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-vcodec',
        'mjpeg',
        '-i',
        '-',
        '-pix_fmt',
        'yuv420p',
        '-c:v',
        'libx264',
        '-preset',
        'veryfast',
        '-crf',
        '16',
        out + 'silent.mp4',
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] },
    )
  const done = ff && new Promise((resolve) => ff.on('exit', resolve))
  try {
    const p = await browser.newPage({ viewport: { width: 1152, height: 648 } })
    await p.addInitScript(() => {
      const raf = requestAnimationFrame.bind(window)
      window.q = []
      window.requestAnimationFrame = (cb) => (window.freeze ? q.push(cb) : raf(cb))
      const orig = AudioBufferSourceNode.prototype.connect
      AudioBufferSourceNode.prototype.connect = function (node) {
        this.vol = node
        return orig.call(this, node)
      }
      window.sfx = []
      window.originalStart = AudioBufferSourceNode.prototype.start
      window.originalStop = AudioBufferSourceNode.prototype.stop
      AudioBufferSourceNode.prototype.start = function () {
        if (window.freeze) sfx.push([window.f, this.buffer, this.vol.gain.value, this])
      }
      AudioBufferSourceNode.prototype.stop = function () {
        this.end = window.f
      }
    })
    await start(p, 'D:/CEM')
    await p.click('#review')
    await p.evaluate(() => {
      window.freeze = true
      window.f = 0
    })
    await p.waitForTimeout(200)
    await p.evaluate(() => {
      window.clock = performance.now()
    })
    const click = (sel) => p.evaluate((sel) => document.querySelector(sel).click(), sel)
    async function step(n) {
      for (let i = 0; i < n; i++) {
        await p.evaluate(() => {
          for (let j = 0; j < 2; j++) q.splice(0).forEach((cb) => cb((window.clock += 1000 / 60)))
        })
        if (!ff) {
          await p.waitForTimeout(9)
          await p.evaluate(() => window.f++)
          continue
        }
        const buf = await p.screenshot({ type: 'jpeg', quality: 94 })
        if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r))
        await p.evaluate(() => window.f++)
      }
    }
    await click('#clips button:nth-child(3)')
    await step(32)
    await click('#clips button:nth-child(7)')
    await step(42)
    await click('#return')
    await click('#go')
    await p.keyboard.down('j')
    await step(34)
    await p.keyboard.up('j')
    await p.keyboard.press('3')
    await step(9)
    await p.keyboard.down('j')
    await step(32)
    await p.keyboard.press('2')
    for (let i = 0; i < 70; i++) {
      if ((await p.textContent('#ult span')) === '100%') break
      await step(3)
    }
    await p.keyboard.up('j')
    console.log('sp', await p.textContent('#ult span'))
    await p.keyboard.press('l')
    await step(254)
    if (ff) ff.stdin.end()
    console.log('frames', await p.evaluate(() => window.f), 'exit', await done)
    const sound = await p.evaluate(async () => {
      window.freeze = false
      AudioBufferSourceNode.prototype.start = window.originalStart
      AudioBufferSourceNode.prototype.stop = window.originalStop
      const ctx = new OfflineAudioContext(1, Math.ceil((f * 48000) / 30), 48000)
      for (const [index, buf, vol, src] of sfx) {
        const s = ctx.createBufferSource(),
          g = ctx.createGain()
        s.buffer = buf
        g.gain.value = vol
        s.connect(g).connect(ctx.destination)
        s.start(index / 30)
        if (src.end != null) s.stop(src.end / 30)
      }
      const rendered = await ctx.startRendering()
      const data = new Uint8Array(rendered.getChannelData(0).buffer)
      let str = ''
      for (let k = 0; k < data.length; k += 16384) str += String.fromCharCode(...data.subarray(k, k + 16384))
      return btoa(str)
    })
    fs.writeFileSync(out + 'audio.f32', Buffer.from(sound, 'base64'))
    execFileSync('ffmpeg', [
      '-loglevel',
      'error',
      '-y',
      '-i',
      out + 'silent.mp4',
      '-f',
      'f32le',
      '-ar',
      '48000',
      '-ac',
      '1',
      '-i',
      out + 'audio.f32',
      '-af',
      'volume=1.5,alimiter=limit=0.92',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-c:v',
      'copy',
      '-movflags',
      '+faststart',
      out + 'FSZY1.mp4',
    ])
  } finally {
    if (ff) ff.stdin.end()
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
