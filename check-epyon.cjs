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
              '  window.testBattle={me,formButton,rivals,keys,actions,clean,reset,equip,follow,refresh,step:update};state.update=()=>{};return state\n}',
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
      const start = (slot, d, stun = 30) => {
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
          start(0, 1.65, hold ? 0.4 : 30)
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
        ok(!me.striking && !me.swing.nextPart && !bot.stagger, 'timeout')
        start(0, 1.6)
        actions.add('fire')
        tick(1, fps)
        bot.p.x += 5
        tick(fps + 2, fps)
        ok(!bot.stagger && bot.hp === bot.u.hp, 'dodge')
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
      start(0, 1.62)
      actions.add('fire')
      tick(18)
      ok(bot.stagger === 125, 'first')
      equip(1)
      tick(12)
      actions.add('fire')
      tick(20)
      ok(bot.stagger === 155 && !bot.en, 'mixed combo ' + bot.stagger)
      tick(85)
      ok(!bot.stagger, 'stale meter')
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
