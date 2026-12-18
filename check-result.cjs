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
        name: 'finish-round',
        setup(build) {
          build.onLoad({ filter: /battle\.js$/ }, (x) => ({
            contents: read(x.path).replace(
              '  return state\n}',
              '  window.testCharge = () => { me.sp=100;refresh(me,true);hud();if(me.level===1){actions.add("ult");update(0)}return [me.level,!!casting,me.sp] };window.testBattle = (k,d) => { blue=k*modeRules.kill; red=d*modeRules.loss; remaining=0; Object.assign(record, { damage: 42608, taken: 21450, hits: 21, shots: 34, dashes: 18 }); update(0); conclude(1) };state.update=()=>{};return state\n}',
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
    const save = () => p.evaluate(() => JSON.parse(localStorage.getItem('orbitRush.collection.v1')))
    const shot = async name => p.screenshot({ path: 'test-visual/result-' + name + '.png' })
    let tickets = 12, earnedXP = 0
    for (const [mode,k,d,key,title] of [
      ['points',3,1,'win','胜利'], ['stock',0,2,'loss','战败'],
      ['points',0,0,'draw','平局'], ['duel',3,2,'level','胜利'],
      ['points',3,1,'veteran','胜利'], ['points',3,1,'ace','胜利'], ['points',3,1,'max-skills','胜利'],
    ]) {
      await p.selectOption('[name=mode]', mode)
      await p.selectOption('#selfPick','fszy1')
      await p.selectOption('#rivalPick','fengling1')
      await p.tap('#roomAction')
      await p.waitForSelector('#unready:visible')
      await p.tap('#roomAction')
      await p.waitForSelector('#game:visible')
      const level = 1 + [300,800,1600].filter(n => earnedXP >= n).length
      assert.deepEqual(await p.evaluate(() => window.testCharge()), [level,false,100])
      assert.equal(await p.locator('#ult.levelLocked').count(), Number(level === 1))
      assert.equal(await p.locator('#skillKeys .levelLocked').count(), Math.min(2, 4-level))
      earnedXP += title === '胜利' ? 300 : 200
      await p.evaluate(([k,d]) => window.testBattle(k,d), [k,d])
      await p.waitForSelector('.battleResult:visible')
      await p.waitForTimeout(key === 'level' ? 1800 : 1100)
      await shot(key)
      const rec = await p.evaluate(() => JSON.parse(localStorage.getItem('orbitRush.rounds'))[0])
      console.log(key,rec.score,rec.kills,rec.deaths)
      assert.equal(await p.textContent('#panel h2'),title)
      assert.equal(rec.kills,k)
      assert.equal(rec.deaths,d)
      assert.equal(await p.locator('.levelStamp').count(), Number(key === 'level' || key === 'win' || key === 'ace'))
      tickets += title === '胜利' ? 2 : 1
      assert.equal((await save()).tickets,tickets)
      if (key === 'win') {
        for (const [width,height] of [[667,320],[844,390],[390,844],[1366,768],[1000,478]]) {
          await p.setViewportSize({width,height})
          await p.waitForTimeout(150)
          await shot(String(width))
        }
      }
      if (key === 'loss') await p.keyboard.press('Escape')
      else await p.tap('#panel button')
      await p.waitForSelector('#arenaTable:visible')
    }
    assert.deepEqual((await save()).stats.fszy1,[7,5])
    assert.equal((await save()).xp.fszy1,1900)
    assert.equal((await save()).gold,2400)
    assert.deepEqual(errors,[])
    console.log('settlement OK')
  } finally { await b.close() }
})().catch(e => { console.error(e); process.exitCode = 1 })
