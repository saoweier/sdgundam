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
              '  window.testBattle={me,blocks,formButton,rivals,keys,actions,clean,reset,equip,follow,refresh,updateForm,startSwing,strike,step:update};state.update=()=>{};return state\n}',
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
    await p.selectOption('[name=map]', '0')
    await p.selectOption('#selfPick', '4009')
    await p.selectOption('#rivalPick', '4009')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => window.testBattle?.me.model.asset.id === '4009')


    await p.waitForFunction(()=>testBattle.formButton.hidden)
    const report = await p.evaluate(() => {
      const {me,rivals,actions,reset,formButton,refresh,updateForm,startSwing,step}=testBattle
      const enemy=rivals[0], dt=1/60
      const run=(unit,level,hp,sp)=>{
        unit.level=level
        unit.hp=unit.u.hp*hp
        unit.sp=sp
        refresh(unit,true)
        updateForm(dt)
        return unit.u.card.code
      }
      const ok=(b,m)=>{if(!b)throw Error(m)}
      const list=a=>a.u.card.gear.slice(0,3).map(g=>g.id)
      const base=list(me)
      const cues=[]
      for (const slot of [1,2]) {
        const swing=startSwing(me,enemy,slot,0)
        ok(swing.track, 'missing regular track '+slot)
        for(let i=0;i<Math.ceil(swing.duration*60);i++)step(dt)
        cues.push([swing.track.strokes[0].bone,swing.lastLight])
        reset()
      }
      actions.add('transform')
      ok(run(me,3,.75,100)==='4008' && formButton.hidden,'manual/level gate')
      ok(run(me,4,1,100)==='4008','HP gate')
      ok(run(me,4,.8,60)==='4008','SP gate')
      actions.clear()
      me.p.set(0,0,0)
      enemy.p.set(0,0,-3)
      const hp=enemy.hp
      ok(run(me,4,.85,70)==='4009','missing transform '+JSON.stringify(me.litSkills))
      const gold=list(me)
      ok(enemy.hp===hp && enemy.stun===.75 && !enemy.stagger,'stun missing')
      enemy.stun=0
      updateForm(dt)
      ok(!enemy.stun,'repeated stun')
      const fx=[], bones=[]
      for (const slot of [0,1,2]) {
        const swing=startSwing(me,enemy,slot,0)
        ok(swing.track,'missing track '+slot)
        bones.push(swing.track.strokes.map(s=>s.bone))
        for (let i=0;i<Math.ceil(swing.duration*60);i++){
          step(dt)
          if(me.model.root.getObjectByName('contactGlow')?.visible){fx.push(slot);break}
        }
      }
      reset()
      ok(me.u.card.code==='4008','reset')
      enemy.p.copy(me.p);enemy.p.z-=9
      ok(run(enemy,4,.7,100)==='4009' && !me.stun,'range/CPU')
      reset()
      ok(enemy.u.card.code==='4008','reset bot')
      return {base,gold,fx,cues,bones}
    })
    console.log(report)
    assert.equal(report.cues[0][0],'fire')
    assert.match(report.cues[1][0],/^01_head_/)
    assert.match(report.cues[0][1], /0499/)
    assert.match(report.cues[1][1], /1538/)
    assert.ok(report.bones[1].every(n=>/^dra_/.test(n)))
    assert.ok(report.bones[0].every(n=>/03/.test(n)))
    assert.ok(report.bones[2].every(n=>/13$|toe0/.test(n)))
    assert.deepEqual(report.base,[42755,42756,42757])
    assert.deepEqual(report.gold,[42758,42759,42760])
    assert.deepEqual(report.fx,[0,1,2])
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
