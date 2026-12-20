const fs = require('node:fs'), path = require('node:path'), z = require('node:zlib')
const { createHash } = require('node:crypto')
const { chromium } = require('playwright')
const es = require('esbuild')
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const pack = process.env.ORBIT_PACK || 'D:/CEM'
// Reviewed versus records, not filenames. Use both day and dusk variants.
const choices = [
  [199,0x829dc2],[201,0xffdaa4],[200,0xf0a76c],[202,0x243a5b],
  [166,0x4e6584],[147,0x98bada],[149,0xb7d9fa],[171,0x91b7dd],
  // 187/188 excluded after repeatable movement traps in the fortresses.
  [182,0x4c637f],[190,0xd5ad89],
  [146,0x9ac9ec],[184,0xdab588],[167,0xa3bbdb],[194,0xe9be88],
]
const code = es.buildSync({stdin:{resolveDir:process.cwd(),contents:`
import {openPack} from './pack.js'
import {readVersus} from './catalog.js'
import {loadStage,stageBounds} from './terrain.js'
window.probe=async choices=>{
  const p=await openPack(document.querySelector('input').files)
  const records=await readVersus(p,choices.map(([n])=>100000+n))
  const results=[]
  for(const [i,r] of records.entries()){
    const files=new Set()
    const read=async k=>{const data=await p.read(k);files.add(k);return data}
    try {
      const id=r.trn, raw=await read('trns'+String.fromCharCode(92)+id+'.trn')
      const floor=Math.round(new DataView(raw.buffer).getFloat32(30+4*(128*257+128),true))
      const config={...r,floor,sky:choices[i][1]}
      const world=await loadStage({read},{...config,id,terrain:true,bake:true,scale:.01,bounds:stageBounds(id),solid:[]})
      let meshes=0
      world.scene.traverse(o=>{if(o.name.endsWith('.mod'))meshes++;o.geometry?.dispose();for(const m of [o.material].flat()){m?.map?.dispose();m?.dispose()}})
      if (!meshes || world.bounds.some(v=>v<14) || !Number.isFinite(world.peak)) throw Error('Invalid terrain')
      results.push({config,files:[...files].sort(),meshes})
      console.log(id,r.name,meshes,files.size,world.peak)
    } catch(e){console.log('EXCLUDED',r.name,e.message)}
  }
  return results
}`},bundle:true,write:false}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 let data
 try {
   const page=await b.newPage()
   page.on('console',m=>console.log(m.text().slice(0,160)))
   await page.setContent('<input type="file" multiple>')
   await page.setInputFiles('input',['zdx','zpk'].map(e=>path.join(pack,'GPackData.'+e)))
   await page.addScriptTag({content:code})
   data=await page.evaluate(c=>window.probe(c),choices)
 }finally{await b.close()}
 if(!data.length)throw Error('No playable maps')
 const lib={}
 new Function('module',es.buildSync({entryPoints:['pack.js'],platform:'node',bundle:true,format:'cjs',write:false}).outputFiles[0].text)(lib)
 const source=await lib.exports.openPack(await Promise.all(['zdx','zpk'].map(async e=>{
   const name='GPackData.'+e
   return Object.assign(await fs.openAsBlob(path.join(pack,name)),{name})
 })))
 const manifest=path.join(dist,'hangar.bin')
 const h=JSON.parse(z.gunzipSync(fs.readFileSync(manifest)))
 const old=h.urls.slice()
 // Sprite sheets and weapon/skill icons are loaded directly by file key.
 // Only retire chunks proven to be exclusive to the previous stage list.
 const previousMaps=new Set()
 for(const k of Object.keys(h.deps)) if(k.startsWith('map_')){
   for(const i of h.deps[k]) previousMaps.add(i)
   delete h.deps[k]
 }
 const units=new Set(Object.values(h.deps).flat())
 const ids=new Map()
 for(const i of h.urls.keys())if(!previousMaps.has(i)||units.has(i))ids.set(i,ids.size)
 h.urls=[...ids.keys()].map(i=>h.urls[i])
 h.sizes=[...ids.keys()].map(i=>h.sizes[i])
 for(const [k,v] of Object.entries(h.files)){
   if(!ids.has(v[0])||k.endsWith('.trn'))delete h.files[k]
   else v[0]=ids.get(v[0])
 }
 for(const k in h.deps) h.deps[k]=h.deps[k].map(i=>ids.get(i))
 for(const {config,files} of data) {
   const chunks=[],deps=new Set()
   let size=0
   for(const key of files){
     if(!h.files[key]){
       const chunk=z.gzipSync(await source.read(key),{level:7})
       h.files[key]=[h.urls.length,size,chunk.length]
       size+=chunk.length
       chunks.push(chunk)
     }
     deps.add(h.files[key][0])
   }
   const resource=Buffer.concat(chunks)
   const url=createHash('sha256').update(resource).digest('hex').slice(0,18)+'.bin'
   fs.writeFileSync(path.join(dist,'parts',url),resource)
   h.urls.push(url);h.sizes.push(size)
   h.deps['map_'+config.trn]=[...deps]
   console.log(config.trn,size)
 }
 fs.writeFileSync('test-visual/pvp-delta.json',JSON.stringify({add:h.urls.filter(x=>!old.includes(x)),remove:old.filter(x=>!h.urls.includes(x))}))
 fs.writeFileSync('pvp-stages.json',JSON.stringify(data.map(x=>x.config),null,2)+'\n')
 fs.writeFileSync(manifest,z.gzipSync(JSON.stringify(h)))
 console.log('ready',data.length,h.urls.length,h.sizes.reduce((a,b)=>a+b,0))
})().catch(e=>{console.error(e);process.exitCode=1})
