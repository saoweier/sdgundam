const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
const z = require('node:zlib')
const es = require('esbuild')
const dist = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
const source = process.env.ORBIT_PACK || 'D:/CEM'
const lib = {}
new Function('module', es.buildSync({
  stdin: { resolveDir: process.cwd(), contents: [
    "export {openPack} from './pack.js'",
    "export {readCatalog,readVersus,startingCard,awakening} from './catalog.js'",
  ].join('\n') },
  bundle: true, write: false, format:'cjs', platform:'node',
}).outputFiles[0].text)(lib)

;(async () => {
  const {openPack,readCatalog,readVersus,startingCard,awakening} = lib.exports
  const client = await openPack(await Promise.all(['GPackData.zdx','GPackData.zpk'].map(async name =>
    Object.assign(await fs.openAsBlob(path.join(source,name)),{name}))))
  const refs = new Map()
  const catalog = await readCatalog(client,(key,slots)=>refs.set(key,slots))
  const h = JSON.parse(z.gunzipSync(fs.readFileSync(path.join(dist,'hangar.bin'))))
  let skills=0, weapons=0, empty=0
  for (const row of h.rows) {
    const raw = refs.get(row.id)
    assert.deepEqual(row.passives.map(s=>s.id),raw.slice(0,2).filter(Boolean),row.code+' skills')
    assert.deepEqual(row.gear.map(g=>g?.id || 0),raw.slice(2),row.code+' weapons')
    for(const skill of row.passives)assert.ok(h.files['skills/'+skill.badge+'.png'],'missing badge '+skill.badge)
    skills += row.passives.length
    weapons += row.gear.filter(Boolean).length
    empty += row.gear.filter(g=>!g).length
    assert.ok(h.deps[row.code]?.length,row.code)
  }
  for(const code of ['4009','4057','5886','cangbai2']){
    const card=startingCard(catalog,code)
    assert.ok(awakening(card) && h.deps[card.other],code)
  }
  const pool=require('./pvp-stages.json')
  const verified=await readVersus(client,pool.map(m=>m.record))
  const keys=pool.map(m=>'map_'+m.trn).sort()
  assert.deepEqual(verified,pool.map(({floor,sky,...rest})=>rest))
  assert.deepEqual(Object.keys(h.deps).filter(k=>k.startsWith('map_')).sort(),keys)
  assert.equal(Object.keys(h.files).filter(k=>k.endsWith('.trn')).length,pool.length)
  for (const [id,name] of h.urls.entries())
    assert.equal(fs.statSync(path.join(dist,'parts',name)).size,h.sizes[id],name)
  console.log({ roster:h.names.length,forms:h.rows.length,skills,weapons,empty,maps:keys.length })
})().catch(e=>{console.error(e);process.exitCode=1})
