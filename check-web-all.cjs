const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright'),es=require('esbuild')
const root=path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const script=es.buildSync({stdin:{resolveDir:process.cwd(),contents:`
import {openOnline} from './web-parts.js'
import {loadUnit} from './pack.js'
import {imported} from './imported.js'
import {stages,extraStages,loadStage} from './terrain.js'
import {lit} from './world.js'
import * as T from 'three'
window.prepare=async()=>{
 const pack=await openOnline()
 const scene=lit(), camera=new T.PerspectiveCamera(27,1,.1,100)
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setSize(128,128)
 camera.position.set(0,3,6.1);camera.lookAt(0,2.6,0)
 const base=new Set(pack.names.map(n=>pack.catalog.get(n).id))
 const ids=[...pack.catalog.byId.keys()]
 window.unit=async id=>{
  const card=pack.catalog.byId.get(id)
  await pack.preload(card.code)
  const a=await loadUnit(pack,card.code,()=>{},card)
  let model
  try{
    model=imported(a)
    scene.add(model.root)
    model.root.rotation.y=-.47
    renderer.render(scene,camera)
    return {code:card.code,clips:a.clips.size,photo:base.has(id)?renderer.domElement.toDataURL('image/webp',.82):null}
  }finally{if(model)model.dispose();else a.dispose()}
 }
 window.maps=async()=>{
  const result=[]
  for(const m of [...stages,...extraStages]){
   await pack.preload('map_'+m.id)
   const world=await loadStage(pack,m)
   renderer.render(world.scene,camera)
   result.push([m.id,world.props])
   world.scene.traverse(o=>{o.geometry?.dispose();for(const mat of [].concat(o.material||[])){mat.map?.dispose();mat.dispose()}})
  }
  return result
 }
 return ids
}
`},bundle:true,format:'iife',write:false}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 const shard=+process.argv[2]||0,workers=+process.argv[3]||1
 const p=await b.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,140))})
 try{
  await p.route('**/*',r=>{
    const name=new URL(r.request().url()).pathname.slice(1)
    if(!name)return r.fulfill({contentType:'text/html',body:'<body></body>'})
    if(!/^(hangar|parts\/[a-z0-9]+)\.bin$/.test(name))return r.abort()
    return r.fulfill({path:path.join(root,name)})
  })
  await p.goto('https://orbit.test/')
  await p.addScriptTag({content:script})
  const ids=await p.evaluate(()=>prepare())
  const dest=path.join(root,'portraits')
  fs.mkdirSync(dest,{recursive:true})
  const rows=[]
  for(const id of ids.filter((n,i)=>i%workers===shard)){
    try{
      const cur=await p.evaluate(id=>unit(id),id)
      const {photo,...row}=cur
      if(photo && !process.env.ORBIT_VERIFY_ONLY)fs.writeFileSync(path.join(dest,row.code+'.webp'),Buffer.from(photo.split(',')[1],'base64'))
      rows.push([id,row.code,row.clips,!!photo])
    }catch(e){console.error(id,e.message.slice(0,120));errors.push(id)}
    if(rows.length%40===0)console.log(rows.length)
  }
  if(!shard)console.log(await p.evaluate(()=>maps()))
  fs.writeFileSync('test-visual/all-web-'+shard+'.json',JSON.stringify(rows))
  console.log(rows.length,errors.length,errors.slice(0,5))
  if(errors.length)process.exitCode=1
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,400));process.exitCode=1})
