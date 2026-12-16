const es=require('esbuild'), fs=require('fs'),{chromium}=require('playwright'), z=require('zlib'),path=require('path')
const target=path.resolve('test-visual/site-cache')
const browserCode=es.buildSync({stdin:{resolveDir:process.cwd(),contents:String.raw`
import {openPack,loadUnit} from './pack.js'
import {readCatalog} from './catalog.js'
import {loadStage,stages,extraStages} from './terrain.js'
import {starters} from './roster.js'
window.analyze=async()=>{
 const p=await openPack(document.querySelector("input").files)
 const c=p.catalog=await readCatalog(p)
 const read=p.read, names=[...starters[0],...starters[1],'baixue1','1912'],cards=new Map(),groups={},paths=new Set()
 let group
 p.read=async key=>{
   const raw=await read(key)
   if(!paths.has(key)&&!key.endsWith('.gdt')){
     paths.add(key)
     groups[group].push(key)
   }
   return raw
 }
 const add=async (card,key,alt=false)=>{
   if(!card||cards.has(card.id))return
   group=key
   groups[group]??=[]
   const unit=await loadUnit(p,card.code,()=>{},alt?card:undefined)
   unit.dispose()
   cards.set(card.id,card)
 }
 for(const key of names)await add(c.get(key),key)
 for(const key of names){
   const card=c.get(key)
   if(card.other)await add(c.byId.get(card.nextId),card.other,true)
 }
 for(const stage of stages){
  group=stage.id;groups[group]=[]
  await loadStage(p,stage)
 }
 const fxTable=(await p.fxTable).filter(r=>/00(27|26|45)\.zfx|0248\.zfx/.test(r.hit))
 return {names,rows:[...cards.values()],fxTable,groups}
}`},bundle:true,format:"iife",write:false}).outputFiles[0].text
;(async()=>{
 const trace='test-visual/web-trace.json'
 if(!fs.existsSync(trace)){
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage()
 await p.setContent('<input type="file" multiple>')
 await p.setInputFiles('input',['zdx','zpk'].map(e=>'D:/CEM/GPackData.'+e))
 await p.addScriptTag({content:browserCode})
 fs.writeFileSync(trace,JSON.stringify(await p.evaluate(()=>window.analyze())))
 }finally{await b.close()}
 }
 const {groups,...index}=JSON.parse(fs.readFileSync(trace,'utf8'))
 const mod={}
 new Function('module',es.buildSync({stdin:{resolveDir:process.cwd(),contents:"export {openPack} from './pack.js'"},platform:'node',bundle:true,format:'cjs',write:false}).outputFiles[0].text)(mod)
 const pack=await mod.exports.openPack(await Promise.all(['zdx','zpk'].map(async e=>{
  const f=await fs.openAsBlob('D:/CEM/GPackData.'+e);f.name='GPackData.'+e;return f
 })))
 index.files={}
 let k=0,tot=0
 for(const [group,keys] of Object.entries(groups)){
 let bytes=0,parts=[]
 for(const name of keys){
   if(!/^[a-z0-9_\\.-]+\.(mod|ani|txr|trn|zsd|zfx)$/i.test(name))throw Error(name)
   let raw=Buffer.from(await pack.read(name))
   if(name.endsWith('.ani') && raw[4]===3){
     const bones=raw.readUInt32LE(9)
     let p=13+bones*256
     for(let i=0;i<bones;i++){
       raw.fill(0,p,p+168)
       const length=raw.readUInt32LE(p+168)*16+raw.readUInt32LE(p+172)*20+raw.readUInt32LE(p+176)*16
       p+=180+length
     }
     if(p!==raw.length)throw Error('clip '+name)
   }
   if(name.endsWith('.zsd') && raw.toString('ascii',0,4)==='RIFF'){
    const m=require('child_process').spawnSync('ffmpeg',['-v','error','-i','pipe:0','-ac','1','-b:a','64k','-f','mp3','pipe:1'],{input:raw,windowsHide:true})
    if(!m.status && m.stdout?.length && m.stdout.length<raw.length)raw=m.stdout
   }
   const comp=z.gzipSync(raw,{level:6})
   index.files[name]=[k,bytes,comp.length]
   parts.push(comp);bytes+=comp.length
 }
 fs.writeFileSync(path.join(target,'assets-'+k+'.bin'),Buffer.concat(parts))
 console.log(k,group,keys.length,(bytes/1e6).toFixed(2))
 tot+=bytes;k++
 }
 console.log('total',tot)
 fs.writeFileSync('test-visual/web-index.json',JSON.stringify(index))
})().catch(e=>{console.error(e);process.exitCode=1})
