const fs=require('node:fs'),z=require('node:zlib'),es=require('esbuild'),crypto=require('crypto'),path=require('path')
const mod={}
new Function('module',es.buildSync({entryPoints:['web-codec.js'],bundle:true,format:'cjs',write:false}).outputFiles[0].text)(mod)
const {webTransform}=mod.exports
const base=process.env.ORBIT_INPUT||'test-visual/preview-full/dist',target=process.env.ORBIT_OUTPUT||'test-visual/compact'
const h=JSON.parse(z.gunzipSync(fs.readFileSync(base+'/hangar.bin')))
const by=h.urls.map(()=>[]),stats={},failures={}
for(const [key,[id,p,n]] of Object.entries(h.files))by[id].push([key,p,n])
const test=+process.argv[2]||1
fs.mkdirSync(target+'/parts',{recursive:true})
for(let i=0;i<h.urls.length;i+=test){
 const old=fs.readFileSync(base+'/parts/'+h.urls[i])
 const parts=[]
 let len=0
 for(const [key,p,n] of by[i]){
   const type=key.split('.').at(-1)
   let data=old.subarray(p,p+n)
   if(type==='ani'||type==='mod'){
     const raw=Uint8Array.from(z.gunzipSync(data))
     let packed
     try{packed=webTransform(raw,true,type)}catch(e){failures[type+e.message]=(failures[type+e.message]||0)+1}
     if(packed&&packed!==raw){
       const restored=webTransform(packed)
       const a=Buffer.from(raw.buffer),b=Buffer.from(restored.buffer)
       if(!a.equals(b)){
         for(let i=0;i<a.length;i++)if(a[i]!==b[i]&&!(a[i]===128&&b[i]===0&&!a[i-1]&&!a[i-2]&&!a[i-3]))throw Error('roundtrip '+key)
       }
       const encoded=z.gzipSync(packed,{level:7})
       if(encoded.length<data.length)data=encoded
     }
   }
   const s=stats[type]??=[0,0]
   s[0]+=n;s[1]+=data.length
   h.files[key]=[i,len,data.length]
   len+=data.length;parts.push(data)
 }
 const buffer=Buffer.concat(parts)
 const name=crypto.createHash('sha256').update(buffer).digest('hex').slice(0,18)+'.bin'
 h.sizes[i]=len;h.urls[i]=name
 if(test===1)fs.writeFileSync(target+'/parts/'+name,buffer)
 if(test===1&&i%250===0)console.log(i,stats)
}
console.log(stats,failures,h.sizes.reduce((a,b)=>a+b,0))
if(test===1)fs.writeFileSync(target+'/hangar.bin',z.gzipSync(JSON.stringify(h)))
