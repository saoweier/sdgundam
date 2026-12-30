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
 const roster=await p.locator('.pick span').allTextContents()
 console.log(roster,await p.locator('#stageSelect option').count())
 assert.equal(await p.getAttribute('#hangar','data-unit'),'FSZY1');assert.ok(await p.isHidden('#roster'))
 assert.equal(await p.locator('#stageSelect option').count(),require('./pvp-stages.json').length)
 assert.equal(await p.locator('#codes option').count(),473)
 console.log('initial',parts.size);assert.ok(parts.size<40)
 await p.screenshot({path:'test-visual/host-hangar.png'})
 await p.tap('#go')
 await p.tap('#cpuRoom')
 await p.selectOption('[name=mode]','range')
 await p.tap('#roomAction')
 await p.waitForFunction(()=>document.querySelector('#roomAction').innerText==='开始对战')
 await p.tap('#roomAction')
 await p.waitForFunction(()=>document.querySelector('#field').dataset.form==='fszy1')

 await p.waitForSelector('#skillKeys button:nth-child(2) canvas[data-badge="213"]')
 assert.deepEqual(await p.locator('#skillKeys canvas').evaluateAll(nodes=>nodes.map(c=>+c.dataset.badge)),[11,213])
 await p.tap('#skillKeys button:nth-child(2)')
 assert.match(await p.innerText('#perkAlert'),/爆种EX.*Lv\.4 解锁/s)
 assert.match(await p.innerText('#perkAlert'),/显示敌机位置/)
 await p.waitForTimeout(220)
 await p.screenshot({path:'test-visual/skill-tip.png'})
 const cdp=await p.context().newCDPSession(p)
 const pad=await p.locator('#pad').boundingBox()
 const push=(type,f)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:f==null?[]:[{id:4,x:pad.x+pad.width*(.5+f),y:pad.y+pad.height*.5}]})
 await push('touchStart',0)
 for(const [d,expect] of [[.6,false],[.77,true],[.6,true],[.47,false]]){
    await push('touchMove',d)
    await p.waitForFunction(want=>document.querySelector('#pad').classList.contains('sprint')===want,expect,{timeout:1200})
 }
 await push('touchEnd')
 console.log('walking and boost thresholds OK')
 const keys=['#jump','#fire','#assist','#boost','#transform','#pause','#fullView','#ult','#weapons button:first-child','#weapons button:nth-child(2)','#weapons button:last-child','#pad','#boostGauge','#evade','#radar']
 for(const [width,height] of [[932,430],[844,390],[750,350],[667,375],[640,320],[568,320],[1024,768]]){
   await p.setViewportSize({width,height})
   await p.waitForTimeout(150)
   const rects=await p.evaluate(keys=>keys.map(k=>{
    const el=document.querySelector(k)
    const r=el.getBoundingClientRect()
    const x=r.x+r.width/2,y=r.y+r.height/2
    const radius=getComputedStyle(el).borderTopLeftRadius
    const round=radius.endsWith('%') ? parseFloat(radius)>=50 : parseFloat(radius)>=r.width/2
    return {x,y,w:r.width,h:r.height,round:round && Math.abs(r.width-r.height)<1}
   }),keys)
   for(const [i,a] of rects.entries()){
     if(!a.w)continue
     assert.ok(a.x>=a.w/2 && a.y>=a.h/2 && a.x+a.w/2<=width+.25 && a.y+a.h/2<=height+.25,keys[i])
     for(const [j,b] of rects.entries()){
      if(j<=i||!b.w)continue
      const dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y)
      const overlap=a.round && b.round?Math.hypot(dx,dy)<(a.w+b.w)/2-1:dx<(a.w+b.w)/2-1&&dy<(a.h+b.h)/2-1
      assert.ok(!overlap,[width,keys[i],keys[j]].join(' '))
     }
   }
   const touch=(type,ids)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ids.map(id=>({x:rects[id].x,y:rects[id].y,id}))})
   for(const i of [8,8,9,9,10,10,9]){
    await touch('touchStart',[i])
    await touch('touchEnd',[])
    assert.equal(+(await p.getAttribute('#field','data-weapon')),i-7)
   }
   await touch('touchStart',[11])
   await touch('touchStart',[11,1])
   await touch('touchEnd',[])
   await p.waitForTimeout(100)
   const scale=await p.evaluate(()=>visualViewport.scale)
   assert.equal(scale,1)
   console.log(width,rects[8].w,rects[8].h,'scale',scale)
   await p.screenshot({path:'test-visual/touch-'+width+'.png'})
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1})
