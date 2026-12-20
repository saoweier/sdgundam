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
              '  window.testBattle={me,bot,record,keys,actions,clean,reset,equip,follow,refresh,stagger,step:update,proc,effectFor,blocks,flight,launch,drones,toggleAssist,shots:()=>projectiles,canTrack};state.update=()=>{};return state\n}',
            ),
          }))
        },
      },
    ],
  })
  assert.ok(outputFiles[0].text.includes('testBattle'))
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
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
    await p.tap('#import')
    await p.fill('#filter', '清弹')
    assert.ok(await p.locator('#library option[value="2208"]').count())
    await p.evaluate(() => document.querySelector('#library').close())
    await p.tap('#roomOpen')
    await p.selectOption('#poolScope', 'all')
    for (const term of ['清弹', '制导', '隐身', '定身', '热能鞭', '推进力下降', '枪械故障', '硬直', '减速']) {
      await p.fill('#findUnit', term)
      await p.waitForSelector('#album canvas')
      assert.doesNotMatch(await p.innerText('#album'), /没有匹配/)
    }
    await p.evaluate(() => document.querySelector('#collection').close())
    await p.tap('#go')
    await p.tap('#cpuRoom')
    const cases = {
      fengling1: 'stun',
      xunlei2: 'cloak',
      2208: 'empty',
      ij21: 'slow',
      2227: 'slow',
      12372: 'root',
      5992: 'slow',
      3382: 'disable',
      6769: 'stun',
      10307: 'guided',
      4079: 'fang',
      del1: 'pods',
      4674: 'pods',
      5285: 'pods',
      2011: 'pods',
      6565: 'overdrive',
      xunlei1: 'pull',
      1922: 'cloakShot',
      mina1: 'drain',
      1735: 'reload',
      moon1: 'disable',
      vidar1: 'break',
      sbani1: 'reverse',
      pyzaku1: 'psy',
      moqiuli1: 'shield',
      2716: 'shield',
      '00rdjr': 'blink',
      1622: 'repair',
      6860: 'jump',
      5549: 'slow',
      fszy1: 'cpu',
    }
    for (const [code, key] of Object.entries(cases)) {
      await p.selectOption('#selfPick', code)
      await p.selectOption('#rivalPick', key === 'cpu' ? 'fengling1' : 'fszy1')
      await p.tap('#roomAction')
      await p.waitForSelector('#unready:visible')
      await p.tap('#roomAction')
      await p.waitForFunction((code) => window.testBattle?.me.model.asset.id === code, code)
      const report = await p.evaluate((key) => {
        const {
          me,
          bot,
          actions,
          equip,
          follow,
          refresh,
          step,
          reset,
          clean,
          proc,
          effectFor,
          shots,
          canTrack,
        } = testBattle
        const ok = (x, msg) => {
          if (!x) throw Error(key + ' ' + msg)
        }
        const tick = (n = 1) => {
          while (n-- > 0) step(1 / 60)
        }
        clean()
        reset()
        equip(2)
        bot.p.copy(me.p)
        bot.p.z -= me.rack[2].melee ? 1.45 : key === 'guided' ? 16 : 9
        bot.stun = bot.lockTime = ['stun','empty'].includes(key) ? 0 : 60
        me.sp = 0
        refresh(me, true)
        if (key === 'pods') {
          testBattle.blocks.push({ x: me.p.x, z: me.p.z - 4.5, w: 12, d: 1, h: 3.5 })
        }
        follow(0.05)
        const hp = bot.hp,
          cap = me.cap,
          base = bot.mods.speed
        const weapon = me.rack[2]
        const field = document.querySelector('#field').dataset
        const armor = bot.mods.armor,
          guard = me.mods.armor,
          boost = me.mods.boost,
          initial = me.p.clone()
        if (key === 'cpu') {
          bot.stun = bot.cd = bot.specialWait = 0
          for (let n = 0; n < 90 && !me.statuses.size; n++) tick()
          ok(me.statuses.has('stun'), 'special not used')
          return field.status
        }
        if (key === 'repair') me.hp = Math.floor(me.u.hp * 0.5)
        actions.add('fire')
        if (key === 'pods' || key === 'fang') {
          const { drones, toggleAssist } = testBattle
          const before = weapon.ammo
          for (let j = 0; j < 60 && !drones.length; j++) tick()
          ok(
            drones.length === 1 && weapon.ammo === before - 1,
            'deployment ' + field.tracking + ' ' + field.family,
          )
          const d = drones[0],
            start = d.p.clone()
          equip(1)
          toggleAssist()
          tick(30)
          ok(start.distanceTo(d.p) > 3, 'launch')
          if (key === 'pods') {
            ok(d.p.z < me.p.z - 5, 'clear cover')
            testBattle.blocks.pop()
          }
          bot.p.x += 3
          tick(80)
          ok(d.p.distanceTo(bot.p) < 6, 'chase')
          ok(bot.hp < hp && +field.podShots >= 2, 'damage ' + bot.hp + ' ' + field.podShots)
          ok(+field.damageCount >= 2, 'popups')
          toggleAssist()
          tick(300)
          ok(!drones.length && +field.podShots === weapon.pod.rounds, 'return ' + field.podShots)
          const result = field.podShots + ' attacks, hp -' + (hp - bot.hp)
          if (key === 'pods') {
            const { launch, blocks } = testBattle
            launch(me, bot, 100, true, 2)
            tick(3)
            const here = drones[0].p.clone()
            blocks.push({ x: here.x, z: here.z, w: 2, d: 2, h: here.y + 2 })
            tick(2)
            blocks.pop()
            ok(!drones.length, 'terrain')
            launch(me, bot, 100, true, 2)
            const interceptor = drones[0].p.clone()
            launch(bot, me, 100, false, 1, interceptor)
            const beam = shots().at(-1)
            beam.current.copy(interceptor)
            // Check segment ordering with the pod between the shot and pilot.
            beam.current.x += 1
            beam.current.y += 1
            beam.dir.set(-1, 0, 0)
            const drone = drones[0]
            drone.p.copy(beam.current)
            drone.p.x -= 0.22
            testBattle.flight(0.001)
            ok(!drones.length && beam.fade > 0, 'intercept')
            launch(me, bot, 100, true, 2)
            tick(12)
            proc(bot, bot, effectFor({ id: 46800 }))
            tick(4)
            ok(
              drones.every((d) => d.phase === 'return'),
              'stealth',
            )
            tick(100)
            ok(!drones.length, 'recall')
            launch(me, bot, 100, true, 2)
            bot.hp = 0
            tick()
            ok(!drones.length, 'KO')
          }
          return result
        }
        if (key === 'guided') {
          for (let i = 0; i < 60 && !shots().length; i++) tick()
          const s = shots()[0]
          ok(s && s.guided, 'no seeker ' + field.path)
          const dir = s.dir.clone()
          bot.p.x += 3
          tick(6)
          ok(s.dir.x > dir.x + 0.02, 'no turn')
          proc(bot, bot, effectFor({ id: 46800 }))
          tick()
          ok(!s.guided, 'lost lock')
          proc(me, bot, effectFor({ id: 46707 }))
          tick()
          ok(!s.guided && canTrack(me, bot), 'mark counter')
          return 'turn + break + mark'
        }
        const own = weapon.effect?.self
        const target = own ? me : bot
        for (let j = 0; j < 100 && !target.statuses.size; j++) tick()
        const desc = own ? field.status : field.enemyStatus
        ok(
          target.statuses.has(key === 'cloakShot' ? 'cloak' : key),
          'missing ' +
            JSON.stringify([field.weapon, field.path, hp - bot.hp, desc, weapon.effect, weapon.ammo]),
        )
        ok(desc.includes(weapon.effect.label),'effect name missing '+desc)
        if (own) {
          if (key === 'overdrive') ok(me.cap === cap * 2, 'capacity')
          else if (key === 'jump') ok(me.vy > 0 && !me.ground, 'jump')
          else if (key === 'shield') ok(me.mods.armor < guard, 'protection')
          else if (key === 'psy') ok(me.mods.boost > boost, 'psy')
          else if (key === 'blink') {
            tick(5)
            ok(me.p.distanceTo(initial) > 2, 'blink distance')
          } else if (key === 'repair') ok(me.hp > me.u.hp * 0.71, 'heal')
          else ok(me.stealth && !canTrack(bot, me) && me.mods.armor > 1, 'cloak')
          if (key === 'cloakShot') ok(shots().length || bot.hp < hp, 'lost attack')
          else if (weapon.utility) ok(!shots().length && weapon.ammo === 0 && bot.hp === hp, 'phantom')
          tick(Math.ceil((weapon.effect.time || 1) * 60) + 1)
          ok(!me.stealth && me.cap === cap && !me.statuses.size, 'expiration')
        } else {
          ok(bot.hp < hp, 'no real hit')
          if (key === 'reload')
            ok(
              bot.mods.reload.every((n) => n < 1),
              'reload',
            )
          if (key === 'disable') ok(bot.mods.speed < base, 'disable')
          if (key === 'break') ok(bot.mods.armor > armor, 'defense')
          if (key === 'reverse') ok(bot.reversed, 'reverse')
          if (key === 'mark') ok(bot.marked, 'mark')
          if (key === 'empty') {
            ok(bot.rack[1].cap && bot.rack.every((w) => !w.cap || (!w.ammo && w.timer > 0)), 'wipe')
            const last = bot.lastShot
            tick(120)
            ok(bot.mods.jammed && bot.lastShot === last && !bot.rack[1].ammo,'shooting or refilling during fault')
            tick(61)
            ok(!bot.mods.jammed && bot.lastShot === last,'fault release')
            tick(Math.ceil(bot.rack[1].refill * 60) + 5)
            ok(bot.rack[1].ammo > 0 || bot.lastShot > last, 'reload')
          }
          if (key === 'drain') ok(!bot.en && bot.depleted, 'boost')
          if (key === 'stun') ok(bot.stun > 0.4 && !bot.down, 'stun')
          if (key === 'slow') ok(bot.mods.speed < base, 'slow')
          if (key === 'root') {
            bot.stun = 0
            const pos = bot.p.clone()
            tick(10)
            ok(bot.rooted && !bot.stun && bot.p.distanceTo(pos) < 0.01, 'immobile')
          }
          if (key === 'pull') {
            tick(13)
            ok(bot.p.distanceTo(me.p) < 3, 'pull')
          }
        }
        return desc
      }, key)
      console.log(code, key, report)
      if (key === 'slow') await p.screenshot({ path: 'test-visual/effects-hit.png' })
      await p.tap('#pause')
      await p.tap('#panel button:last-child')
      await p.waitForSelector('#arenaTable:visible')
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
