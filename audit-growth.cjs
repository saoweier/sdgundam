// Read-only inspection of local client tables. No assets are written to disk.
const fs = require('node:fs')
const path = require('node:path')
const mod = {}
new Function('module', require('esbuild').buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: fs.readFileSync(path.join(__dirname, 'catalog.js'), 'utf8') +
      "\nexport {records,padding,id,text}; export {openPack} from './pack.js'; export {checked} from './compatible.js'; export {starters} from './roster.js'",
  },
  bundle: true, write: false, platform: 'node', format: 'cjs',
}).outputFiles[0].text)(mod)
const { openPack, records, padding, id, text, readCatalog, checked, starters } = mod.exports
;(async () => {
  const files = await Promise.all(['GPackData.zdx','GPackData.zpk'].map(async name => {
    const file = await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name))
    file.name = name
    return file
  }))
  const pack = await openPack(files)
  const mask = padding(await pack.read('gdrs\\0237.gdt'))
  const labels = await pack.read('gdrs\\0076.gdt')
  records(labels, id(labels,2), mask, r => {
    const key = id(r,0)
    if (key === 126711 || (key >= 126827 && key <= 126832)) console.log('0076',key,text(r,5,200))
  })
  const cards = await readCatalog(pack)
  const units = Array.from(new Set([...starters.flat(), ...checked]), code => cards.get(code))
  console.log('0237 + 0253', units.filter(c => c?.passives.length === 2).length, '/', units.length, 'units with both passives')
  console.log('Level gates, reward amounts and prices cannot be inferred from the labels.')
})().catch(e => { console.error(e); process.exitCode = 1 })
