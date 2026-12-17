// Upgrade an existing compact hangar without repacking the model and map chunks.
const fs = require('node:fs')
const path = require('node:path')
const { gzipSync, gunzipSync } = require('node:zlib')
const es = require('esbuild')
const bundle = es.buildSync({
  stdin: {
    resolveDir: process.cwd(),
    contents: "export {openPack} from './pack.js'; export {readCatalog} from './catalog.js'",
  },
  bundle: true, platform: 'node', format: 'cjs', write: false,
})
const api = {}
new Function('module', bundle.outputFiles[0].text)(api)
async function run() {
  const file = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist', 'hangar.bin')
  const data = JSON.parse(gunzipSync(fs.readFileSync(file)))
  const files = await Promise.all(['GPackData.zdx', 'GPackData.zpk'].map(async name =>
    Object.assign(await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name)), {name})))
  const catalog = await api.exports.readCatalog(await api.exports.openPack(files))
  for (const row of data.rows) {
    const local = catalog.byId.get(row.id)
    if (local?.code !== row.code) throw Error('Unknown model ' + row.id)
    for (const key of ['walk','mobility','boostStat','recovery','burn','capacity','lockRange'])
      row[key] = local[key]
    delete row.thrustStat
    for (const [i, g] of row.gear.entries()) {
      if (!g) continue
      if (g.id !== local.gear[i]?.id) throw Error('Weapon mismatch ' + g.id)
      g.range = local.gear[i].range
    }
  }
  for (const key of ['walk','mobility','boostStat','recovery','burn','capacity','lockRange']) {
    const values = data.rows.map(r => r[key]).sort((a,b) => a-b)
    console.log(key, values[0], values[values.length >> 1], values.at(-1))
  }
  console.log(data.rows.length, 'forms verified')
  fs.writeFileSync(file, gzipSync(JSON.stringify(data), {level: 9}))
}
run().catch(err => {console.error(err); process.exitCode = 1})
