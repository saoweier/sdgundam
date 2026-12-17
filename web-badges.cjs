// Run after web-shrink and before publishing. Only web-roster frames go online.
// --export instead writes individual lossless PNGs and a local ID/name lookup.
const fs = require('node:fs')
const path = require('node:path')
const { gzipSync, gunzipSync } = require('node:zlib')
const { createHash } = require('node:crypto')
const { PNG } = require('pngjs')
const es = require('esbuild')
const mod = {}
new Function('module', es.buildSync({
  stdin: {
    contents: "export { openPack } from './pack.js'; export { readSkills } from './catalog.js'; export { skillRect, skillFrames } from './skill-images.js'",
    resolveDir: process.cwd(),
  },
  bundle: true, platform: 'node', format: 'cjs', write: false,
}).outputFiles[0].text)(mod)
const { openPack, readSkills, skillRect, skillFrames } = mod.exports
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 18)
async function run() {
  const pack = await openPack(await Promise.all(['GPackData.zdx', 'GPackData.zpk'].map(async name => {
    const file = await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name))
    file.name = name
    return file
  })))
  const frames = await skillFrames(pack)
  const skills = await readSkills(pack)
  const index = path.join(dist, 'hangar.bin')
  const textures = new Map(), pngs = new Map()
  async function extract(id) {
    if (pngs.has(id)) return pngs.get(id)
    const frame = frames[id]
    if (!frame) throw Error('无效技能图标 ' + id)
    if (!textures.has(frame.texture)) {
      // TXR 10419 has unused data following the first complete PNG.
      const bytes = Buffer.from(await pack.read(frame.texture))
      const end = bytes.indexOf(Buffer.from('0000000049454e44ae426082', 'hex'))
      if (end < 0) throw Error('无效技能贴图 ' + frame.texture)
      textures.set(frame.texture, PNG.sync.read(bytes.subarray(0, end + 12)))
    }
    const source = textures.get(frame.texture)
    const tile = new PNG({ width: 48, height: 48 })
    PNG.bitblt(source, tile, ...skillRect(frame, source), 0, 0)
    const png = PNG.sync.write(tile)
    if (!PNG.sync.read(png).data.equals(tile.data)) throw Error('图标校验失败 ' + id)
    pngs.set(id, png)
    return png
  }
  if (process.argv.includes('--export')) {
    const folder = path.resolve('test-visual/skill-icons')
    fs.mkdirSync(folder, { recursive: true })
    const lines = ['技能ID,技能名,图标帧,文件,源贴图,横坐标,纵坐标']
    for (const s of [...skills.values()].sort((a,b) => a.id - b.id)) {
      const name = s.badge + '.png'
      const png = await extract(s.badge)
      fs.writeFileSync(path.join(folder, name), png)
      const f = frames[s.badge]
      const [x,y] = skillRect(f, textures.get(f.texture))
      lines.push([s.id, '"' + s.name.replaceAll('"', '""') + '"', s.badge, name, f.texture, x, y].join(','))
    }
    fs.writeFileSync(path.join(folder, 'skills.csv'), '\ufeff' + lines.join('\r\n'))
    console.log('local', skills.size, 'skills', pngs.size, 'badges')
    return
  }
  const data = JSON.parse(gunzipSync(fs.readFileSync(index)))
  const badges = new Set()
  for (const card of data.rows) {
    for (const s of card.passives) {
      if (!Number.isInteger(s.badge) || skills.get(s.id)?.badge !== s.badge) throw Error('技能表不匹配 ' + s.id)
      badges.add(s.badge)
    }
  }
  // Group small frames for the existing on-demand reader. Content hashes keep reruns idempotent.
  const ids = [...badges].sort((a,b) => a - b)
  let total = 0
  for (let start = 0; start < ids.length; start += 12) {
    const group = ids.slice(start, start + 12)
    const parts = []
    for (const id of group) parts.push(gzipSync(await extract(id)))
    const bytes = Buffer.concat(parts)
    const url = sha(bytes) + '.bin'
    let idx = data.urls.indexOf(url)
    if (idx < 0) {
      idx = data.urls.push(url) - 1
      data.sizes.push(bytes.length)
    }
    fs.writeFileSync(path.join(dist, 'parts', url), bytes)
    let at = 0
    group.forEach((id,i) => {
      data.files['skills/' + id + '.png'] = [idx, at, parts[i].length]
      at += parts[i].length
    })
    total += at
  }
  fs.writeFileSync(index, gzipSync(JSON.stringify(data)))
  console.log('web', ids.length, 'badges', total, 'bytes', textures.size, 'textures')
}
run().catch(e => { console.error(e); process.exitCode = 1 })
