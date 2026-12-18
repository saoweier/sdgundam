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
              '  window.testBattle={me,bot,stagger,reset,step:update};state.update=()=>{};return state\n}',
            ),
          }))
        },
      },
    ],
  })
  assert.ok(outputFiles[0].text.includes('testBattle'))
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 1000, height: 478 }, hasTouch: true, isMobile: true })
    const errors = []
    p.on('console', m => { if (m.type() === 'log') console.log(m.text().slice(0,1400)) })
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
    for (const code of ['fszy1','bani1']) {
      await p.selectOption('#selfPick', code)
      await p.selectOption('#rivalPick', 'fengling1')
      await p.tap('#roomAction')
      await p.waitForSelector('#unready:visible')
      await p.tap('#roomAction')
      await p.waitForFunction((code) => window.testBattle?.me.model.asset.id === code, code)
      const step = (n) => p.evaluate(n => {
        for (let i = 0; i < n; i++) testBattle.step(1/60)
        return testBattle.me.u.card.code
      }, n)
      await step(2)
      if (code === 'fszy1') {
        for (const side of ['bot','me']) {
          await p.evaluate(() => {
            const {me, bot, reset} = testBattle
            reset()
            me.p.z = 5
            bot.p.z = -5
            bot.cd = bot.specialWait = bot.evade = 15
            bot.u.speed = 0
          })
          await step(45)
          await p.waitForTimeout(170)
          const frame = async tag => {
            await p.screenshot({path:'test-visual/hud-' + side + '-' + tag + '.png'})
          }
          await frame('lock')
          await p.evaluate(side => testBattle.stagger(testBattle[side],1000,true),side)
          const inspect = async () => p.evaluate(side => {
            const unit = testBattle[side]
            const mesh = unit.model.root.children.find(c=>c.isSkinnedMesh && Array.isArray(c.material))
            const target = document.querySelector('#target')
            return {
              motion:unit.model.root.userData.motion,
              alpha:mesh.material[0].opacity,
              original:mesh.material[0]===unit.model.asset.surfaces[0],
              hidden:target.hidden, down:unit.down, safe:unit.protected,
              lockout:document.querySelector('#lockout').hidden,
              notice:document.querySelector('#notice').innerText,
            }
          },side)
          await step(24)
          const bright = await inspect()
          assert.ok(bright.down && bright.safe && bright.lockout && bright.alpha>0.9)
          assert.doesNotMatch(bright.notice,/倒地|击倒|无敌/)
          assert.match(bright.motion,/knockdown/)
          if (side==='bot') assert.ok(bright.hidden)
          await frame('down')
          await step(12)
          const dim = await inspect()
          assert.ok(dim.alpha < 0.2 && !dim.original)
          await frame('flash')
          await step(72)
          const rising = await inspect()
          assert.ok(!rising.down && rising.safe && rising.alpha<0.2 && rising.lockout)
          await step(26)
          const recovered = await inspect()
          console.log(side,bright.motion,'blink',bright.alpha,dim.alpha,rising.alpha,recovered.alpha)
          assert.ok(!recovered.safe && recovered.original && !recovered.hidden)
          await frame('up')
        }
        await p.evaluate(()=>testBattle.reset())
        await step(2)
      }
      const target = await p.evaluate(() => testBattle.me.u.card.other)
      await p.tap('#transform')
      assert.equal(await step(19), target)
      for (const victim of ['me', 'bot']) {
        const result = await p.evaluate(victim => {
          const {me, bot, step} = testBattle
          testBattle[victim].hp = 0
          step(0.016)
          for (let i=0;i<36;i++) step(0.039)
          const button = document.querySelector('#transform')
          return [me.u.card.code, me.hp > 0 && bot.hp > 0, button.hidden, button.disabled, button.innerText]
        }, victim)
        console.log('respawn',code,victim,result)
        assert.deepEqual(result, [code, true, false, false, '变形'])
        await p.tap('#transform')
        assert.equal(await step(19), target)
      }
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
