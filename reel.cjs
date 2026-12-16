const { chromium } = require('playwright')
const { spawn } = require('node:child_process')
const { once } = require('node:events')
const code = require('esbuild').buildSync({
  entryPoints: ['reel.js'],
  bundle: true,
  minify: true,
  write: false,
}).outputFiles[0].text
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await browser.newPage()
    await p.addScriptTag({ content: code })
    const fps = 30,
      count = Math.round(fps * (await p.evaluate(() => window.duration)))
    const out = spawn(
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
        '-an',
        '-c:v',
        'libx264',
        '-threads',
        '3',
        '-crf',
        '16',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        'previews/motion.mp4',
      ],
      { stdio: ['pipe', 'inherit', 'inherit'], windowsHide: true },
    )
    const done = once(out, 'close')
    for (let i = 0; i < count; i++) {
      let frame = Buffer.from(await p.evaluate((t) => window.sample(t), i / fps), 'base64')
      if (!out.stdin.write(frame)) await once(out.stdin, 'drain')
      if (i % 150 === 0) console.log('Frames', i, count)
    }
    out.stdin.end()
    if ((await done)[0] !== 0) throw Error('FFmpeg failed')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
