// Package only the two props, their clips and textures for on-demand web playback.
const fs = require('node:fs')
const path = require('node:path')
const { gzipSync } = require('node:zlib')
const { PNG } = require('pngjs')
const mod = {}
new Function('module', require('esbuild').buildSync({
  entryPoints: ['pack.js'], bundle: true, format: 'cjs', platform: 'node', write: false,
}).outputFiles[0].text)(mod)

async function run() {
  const files = await Promise.all(['GPackData.zdx', 'GPackData.zpk'].map(async name =>
    Object.assign(await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name)), { name })))
  const pack = await mod.exports.openPack(files)
  const filesOut = new Map()
  for (const key of ['mdrs\\0770.mod', 'mdrs\\0755.mod']) {
    const bytes = await pack.read(key)
    filesOut.set(key, bytes)
    const { materials, refs, geometry } = mod.exports.model(bytes, true)
    for (const name of [...materials.map(m => m.path), ...refs.values()]) {
      if (name && !filesOut.has(name)) filesOut.set(name, await pack.read(name))
    }
    geometry.dispose()
  }
  const raw = Buffer.from(await pack.read('txrs\\1190.txr'))
  const src = PNG.sync.read(raw.subarray(0, raw.indexOf(Buffer.from('0000000049454e44ae426082', 'hex')) + 12))
  const frame = new PNG({ width: 424, height: 344 })
  PNG.bitblt(src, frame, 341, 9, 424, 344, 0, 0)
  for (let i = 0; i < frame.data.length; i += 4)
    if (frame.data[i] > 220 && frame.data[i+1] < 40 && frame.data[i+2] > 220) frame.data[i+3] = 0
  const webp = require('node:child_process').execFileSync('ffmpeg',
    ['-v','error','-i','pipe:0','-c:v','libwebp','-quality','94','-f','webp','pipe:1'],
    { input: PNG.sync.write(frame), windowsHide: true })
  fs.writeFileSync('capsule-frame.json', JSON.stringify('data:image/webp;base64,' + webp.toString('base64')) + '\n')
  const index = Array.from(filesOut, ([name, bytes]) => [name, bytes.length])
  const rawPack = Buffer.concat([Buffer.from(JSON.stringify(index) + '\n'), ...filesOut.values()])
  const dir = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
  fs.writeFileSync(path.join(dir, 'capsule-v1.bin'), gzipSync(rawPack))
  console.log(index.length, 'capsule files')
}
run().catch(e => { console.error(e); process.exitCode = 1 })
