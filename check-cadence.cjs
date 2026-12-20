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
              '  window.testBattle={setScore(n){blue=n},me,bot,record,blocks,projectiles,blocked,center,keys,actions,clean,reset,equip,follow,refresh,stagger,step:update};state.update=()=>{};return state\n}',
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
    await p.tap('#details')
    assert.match(await p.innerText('#spec'), /连射间隔 1\.000 秒/)
    await p.locator('#spec').evaluate((e) => (e.scrollTop = e.scrollHeight))
    await p.screenshot({ path: 'test-visual/timing-details.png' })
    await p.tap('#panel button:last-child')
    await p.tap('#go')
    await p.tap('#cpuRoom')
    for (const code of ['fszy1', 'kexi1', 'baixue1', 'meisa1', 'mina1', 'gutie1', '3239', 'gutie3', 'fszy3', 'arbani1', 'jd02', 'bbts3']) {
      await p.selectOption('#selfPick', code)
      await p.selectOption('#rivalPick', 'fengling1')
      await p.tap('#roomAction')
      await p.waitForSelector('#unready:visible')
      await p.tap('#roomAction')
      await p.waitForFunction((code) => window.testBattle?.me.model.asset.id === code, code)
      const report = await p.evaluate((code) => {
        const { me, bot, record, keys, actions, clean, reset, equip, follow, refresh, stagger, step } =
          testBattle
        const ok = (x, why) => {
          if (!x) throw Error(code + ' ' + why)
        }
        const tick = (n = 1, fps = 60) => {
          for (let j = 0; j < n; j++) step(1 / fps)
        }
        const place = (slot, d = 1.45) => {
          clean()
          reset()
          equip(slot)
          bot.p.copy(me.p)
          bot.p.z -= d
          bot.stun = bot.lockTime = 60
          me.sp = 0
          refresh(me, true)
          follow(0.02)
        }
        if (code === 'jd02') ok(me.rack[1].sequence[0].key === 'btk01_stay' && !me.rack[1].sequence[0].shots, 'wrong plasma attack')
        if (code === 'bbts3') ok(me.rack[2].sequence[0].key === 'atk04_stay', 'missing anchor attack')
        const times = {}
        const { blocks, projectiles, blocked, center } = testBattle
        if (code === 'fszy1') {
          // Isolate the old score-triggered event. Two former impact cycles
          // must pass without damage when the enemy cannot attack.
          place(1,12)
          testBattle.setScore(1)
          const fullHP = me.hp
          tick(480)
          ok(me.hp === fullHP && record.taken === 0, 'unattributed damage after scoring')
          testBattle.setScore(0)
          const shoot = (slot, cover) => {
            place(slot, 12)
            tick(15)
            const start = bot.hp
            if (cover) blocks.push(cover)
            follow(1/60)
            const green = document.querySelector('#sight').classList.contains('guided')
            ok(document.querySelector('#field').dataset.tracking==='locked','lost tracking at cover')
            const first = me.rack[slot].sequence[0].first
            actions.add('fire')
            tick(1 + Math.round(first * 60))
            const shots = projectiles.filter(s => !s.enemy)
            const muzzles = me.model.discharge(slot === 2, slot, me.rack[slot].sequence[0].key).points
            const hidden = blocked(center(me), center(bot))
            const obstructed = shots.filter(s => s.surface).length
            const from = center(me).toArray()
            const pts = muzzles.map(v => v.toArray())
            tick(26)
            if (cover) blocks.pop()
            return { pts, from, hidden, obstructed, green, damage: start - bot.hp, count: shots.length }
          }
          const clear = shoot(1)
          const [cx, cy, cz] = clear.from
          const [mx] = clear.pts[0]
          const side = Math.sign(mx - cx)
          const z = cz - 1.5
          const wall = { x: cx, z, w: 4, d: 0.15, h: cy + 2 }
          const peek = shoot(1, { ...wall, x: cx - side * (2 - Math.abs(mx - cx) * 0.42) })
          const covered = shoot(1, wall)
          const pair = shoot(2)
          const partial = shoot(2, { ...wall, x: cx + 2 })
          const opposite = shoot(2, { ...wall, x: cx - 2 })
          const cases = [clear, peek, covered, pair, partial, opposite]
          for (const c of cases) ok(c.green === (c.damage > 0), 'green frame vs impact ' + JSON.stringify(c))
          times.cover = cases.map(s => [s.green,s.damage])
          ok(clear.damage > 0 && Math.abs(mx - cx) > 0.15, 'missing rifle socket ' + JSON.stringify(clear))
          ok(peek.hidden && peek.damage === clear.damage, 'side peek ' + JSON.stringify(peek))
          ok(!covered.damage, 'through wall ' + JSON.stringify(covered))
          ok(
            pair.count === 2 && pair.damage > 0 && partial.damage === pair.damage && opposite.damage === pair.damage,
            'barrels ' + JSON.stringify([pair, partial, opposite]),
          )
        }
        for (const slot of [0, 1, 2]) {
          const w = me.rack[slot]
          if (!me.u.card.gear[slot] || w.utility) continue
          if (w.melee) {
            place(slot)
            actions.add('fire')
            const hp = bot.hp
            tick()
            const s = me.swing
            ok(s, 'no swing')
            let count = 0
            while (hp === bot.hp && count < 90) {
              tick()
              count++
            }
            ok(
              Math.abs(count - Math.ceil((s.hits[0] + (s.approach || 0)) * 60 - 1e-6)) <= 1,
              'first hit ' + count + ' expected ' + (s.hits[0]+(s.approach||0)) * 60,
            )
            const staggered = bot.stagger
            const after = bot.hp
            equip(1)
            while (me.striking && count < 90) {
              tick()
              count++
            }
            ok(count === Math.ceil((s.cancel + (s.approach || 0)) * 60 - 1e-6), 'release ' + count + ' expected ' + (s.cancel + (s.approach || 0)) * 60)
            ok(after === bot.hp, 'extra contact after switching')
            times[slot + 1] = [Math.ceil((s.hits[0] + (s.approach || 0)) * 60 - 1e-6), count]
            if (slot === 0 && code === 'mina1') {
              equip(2)
              actions.add('fire')
              tick(36)
              ok(me.strikeSlot === 2 && me.swing.nextPart === 7 && bot.stagger === 480, '1+3 seven hits')
              place(2)
              const chain = []
              for (let i = 0; i < 125; i++) {
                if ([0, 22, 49].includes(i)) actions.add('fire')
                tick()
                const key = me.model.root.userData.motion
                if (key.startsWith('atk02_stay0') && chain.at(-1) !== key) chain.push(key)
                ok(me.rack[2].ammo === 0, 'extra cartridge')
              }
              ok(chain.join() === 'atk02_stay01,atk02_stay02,atk02_stay03', 'combo ' + chain)
              ok(bot.stagger === 640, 'contact markers ' + bot.stagger)
              times.combo = chain
              actions.add('fire')
              tick(8)
              ok(!me.striking, 'free opener')
              place(2)
              actions.add('fire')
              tick(64)
              actions.add('fire')
              tick(5)
              ok(!me.striking, 'expired follow-up')
              place(2)
              actions.add('fire')
              tick(25)
              equip(1)
              equip(2)
              actions.add('fire')
              tick(40)
              ok(!me.striking && me.swing.combo === 0, 'swap reopened chain')
            }
            if (slot === 0 && code === 'kexi1') {
              equip(2)
              actions.add('fire')
              tick(12)
              ok(me.strikeSlot === 2 && bot.hp < after && (bot.down || bot.stagger > staggered), '1+3')
            }
            place(slot)
            const full = bot.hp
            actions.add('fire')
            tick()
            const contactHP = bot.hp
            equip(1)
            tick(50)
            ok(w.cap ? contactHP < full : contactHP === full, 'opener timing')
            ok(bot.hp === contactHP, 'phantom hit after switch')
            if (slot === 0 && code === 'fszy1') {
              place(0)
              keys.add('KeyJ')
              tick(34)
              ok(me.swing.combo === 1, 'second swing')
              keys.clear()
              tick(36)
              ok(me.striking === 0, 'uncancelled recovery')
              place(0)
              actions.add('fire')
              tick(20)
              const dashes = record.dashes
              actions.add('boost')
              keys.add('KeyD')
              tick(3)
              ok(!me.striking && record.dashes === dashes + 1 && me.dash > 0, 'buffered side dash')
              place(0)
              actions.add('fire')
              tick(20)
              equip(1)
              actions.add('fire')
              tick(20)
              ok(me.rack[1].ammo === 9, 'cancel to gun')
              place(0)
              actions.add('fire')
              tick(20)
              equip(1)
              equip(0)
              actions.add('fire')
              tick(4)
              ok(me.swing.combo === 0 && me.swing.nextPart === 0 && !me.swing.cut, 'cancel into new swing')
              place(0)
              actions.add('fire')
              tick(11)
              const untouched = bot.hp
              actions.add('boost')
              me.en = 0
              tick(2)
              ok(me.striking > 0 && bot.hp === untouched, 'no free boost with depleted gauge')
            }
            continue
          }
          if (w.sequence[0].shots) {
            const {shots, interval} = w.sequence[0]
            for (const fps of [15, 30, 60, 120]) {
              place(slot,17)
              const gun = me.rack[slot], log = []
              gun.stagger = 0
              actions.add('fire')
              for (let j=0;j<Math.ceil((interval+0.1)*fps);j++) {
                const before = record.shots
                tick(1,fps)
                for (let k=before;k<record.shots;k++) log.push(j)
              }
              ok(log.length === shots.length, 'tap count ' + slot + ' ' + log + ' @' + fps)
              ok(log.every((f,i) => Math.abs(f-shots[i]*fps)<1.001),'tap rhythm '+log)
              if (gun.full && gun.refill > interval+0.2 || gun.full && gun.cap > shots.length)
                ok(gun.ammo === gun.cap - (gun.grouped ? 1 : shots.length),'tap charge '+gun.ammo)
              if (fps===60) times[slot+1] = log
            }
            for (const cancel of ['swap','stagger']) {
              place(slot,17)
              const before = record.shots
              actions.add('fire')
              tick(Math.round(shots[0]*60)+1)
              if (cancel === 'swap') equip(slot === 1 ? 0 : 1)
              else stagger(me,350,true)
              tick(Math.ceil(interval*60)+2)
              ok(record.shots === before+1, cancel+' did not interrupt remaining cues')
            }
            if (w.cap >= shots.length * 2) {
              place(slot,17)
              const log = []
              keys.add('KeyJ')
              for (let j=0;j<Math.round(interval*120);j++) {
                const before = record.shots
                tick()
                if (record.shots > before) log.push(j)
              }
              keys.delete('KeyJ')
              ok(log.length === shots.length*2 && log[shots.length]-log[0] === Math.round(interval*60), 'hold '+log)
            }
            continue
          }
          for (const fps of [60, 30, 120]) {
            place(slot, 17)
            const gun = me.rack[slot],
              log = []
            // Isolate the clock from the target's knockdown invulnerability.
            gun.stagger = 0
            keys.add('KeyJ')
            for (let j = 0; j < fps * 8 && log.length < Math.min(4, gun.cap || 4); j++) {
              const before = record.shots
              tick(1, fps)
              if (before < record.shots) log.push(j)
            }
            ok(log.length === Math.min(4, gun.cap || 4), 'missing shot ' + slot + ' ' + log)
            ok(Math.abs(log[0] - gun.sequence[0].first * fps) < 1.01, 'startup ' + log)
            for (let j = 1; j < log.length; j++)
              ok(
                Math.abs(log[j] - log[0] - j * gun.delay * fps) < 1.01,
                'cadence ' + slot + ' ' + log + ' @' + fps + ' expected ' + gun.delay,
              )
            if (fps === 60) times[slot + 1] = log
          }
          place(slot, 17)
          const ammo = me.rack[slot].ammo
          actions.add('fire')
          tick()
          equip(slot === 1 ? 0 : 1)
          tick(45)
          ok(me.rack[slot].ammo === ammo, 'swap did not stop windup')
          place(slot, 17)
          actions.add('fire')
          tick()
          stagger(me, 350, true)
          tick(45)
          ok(me.rack[slot].ammo === ammo, 'stun did not stop windup')
        }
        if (code === 'fszy1') {
          place(1, 17)
          actions.add('fire')
          tick(14)
          ok(me.rack[1].ammo === 9, 'tap')
          equip(2)
          actions.add('fire')
          tick(32)
          ok(me.rack[2].ammo === 3 && me.rack[1].cd > 0, 'independent cooldown')
          equip(1)
          tick(5)
          ok(me.rack[1].ammo === 9, 'switch reset')
          // Mash the trigger across a full cycle. Neither tapping nor switching
          // back from the other slot may bypass or double-charge the wind-up.
          place(1, 17)
          const taps = []
          for (let i = 0; i < 140; i++) {
            if (!(i % 4)) actions.add('fire')
            const before = record.shots
            tick()
            if (record.shots !== before) taps.push(i)
          }
          ok(taps.join(',') === '13,73,133', 'repeated taps ' + taps)
          place(1, 17)
          // Cap SP to prevent hits refreshing the injected attack speed.
          me.sp = 100
          refresh(me, true)
          me.mods.rate = 1.25
          keys.add('KeyJ')
          const boosted = []
          for (let i = 0; i < 115; i++) {
            const before = record.shots
            tick()
            if (record.shots !== before) boosted.push(i)
          }
          ok(boosted.join(',') === '11,59,107', 'rate buff ' + boosted)
        }
        clean()
        return times
      }, code)
      console.log(code, report)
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
