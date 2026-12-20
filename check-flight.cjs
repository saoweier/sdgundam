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
              '  window.testBattle={me,bot,step,groundAt,sky,motion,bounds,follow,reset,hud,animateUnit};state.update=()=>{};return state\n}',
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
    for (const index of [10, 3, 8, 9]) {
      await p.selectOption('[name=map]', String(index))
      await p.selectOption('#selfPick', 'fszy1')
      await p.selectOption('#rivalPick', 'fengling1')
      await p.tap('#roomAction')
      await p.waitForSelector('#unready:visible', { timeout: 60000 })
      await p.tap('#roomAction')
      await p.waitForFunction(
        (i) =>
          window.testBattle?.me.model.asset.id === 'fszy1' &&
          document.querySelector('#field').dataset.map === String(i),
        index,
        { timeout: 60000 },
      )
      const result = await p.evaluate(() => {
        const { me, bot, step, groundAt, sky, motion, bounds, follow, reset, hud, animateUnit } = testBattle
        let best = null,
          skipped = []
        const r = me.model.body.radius
        for (let x = -bounds[0] + 8; x < bounds[0] - 8; x += 1)
          for (let z = -bounds[1] + 6; z < bounds[1] - 6; z += 1) {
            const roof = groundAt(x, z)
            if (roof < 16 || (best && roof <= best.roof) || !motion.clear(x, z, roof, r)) continue
            // Require a landing pad, not a single peak that drops away under braking.
            if ([-0.5,0.25,0.5,0.75,1].some(dx => Math.abs(groundAt(x+dx,z)-roof) >= 0.8)) continue
            const y = groundAt(x - 6, z)
            if (y > roof - 12 || !motion.clear(x - 6, z, y, r)) continue
            let clear = true
            for (let i = 0; i <= 24; i++) if (groundAt(x - 6 + i * 0.25, z) > roof + 0.5) clear = false
            if (clear) {
              const cap = motion.overhead({ ...me, p: me.p.clone().set(x - 6, y, z) })
              if (cap < roof + 2.5) {
                skipped.push({ x, z, roof, cap })
                continue
              }
              best = { x, z, roof, y }
            }
          }
        if (!best) throw Error('No high deck')
        reset()
        const { x, z, roof, y } = best
        me.p.set(x - 6, y, z)
        bot.p.set(x, groundAt(x, z - 15), z - 15)
        const v = me.speed.clone().set(0, 0, 0)
        let top = y
        for (let j = 0; j < 350 && me.p.y < roof + 2.5; j++) {
          step(me, v, 1 / 60, false, 1)
          top = Math.max(me.p.y, top)
        }
        const fuel = me.en
        for (let j = 0; j < 100 && me.p.x < x - 0.1; j++) step(me, v.set(1, 0, 0), 1 / 60, true, 0)
        for (let j = 0; j < 100 && !me.ground; j++) step(me, v.set(0, 0, 0), 1 / 60, false, 0)
        animateUnit(me, bot, 0)
        animateUnit(bot, me, 0)
        for (let i = 0; i < 45; i++) follow(0.05)
        hud()
        return {
          ...best,
          skipped: skipped.slice(-2),
          top,
          sky,
          fuel,
          expected: groundAt(me.p.x, me.p.z),
          landed: me.p.y,
          dx: me.p.x - x,
          ground: me.ground,
        }
      })
      console.log(index, result)
      assert.ok(result.top > result.roof && result.fuel > 0)
      assert.ok(
        result.ground &&
          Math.abs(result.dx) < 1 &&
          Math.abs(result.landed - result.expected) < 0.01 &&
          result.landed > result.roof - 1,
      )
      await p.screenshot({ path: 'test-visual/high-deck-' + index + '.png' })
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
