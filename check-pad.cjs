const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:900,height:430},hasTouch:true,isMobile:true})
 const errors=[],parts=new Set()
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(['error','warning'].includes(e.type()))console.log(e.text().slice(0,135))})
 await p.route('**/*',route=>{
 const name=new URL(route.request().url()).pathname.slice(1)||'index.html'
 if(!/^(index\.html|hangar\.bin|game\.js|parts\/[a-z0-9]+\.bin|portraits\/[a-z0-9_-]+\.webp)$/.test(name))return route.abort()
 if(name.startsWith('parts/'))parts.add(name)
 return route.fulfill({path:path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist',name)})
 })
 await p.goto('https://orbit.test/')
 await p.waitForFunction(()=>!document.querySelector('#boot')||!document.querySelector('#bootRetry').hidden,null,{timeout:40000})
 if(await p.isVisible('#boot'))throw Error(await p.textContent('#bootLabel')+errors.join('/'))
 await p.tap('#go')
 await p.tap('#cpuRoom')
 await p.selectOption('#selfPick','4009')
 await p.selectOption('#rivalPick','0223')
 await p.tap('#roomAction')
 await p.waitForSelector('#unready:visible')
 await p.tap('#roomAction')
 await p.waitForSelector('#pad:visible')
 const probe=await p.evaluate(()=>{
   const pad=document.querySelector('#pad'), el=pad.firstChild
   const rect=pad.getBoundingClientRect()
   const event=(target,type,id,x)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:id,pointerType:'touch',clientX:rect.left+rect.width*x,clientY:rect.top+rect.height/2}))
   // Explicitly suppress capture notifications, as when Safari cancels a gesture.
   pad.setPointerCapture=()=>{}
   const failures=[]
   for(let i=0;i<80;i++){
     event(pad,'pointerdown',i*2+7,0.9)
     if(!el.style.transform) failures.push('dead '+i)
     if(i%4!==3){
       event(i%4===1?window:pad,i%4===0?'pointercancel':'pointerup',i*2+7,0.9)
       if(el.style.transform) failures.push('held '+i)
     }
     event(pad,'pointerdown',i*2+8,0.1)
     if(!el.style.transform.includes('-')) failures.push('new touch '+i)
     event(pad,'lostpointercapture',i*2+7,0.9)
     if(!el.style.transform) failures.push('stale release '+i)
     event(pad,'pointerup',i*2+8,0.1)
   }
   delete pad.setPointerCapture
   return failures.slice(0,6)
 })
 assert.deepEqual(probe,[])
 const cdp=await p.context().newCDPSession(p)
 const pos=async selector=>p.locator(selector).boundingBox()
 const pad=await pos('#pad'),fire=await pos('#fire')
 const point=(box,id,x)=>({x:box.x+box.width*x,y:box.y+box.height/2,id})
 const touch=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
 for(let i=0;i<12;i++){
   await touch('touchStart',point(pad,1,0.8))
   await touch('touchStart',point(pad,1,0.8),point(fire,2,0.5))
   await p.waitForTimeout(220)
   await touch(i%2?'touchEnd':'touchCancel')
   await p.waitForTimeout(60)
   assert.equal(await p.locator('#pad').evaluate(n=>n.firstChild.style.transform),'')
 }
 if(process.env.ORBIT_PAD_SOAK){
   const start=Date.now()
   for(let i=0;Date.now()-start<40000;i++){
     await touch('touchStart',point(pad,1,i%2?0.12:0.88))
     await p.waitForTimeout(600)
     await touch('touchStart',point(pad,1,.85),point(fire,2,.5))
     await p.waitForTimeout(600)
     await touch(i%3?'touchEnd':'touchCancel')
     await p.waitForTimeout(300)
     assert.deepEqual(errors,[])
     assert.equal(await p.locator('#pad').evaluate(n=>n.firstChild.style.transform),'')
   }
   console.log('40s input soak passed')
 }
 const before=await p.getAttribute('#field','data-location')
 await touch('touchStart',point(pad,1,0.2))
 await p.waitForTimeout(1450)
 await touch('touchEnd')
 assert.notEqual(before,await p.getAttribute('#field','data-location'))
 assert.deepEqual(errors,[])
 console.log('PASS: 80 interrupted pointer cycles, 12 dual-touch cycles, 4009 vs 0223',before,await p.getAttribute('#field','data-location'))
 } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
