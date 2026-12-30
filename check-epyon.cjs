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
              '  window.testBattle={me,blocks,formButton,aimAt:(v)=>{assisting=false;muzzleTarget.copy(v)},startSwing,meleeContact,rivals,keys,actions,clean,reset,equip,follow,refresh,step:update};state.update=()=>{};return state\n}',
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
    await p.selectOption('[name=map]', '2')
    await p.selectOption('#selfPick', '2208')
    await p.selectOption('#rivalPick', 'fengling1')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => window.testBattle?.me.model.asset.id === '2208')

    const data = await p.evaluate(() => {
      const { me, rivals, keys, actions, clean, reset, equip, follow, refresh, step } = testBattle
      const ok = (b, m) => {
        if (!b) throw Error(m)
      }
      const tick = (n = 1, fps = 60) => {
        for (let i = 0; i < n; i++) step(1 / fps)
      }

      const bot = rivals[0]
      ok(document.querySelector('#field').dataset.weapon === '1', 'wrong starter')
      const start = (slot, d, stun = 0) => {
        clean()
        reset()
        equip(slot)
        me.p.set(0, 0, 8)
        bot.p.set(0, 0, 8 - d)
        bot.stun = bot.lockTime = stun
        me.sp = bot.sp = 0
        refresh(me, true)
        refresh(bot, true)
        follow(0.1)
      }
      const log = []
      for (const fps of [15, 30, 60, 120]) {
        for (const hold of [false, true]) {
          start(0, 1.65)
          const totals = []
          if (hold) keys.add('KeyJ')
          for (let frame = 0; frame < fps * 6 && !bot.down; frame++) {
            const hp = bot.hp
            if (!hold && !me.striking) actions.add('fire')
            tick(1, fps)
            if (frame === 0) ok(me.swing.closing, 'no windup')
            if (hp !== bot.hp) {
              const { id, points, total } = bot.lastImpact
              totals.push(total)
              ok(
                id === 42150 && points === 125 && total === 125 * totals.length,
                'source/amount ' + [id, points, totals],
              )
              ok(!bot.down === totals.length < 8, 'early knockdown ' + totals)
              ok(!bot.statuses.size, 'ordinary blade status')
              ok(bot.down || bot.stun >= 0.49, 'hitstun was too short '+bot.stun)
            }
          }
          keys.clear()
          log.push({ fps, hold, totals })
          ok(bot.down && totals.length === 8, 'combo test ' + JSON.stringify(log))
        }
        start(0, 21)
        me.en = 0
        me.depleted = true
        actions.add('fire')
        const z = me.p.z
        tick(fps, fps)
        const distance = z - me.p.z
        ok(
          distance > 8 && distance <= 9.51 && !me.en && !me.swing.nextPart,
          'empty rush ' + [fps, distance, me.en],
        )
        tick(1, fps)
        ok(me.striking && !me.swing.closing && !me.swing.nextPart && !bot.stagger, 'timeout must start a swing')
        tick(Math.ceil(.19*fps),fps)
        ok(me.swing.nextPart === 1 && !bot.stagger, 'empty swing should consume the first cue')
        start(0, 1.6)
        actions.add('fire')
        tick(1, fps)
        bot.p.x += 5
        tick(fps + 2, fps)
        ok(!bot.stagger && bot.hp === bot.u.hp, 'dodge')
      }
      // A whiff keeps the next clip, but never holds the target in stun.
      // Time the second input from the end of the first, also at low FPS.
      for (const fps of [15,30,60,120]) {
        for (const expired of [false,true]) {
          start(0, 34)
          actions.add('fire')
          tick(1, fps)
          let elapsed = 0
          while (me.striking && elapsed++ < fps * 2) tick(1,fps)
          ok(!me.striking && !bot.stun, 'recovery')
          tick(fps - 1 + (expired ? Math.ceil(fps * 0.2) : 0), fps)
          actions.add('fire')
          tick(1,fps)
          ok(me.striking && me.swing.combo === (expired ? 0 : 1) &&
            !!me.swing.closing === expired, 'one-second chain ' + [fps,expired,me.swing.combo,me.swing.closing])
        }
      }
      // Stagger on a fixed sparring target is isolated here solely to
      // time delayed attack input. The mixed-chain checks below use live AI.
      start(0,1.65,3)
      actions.add('fire')
      for (let f=0; f<60 && !bot.lastImpact; f++) tick()
      ok(bot.lastImpact?.total===125, 'first tap')
      tick(59)
      actions.add('fire')
      tick()
      ok(me.swing.combo===1 && !me.swing.closing && me.swing.key==='atk01_stay02','delayed second tap')
      for (const [x,y] of [[3,3],[-3,-2],[0,2.8]]) {
        start(2,7)
        const point = bot.p.clone()
        point.x += x
        point.y += y + me.size*1.56
        testBattle.aimAt(point)
        const s = testBattle.startSwing(me,bot,2,0)
        const target = {model:bot.model, size:bot.size, p:bot.p.clone()}
        target.p.x += x
        target.p.y += y
        ok(testBattle.meleeContact(me,target,s.volumes[0],s.heading), 'aimed whip miss '+[x,y,s.heading,s.pitch])
        ok(!testBattle.meleeContact(me,bot,s.volumes[0],s.heading), 'off-reticle whip hit')
        tick()
        ok(Math.abs(me.model.root.rotation.x+s.pitch)<.0001, 'mesh and hit pitch differ')
      }
      // No forced stun. Check the base, middle and tip against a real hurtbox,
      // misses past the tip and on both sides, and cover in the middle.
      for (const [distance,offset,cover,expect] of [
        [1.55,0,false,true],[5,0,false,true],[9.9,0,false,true],
        [13,0,false,false],[6,2,false,false],[6,-2,false,false],[7,0,true,false],
      ]) {
        start(2,distance)
        if (cover) testBattle.blocks.push({x:0,z:5,w:3,d:0.2,h:4})
        actions.add('fire')
        tick()
        if (cover) testBattle.blocks.pop()
        const s = me.swing
        ok(me.model.root.userData.frame === 19, 'whip must be extended on the first hit')
        ok(s.track.strokes[0].bone === 'sld_hr2' && s.volumes[0].reach>10,'whip head')
        if (!offset) ok(bot.mods.jammed === expect && (bot.hp<bot.u.hp)===expect, 'whip '+[distance,cover,bot.hp])
        else {
          // The lock would turn with the defender. Move across the existing
          // heading after the first hit, before the next contact.
          bot.p.x += offset
          const hp = bot.hp
          actions.add('fire')
          tick(15)
          ok(me.swing.combo===1 && bot.hp<hp,'follow-up should face the target')
          bot.p.x -= offset * 2
          const after = bot.hp
          tick(10)
          ok(bot.hp===after,'off-axis whip')
        }
      }
      for (const [slot, id, status] of [
        [1, 42151, 'drain'],
        [2, 42152, 'empty'],
      ]) {
        start(slot, 1.55)
        actions.add('fire')
        tick()
        ok(!me.swing.closing, 'charged weapon rushed')
        for (let n = 0; n < 60 && !bot.statuses.size; n++) tick()
        ok(bot.lastImpact?.id === id && bot.statuses.has(status) && !bot.reversed, 'wrong special ' + id)
        if (slot === 1) {
          ok(bot.en === 0 && bot.depleted, 'boost not emptied')
          tick(75)
          ok(bot.en === 0, 'recharged before expiry')
          tick(60)
          ok(bot.en > 0, 'did not recover')
        } else ok(!bot.rack[1].ammo, 'ammo not emptied')
      }
      // Live defender, no pre-applied hit stun. Strike while the AI has
      // already started to raise its rifle, then give it a clear firing lane.
      start(2,10)
      bot.cd=0
      tick()
      ok(bot.windup && bot.windup.slot===1,'rifle did not start')
      bot.p.copy(me.p)
      bot.p.z-=1.58
      follow(.1)
      actions.add('fire')
      tick()
      ok(!bot.windup && bot.mods.jammed && !bot.rack[1].ammo, 'failed to cancel pending fire')
      const last=bot.lastShot
      bot.p.z=me.p.z-10
      for(let f=1;f<180;f++){
        tick()
        ok(bot.lastShot===last && !bot.windup && bot.mods.jammed && bot.rack[1].ammo===0,'shot during jam '+f)
      }
      tick(2)
      ok(!bot.mods.jammed && !bot.rack[1].ammo,'jam/reload boundary')
      for(let f=0;f<300 && bot.lastShot===last;f++)tick()
      ok(bot.lastShot>last,'rifle never recovered')
      for(const fps of [15,30,60,120]){
        for(const hold of [false,true]){
          start(0,1.65)
          actions.add('fire')
          let first=-1,victim=null
          const totals=[]
          for(let f=0; f<fps*3 && totals.length<5; f++){
            if(first>=0 && f===first+Math.ceil(fps*0.09)){
              equip(1)
              actions.add('fire')
              if(hold)keys.add('KeyJ')
            } else if(!hold && first>=0 && f>first+Math.ceil(fps*0.09) && f%Math.ceil(.13*fps)===0)actions.add('fire')
            const hp=bot.hp
            const beforeStep = me.p.clone()
            // A fresh stick input cannot add lateral movement to a blade step.
            // Between strikes the player is free to reposition.
            if(me.striking > 1/fps+1e-7 && !me.swing.closing) {
              keys.add('KeyD')
              keys.add('ShiftLeft')
            }
            tick(1,fps)
            keys.delete('KeyD')
            keys.delete('ShiftLeft')
            if(me.striking && !me.swing.closing) {
              const drift=me.p.clone().sub(beforeStep)
              const yaw=me.swing.heading
              ok(Math.abs(drift.x*Math.cos(yaw)-drift.z*Math.sin(yaw))<.005 &&
                drift.setY(0).length()<=(me.swing.travel?.speed || 0)/fps+.005,
                'stick displaced attack '+[f,fps,beforeStep.toArray(),me.p.toArray(),me.swing.key,yaw])
            }
            if(bot.hp!==hp){
              if(first<0){
                first=f
                victim=bot.p.clone()
                ok(f/fps >= 0.15+me.swing.hits[0]-1e-5,'no opening windup')
              }
              totals.push(bot.lastImpact.total)
              if(totals.length>1)ok(me.swing.nextPart===1 && bot.en===0,'no direct paid hit')
            }
            if(first>=0){
              ok(bot.p.distanceTo(victim)<.005 && !bot.striking && !bot.windup && bot.stun>0,'counter gap '+[fps,hold,f,totals])
              ok(me.hp===me.u.hp,'counter hit')
            }
          }
          keys.clear()
          ok(totals.join()==='125,155,185,215,245' && me.rack[1].ammo===0,'1+2 '+[fps,hold,totals])
          log.push({fps,hold,mixed:totals})
        }
      }
      // A defender that already began its free melee rush is interrupted
      // before the first cue by a finite-ammo melee weapon.
      start(1,1.6)
      bot.cd=0
      tick(3)
      ok(bot.striking && bot.swing.closing, 'defender needs opener')
      actions.add('fire')
      tick()
      ok(bot.stun && !bot.striking && !bot.swing && me.hp===me.u.hp && bot.stagger===30, 'counter windup not interrupted')
      tick(86)
      ok(!bot.stagger,'stale meter')
      return log
    })
    console.log(JSON.stringify(data))
    await p.tap('#pause')
    await p.tap('#panel button:last-child')
    await p.waitForSelector('#arenaTable:visible')
    await p.selectOption('#selfPick', '4079')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => testBattle?.me.u.card.code === '4079' && !testBattle.formButton.disabled)
    const alt = await p.evaluate(() => {
      const {
        me,
        rivals: [target],
        actions,
        step,
        follow,
        equip,
      } = testBattle
      me.p.set(0, 0, 8)
      target.p.set(0, 0, 6.5)
      target.stun = 30
      follow(0.1)
      actions.add('transform')
      for (let i = 0; i < 30; i++) step(1 / 60)
      equip(1)
      actions.add('fire')
      for (let i = 0; i < 60 && !target.lastImpact; i++) step(1 / 60)
      return [
        me.u.card.code,
        target.lastImpact?.id,
        target.lastImpact?.points,
        target.en,
        target.reversed,
        [...target.statuses.keys()],
      ]
    })
    console.log('after transform', alt)
    assert.deepEqual(alt, ['4083', 45518, 25, 0, false, ['drain']])
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
