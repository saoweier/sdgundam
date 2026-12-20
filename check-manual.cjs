const path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
const { chromium } = require('playwright'),
  es = require('esbuild')
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
;(async () => {
  const read = (n) => fs.readFileSync(n, 'utf8').replaceAll('\r\n', '\n')
  const { outputFiles } = await es.build({
    stdin: { resolveDir: process.cwd(), contents: read('app.js') + '\n' + read('web-bootstrap.js') },
    bundle: true,
    write: false,
    minify: true,
    plugins: [
      {
        name: 'clock',
        setup(build) {
          build.onLoad({ filter: /battle\.js$/ }, (x) => ({
            contents: read(x.path).replace(
              '  return state\n}',
              '  window.testBattle={me,rivals,blocks,actions,clean,reset,equip,follow,center,refresh,shotRange,projectiles,camera,sight,sightPoint,muzzleTarget,step:update,free:(x,y)=>{autoAim=false;yaw=x;pitch=y;tracker.clear()}};state.update=()=>{};return state\n}',
            ),
          }))
        },
      },
    ],
  })
  assert.ok(outputFiles[0].text.includes('testBattle'))
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 1120, height: 540 }, hasTouch: true, isMobile: true })
    const errors = []
    p.on('pageerror', (e) => {
      console.log(e)
      errors.push(e.message)
    })
    await p.route('https://orbit.test/**', (r) => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html'
      return r.fulfill(
        n === 'game.js'
          ? { body: outputFiles[0].text, contentType: 'text/javascript' }
          : { path: path.join(dist, n) },
      )
    })
    await p.goto('https://orbit.test/')
    await p.waitForSelector('#boot', { state: 'detached' })
    await p.tap('#go')
    await p.tap('#cpuRoom')
    await p.selectOption('[name=mode]', 'range')
    await p.selectOption('[name=map]', '0')
    await p.selectOption('#selfPick', 'fszy1')
    await p.selectOption('#rivalPick', 'fengling1')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => window.testBattle?.me.model.asset.id === 'fszy1')

    const data=await p.evaluate(()=>{
      const {me,rivals,blocks,actions,clean,reset,equip,follow,center,refresh,shotRange,projectiles,camera,sight,sightPoint,muzzleTarget,step,free}=testBattle
      const [target,decoy,other]=rivals
      const cases=[]
      function run(label,slot,range,height=0,offset=0,wall=false,immune=false,near=false) {
        clean()
        reset()
        equip(slot)
        free(0,height)
        me.p.set(0,0,8)
        for(const unit of rivals) {
          unit.p.set(-20,0,0)
          unit.homeX=-20
          unit.stun=unit.lockTime=5
          unit.protected=0
          unit.hp=unit.u.hp
          refresh(unit,true)
        }
        target.p.set(0,0,8-range)
        // Move the target onto the true camera ray. The HUD is above the
        // center of the viewport and the muzzle is offset from the camera.
        for(let j=0;j<10;j++){
          follow(.1)
          const ray=sightPoint.clone().sub(camera.position).normalize()
          const place=camera.position.clone().addScaledVector(ray,(8-range-camera.position.z)/ray.z)
          target.p.copy(place)
          target.p.y-=1.56*target.size+offset
          if(near){
            target.p.x-=.45
            const point=camera.position.clone().addScaledVector(ray,41)
            decoy.p.copy(point)
            decoy.p.y-=1.56*decoy.size
            decoy.p.x+=1.24
          }
        }
        if(immune)target.protected=5
        if(wall)blocks.push({x:0,z:3,w:10,d:.6,h:15})
        follow(0)
        const before=target.hp
        const green=sight.classList.contains('guided')
        const cross=center(target).project(camera)
        const err=Math.hypot(cross.x-(parseFloat(sight.style.left)-50)/50,cross.y-(50-parseFloat(sight.style.top))/50)
        const aim=muzzleTarget.distanceTo(center(target))
        actions.add('fire')
        let fired=false,scale=0
        for(let i=0;i<150;i++){
          step(1/60)
          if(projectiles.length){fired=true;scale=projectiles[0].bodyScale}
          if(target.hp<before || (fired&&!projectiles.length))break
        }
        if(wall)blocks.pop()
        cases.push({label,green,hit:target.hp<before,aim:+aim.toFixed(2),err:+err.toFixed(3),fired,scale})
      }
      run('level',1,20)
      run('upper',1,20,0,.61)
      run('elevated',1,16,.23)
      run('other-depth',1,9,.15,.55,false,false,true)
      run('point-blank',1,1.65)
      run('near',1,4)
      run('low',1,25,.06,-.72)
      run('shell',2,20)
      run('wall',1,20,0,0,true)
      run('immune',1,20,0,0,false,true)
      run('above',1,20,.2,2.4)
      run('far',1,shotRange(me,1)+12,.2)
      return cases
    })
    console.table(data)
    for (const c of data){
      const expected=['level','upper','elevated','other-depth','point-blank','near','low','shell'].includes(c.label)
      assert.equal(c.green,expected,c.label+' green')
      assert.equal(c.hit,expected,c.label+' hit')
      if(expected)assert.equal(c.scale,1.1)
    }

    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
