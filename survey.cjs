const {chromium}=require('playwright'),fs=require('fs'),{pathToFileURL}=require('url')
const ids=process.argv.slice(2)
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:480,height:260}})
p.on("pageerror",e=>console.log(e.message))
await p.goto(pathToFileURL(require('path').resolve('index.html')).href)
const code=require('esbuild').buildSync({stdin:{contents:"import {openPack} from './pack.js';import {loadStage}from './terrain.js';import * as T from 'three';window.x={openPack,loadStage,T}",resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text
await p.addScriptTag({content:code})
await p.setInputFiles('#pack',['D:/CEM/GPackData.zdx','D:/CEM/GPackData.zpk'])
await p.evaluate(async()=>{const input=document.createElement('input');input.type='file';input.multiple=true;input.id='auxfiles';document.body.append(input)})
await p.setInputFiles('#auxfiles',['D:/CEM/GPackData.zdx','D:/CEM/GPackData.zpk'])
await p.evaluate(async()=>{window.pack=await x.openPack(document.querySelector('#auxfiles').files);window.rd=new x.T.WebGLRenderer({antialias:true});rd.setSize(360,194)})
for(const entry of ids){
const [id,floor,s]=entry.split('/')
try{
 const {img,stats}=await p.evaluate(async({id,floor,s})=>{
 const {T,loadStage}=x
 const w=await loadStage(pack,{id,terrain:true,bounds:[25,25],floor:+floor,scale:+s,sky:0xa2cdef,solid:[]})
 const h=w.groundAt(0,10),cam=new T.PerspectiveCamera(56,360/194,.1,300)
 cam.position.set(3,5+h,20);cam.lookAt(0,h+1,0);rd.render(w.scene,cam)
 const stats={}
 for(const o of w.scene.children.filter(o=>o.name)){
  const box=new T.Box3().setFromObject(o),size=box.getSize(new T.Vector3()),mid=box.getCenter(new T.Vector3())
  if(Math.abs(mid.x)<26+size.x/2&&Math.abs(mid.z)<26+size.z/2)stats[o.name.slice(5,-4)]=[size.x,size.y,size.z,box.max.y].map(Math.round).join('.')
 }
 const img=rd.domElement.toDataURL('image/jpeg',.9)
 w.scene.traverse(o=>{o.geometry?.dispose();for(const m of [o.material].flat()){m?.map?.dispose();m?.dispose()}})
 return {img,stats}
 },{id,floor,s})
 fs.writeFileSync('test-visual/local-survey'+id+'.jpg', Buffer.from(img.split(',')[1],'base64'))
 console.log(id,JSON.stringify(stats).slice(0,200))
}catch(e){console.log(id,e.message.slice(0,140))}
}
}finally{await b.close()}
})()
