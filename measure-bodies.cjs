const fs = require('node:fs')
const T = require('three')
const mod = {}
new Function('module', require('esbuild').buildSync({
  stdin: {
    contents: "export {openPack, model, animation} from './pack.js'; export {readCatalog} from './catalog.js'; export {compatible} from './roster.js'",
    resolveDir: process.cwd(),
  },
  platform: 'node', bundle: true, write: false, format: 'cjs',
}).outputFiles[0].text)(mod)
const { openPack, model, animation, readCatalog, compatible } = mod.exports
const round = x => +x.toFixed(2)
async function measure(pack, card) {
  const { geometry, refs, nodes } = model(await pack.read('mdrs\\' + card.code + '.mod'))
  const { tracks } = animation(await pack.read(refs.get('wait_01')), nodes)
  const bones = nodes.map(n => n.rest)
  for (const { id, channels } of tracks) {
    const b = bones[id]
    if (channels[0]) b.scale.fromArray(channels[0].data)
    if (channels[1]) b.quaternion.fromArray(channels[1].data).normalize()
    if (channels[2]) b.position.fromArray(channels[2].data)
  }
  for (const [i, { parent, name }] of nodes.entries()) {
    const b = bones[i]
    if (/^(r03_bs[12]|l03_bs|bsr|bsl|bs|bs01)$/.test(name) ||
      (parent === 0 && /^funnel\d+$/.test(name) && b.position.lengthSq() < 0.01)) b.scale.setScalar(1e-6)
    b.updateMatrix()
    if (parent >= 0) b.matrix.premultiply(bones[parent].matrix)
  }
  const { position, skinIndex } = geometry.attributes
  const p = new T.Vector3(), xs = [], ys = [], core = [], heads = []
  for (let i = 0; i < position.count; i++) {
    const k = skinIndex.getX(i)
    p.fromBufferAttribute(position, i).applyMatrix4(bones[k].matrix)
    xs.push(Math.abs(p.x))
    ys.push(p.y)
    const name = nodes[k].name.toLowerCase()
    if (/^(01_?)?head\d*$/.test(name)) heads.push(p.y)
    if (/^(01_?head|02$|03$|[rl]_?([01]\d|s[ho]+ulder|shoulder|soulder))/.test(name) && p.y > 0)
      core.push(Math.abs(p.x))
  }
  geometry.dispose()
  const quantile = (a, q) => a.sort((x, y) => x - y)[Math.floor(a.length * q)] || 0
  const head = quantile(heads, 0.998)
  const width = quantile(core, 0.94)
  return [card.bodySize, quantile(ys, 0.999999), quantile(ys, 0.97), quantile(xs, 0.80), head, width].map(round)
}
;(async () => {
  const files = await Promise.all(['GPackData.zdx','GPackData.zpk'].map(async name =>
    Object.assign(await fs.openAsBlob((process.env.ORBIT_PACK || 'D:/CEM') + '/' + name), { name })))
  const pack = await openPack(files)
  pack.catalog = await readCatalog(pack)
  const ids = compatible(pack)
  const result = {}
  for (const id of new Set([...ids, ...ids.map(id => pack.catalog.get(id)?.other).filter(Boolean)])) {
    result[id] = await measure(pack, pack.catalog.get(id))
  }
  // Persist only measurements. The web client can compare units before downloading any MOD.
  const rows = Object.keys(result).sort().map(id => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(result[id]))
  console.log(ids.length, rows.length)
  fs.writeFileSync('unit-bodies.json', '{\n' + rows.join(',\n') + '\n}\n')
})().catch(e => {console.error(e);process.exitCode = 1})
