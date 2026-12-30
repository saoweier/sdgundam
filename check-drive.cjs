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
              '  window.testBattle={me,blocks,rivals,inFiringLine,keys,actions,clean,reset,equip,follow,refresh,step:update};state.update=()=>{};return state\n}',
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
    await p.selectOption('#selfPick', 'bbts4')
    await p.selectOption('#rivalPick', 'fengling1')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => window.testBattle?.me.model.asset.id === 'bbts4')

    const data = await p.evaluate(() => {
      const { me, rivals, actions, clean, reset, equip, follow, refresh, step } = testBattle
      const ok = (b, m) => {
        if (!b) throw Error(m)
      }
      const tick = (n = 1, fps = 60) => {
        for (let i = 0; i < n; i++) step(1 / fps)
      }

      const bot = rivals[0]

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
      for (const fps of [15,30,60,120]) {
        for (const mode of ['rush','blocked','miss','close','root','step']) {
          const plain = mode === 'step'
          start(plain ? 0 : 2, mode === 'close' ? 1.65 : mode === 'miss' || plain ? 12 : 4, 5)
          if (mode === 'blocked') testBattle.blocks.push({x:0,z:6,w:3,d:.2,h:4})
          if (mode === 'root') me.rooted = true
          const green = testBattle.inFiringLine(bot)
          const hp = bot.hp, en = me.en
          actions.add('fire')
          let from = 8, first = 0, impacts = 0
          for (let f=0;f<fps*2;f++) {
            const before = bot.hp
            tick(1,fps)
            if (plain && me.swing.closing) from = me.p.z
            if (before !== bot.hp) {
              if (!impacts) first = 8 - me.p.z
              impacts++
            }
            if (!me.striking) break
          }
          if (mode === 'blocked') testBattle.blocks.pop()
          const travel = from-me.p.z
          const row = {fps,mode,green,travel:+travel.toFixed(3),first,impacts,parts:me.swing.parts,damage:hp-bot.hp}
          log.push(row)
          ok(me.en === en && Math.abs(me.p.x)<.005, JSON.stringify(row))
          if (mode === 'rush') ok(green && impacts===row.parts && row.parts===15 && first>0 && travel<=2.71,JSON.stringify(row))
          if (mode === 'close') ok(impacts && travel<.45,JSON.stringify(row))
          if (mode === 'miss') ok(!impacts && Math.abs(travel-2.7)<.01,JSON.stringify(row))
          if (mode === 'blocked') ok(!green && travel<2 && !impacts,JSON.stringify(row))
          if (mode === 'root') {
            ok(travel<.01 && !impacts,JSON.stringify(row))
            me.rooted = false
          }
          if (plain) ok(travel>.15 && travel<.8,JSON.stringify(row))
        }
      }
      // Actual second cut: choose the outer edge where the next pose
      // reaches only if the clip advances. Do not change its hit volume.
      start(0,2,5)
      actions.add('fire')
      tick()
      for (let i=0;i<120 && me.striking;i++) tick()
      ok(me.swing.connected,'missing ordinary opener')
      const previous = me.swing
      let gap
      for (let d=1.5; d<5; d+=0.025) {
        bot.p.z=me.p.z-d
        me.rooted=true
        const planted=testBattle.inFiringLine(bot)
        me.rooted=false
        if (!planted && testBattle.inFiringLine(bot)) {gap=d;break}
      }
      ok(gap,'no follow-up travel')
      const hp=bot.hp, z=me.p.z
      actions.add('fire')
      tick()
      ok(me.swing!==previous && me.swing.combo===1 && !me.swing.closing,'new opener instead of second cut')
      for (let i=0;i<90 && me.striking;i++) tick()
      ok(bot.hp<hp && me.p.z<z && z-me.p.z<.8, 'follow-up failed at '+gap)
      start(1,12,5)
      const en=me.en
      actions.add('evade')
      tick(6)
      ok(me.p.z>8 && me.en===en-8,'neutral evade must step back once')
      start(2,4,5)
      tick(12)
      actions.add('fire')
      tick(14)
      ok(document.querySelectorAll('.bladeHit').length===1,'stacked damage')
      window.stage = slot => {
        start(slot,slot ? 4.8 : 9.5,8)
        tick(18)
      }
      window.tick = tick
      return log
    })
    await p.screenshot({ path:'test-visual/drive-impact.png' })
    console.table(data)
    if (process.argv.includes('--record')) {
      const video = require('node:child_process').spawn(
        'ffmpeg',
        [
          '-hide_banner',
          '-loglevel',
          'error',
          '-y',
          '-f',
          'image2pipe',
          '-framerate',
          '30',
          '-i',
          '-',
          '-c:v',
          'libx264',
          '-pix_fmt',
          'yuv420p',
          '-crf',
          '18',
          '-movflags',
          '+faststart',
          'test-visual/drive-preview.mp4',
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      )
      const done = require('node:events').once(video, 'exit')
      try {
        for (const slot of [0, 2]) {
          await p.evaluate((slot) => stage(slot), slot)
          for (let i = 0; i < (slot ? 72 : 94); i++) {
            await p.evaluate(([slot, i]) => {
              if (i === 12) {
                if (slot) testBattle.actions.add('fire')
                else testBattle.keys.add('KeyJ')
              }
              if (i === 77) testBattle.keys.clear()
              tick(2)
            },[slot, i])
            if (!video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 })))
              await require('node:events').once(video.stdin, 'drain')
          }
        }
      } finally {
        video.stdin.end()
      }
      assert.equal((await done)[0], 0)
    }
    assert.deepEqual(errors,[])
  } finally { await b.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
