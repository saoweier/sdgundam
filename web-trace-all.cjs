const es=require('esbuild'), fs=require('fs'),{chromium}=require('playwright'), z=require('zlib'),path=require('path')
const target=path.resolve('test-visual/site-cache')
const browserCode=es.buildSync({stdin:{resolveDir:process.cwd(),contents:String.raw`
import {openPack,loadUnit} from './pack.js'
import {readCatalog} from './catalog.js'
import {loadStage,stages,extraStages} from './terrain.js'
import {compatible} from './roster.js'
window.analyze=async()=>{
 const p=await openPack(document.querySelector("input").files)
 const c=p.catalog=await readCatalog(p)
 const read=p.read, names=compatible(p),cards=new Map(),groups={}
 let group
 p.read=async key=>{
   const raw=await read(key)
   if(!key.endsWith('.gdt')){
     
     if(!groups[group].includes(key))groups[group].push(key)
   }
   return raw
 }
 const add=async (card,key,alt=false)=>{
   if(!card||cards.has(card.id))return
   group=key
   groups[group]??=[]
   if(cards.size%25===0)console.log(key,cards.size); const unit=await loadUnit(p,card.code,()=>{},alt?card:undefined)
   unit.dispose()
   cards.set(card.id,card)
 }
 for(const key of names)await add(c.get(key),key)
 for(const key of names){
   const card=c.get(key)
   if(card.other)await add(c.byId.get(card.nextId),card.other,true)
 }
 for(const stage of [...stages,...extraStages]){
  group='map_'+stage.id;groups[group]=[]
  await loadStage(p,stage)
 }
 const fxTable=(await p.fxTable).filter(r=>/00(27|26|45)\.zfx|0248\.zfx/.test(r.hit))
 return {names,rows:[...cards.values()],fxTable,groups}
}`},bundle:true,format:"iife",write:false}).outputFiles[0].text
;(async()=>{
 const trace='test-visual/full-trace.json'
 if(!fs.existsSync(trace)){
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage();p.on("console",m=>{if(m.type()==="log")console.log(m.text())})
 await p.setContent('<input type="file" multiple>')
 await p.setInputFiles('input',['zdx','zpk'].map(e=>'D:/CEM/GPackData.'+e))
 await p.addScriptTag({content:browserCode})
 fs.writeFileSync(trace,JSON.stringify(await p.evaluate(()=>window.analyze())))
 }finally{await b.close()}
 }
 console.log('complete')
})().catch(e=>{console.error(e);process.exitCode=1})