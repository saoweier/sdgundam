const assert = require('node:assert/strict')
const path = require('node:path')
const { chromium } = require('playwright')
const dir = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const lib = {}
new Function('module', require('esbuild').buildSync({
  stdin: { contents: "export * from './progression.js'; export * from './catalog.js'", resolveDir: process.cwd() },
  platform: 'node', bundle: true, format: 'cjs', write: false,
}).outputFiles[0].text)(lib)
const { progress, storePrice, modifiers, skillRequirement, unlockText } = lib.exports
const passive = { id: 70520, hp: 50, name: '强化' }
const card = { rank: 'A', passives: [passive, { ...passive, name: '防御' }], hp: 100, defense: 130 }
for (const [total, level] of [[0,1],[299,1],[300,2],[799,2],[800,3],[1599,3],[1600,4],[6400,7],[9400,8],[999999,12]]) {
  assert.equal(progress(card, total).level, level)
}
assert.equal(unlockText(card, progress(card), progress(card, 1600)), '必杀技、强化、防御')
assert.match(skillRequirement(passive, 0, 1, 100, true, 2), /Lv.3/)
assert.match(skillRequirement(passive, 1, 1, 100, true, 3), /Lv.4/)
assert.match(skillRequirement(passive, 1, 80, 100, true, 4), /HP/)
assert.match(skillRequirement(passive, 1, 1, 50, true, 4), /SP/)
assert.equal(skillRequirement(passive, 1, 1, 100, true, 4), '')
assert.deepEqual(modifiers(card, 1, 100, true, 2), modifiers({...card,passives:[]},1,100,true))
assert.deepEqual(Array.from('CBAS', r => storePrice(r, true)), [3200,4800,6400,9600])

;(async () => {
  const b = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
  try {
    const p = await b.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true})
    const errors=[]
    p.on('pageerror', e=>errors.push(e.message))
    p.setDefaultTimeout(15000)
    await p.route('https://orbit.test/**',r=>r.fulfill({path:path.join(dir,new URL(r.request().url()).pathname.slice(1)||'index.html')}))
    await p.addInitScript(()=>{
      const key = 'orbitRush.collection.v1'
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({tickets:9,stats:{fszy1:[60,40]}}))
    })
    const save = () => p.evaluate(()=>JSON.parse(localStorage.getItem('orbitRush.collection.v1')))
    const shot = name => p.screenshot({path:'test-visual/gcoin-'+name+'.png'})
    const boot = async () => {
      await p.goto('https://orbit.test/')
      await p.waitForSelector('#boot',{state:'detached',timeout:60000})
      assert.match(await p.textContent('.serial span'), /Lv\.9/)
      if (await p.isVisible('#hangar')) {
        await shot('home')
        await p.setViewportSize({width:667,height:320})
        assert.ok(await p.evaluate(() => document.querySelector('.serial span').getBoundingClientRect().right <=
          document.querySelector('#details').getBoundingClientRect().left))
        await p.setViewportSize({width:844,height:390})
      }
      await p.tap('#drawOpen')
      await p.tap('#payGold')
    }
    await boot()
    assert.equal(await p.textContent('#gold'),'20,000')
    await shot('pool')
    await p.tap('#drawFive')
    assert.deepEqual(await p.locator('.costLine b').allTextContents(),['20,000 G币','−8,000 G币','12,000 G币'])
    assert.doesNotMatch(await p.innerText('#costPanel'), /扭蛋券/)
    await shot('confirm')
    await p.tap('#noDraw')
    assert.equal(await p.textContent('#gold'),'20,000')
    await p.tap('#drawFive')
    await p.tap('#yesDraw')
    await p.tap('#skipDraw')
    await p.tap('#finishDraw')
    const five = await save()
    assert.equal(five.gold,12000)
    assert.equal(five.xp.fszy1,16000)
    assert.equal(five.tickets,9)
    assert.equal(five.lastDraw.length,5)
    await p.tap('#drawOne')
    await p.tap('#yesDraw')
    await boot()
    const one = await save()
    assert.equal(one.gold,10400)
    assert.equal(one.owned.length,five.owned.length+1)
    await p.tap('#storeTab')
    await p.selectOption('#shopRank','S')
    assert.match(await p.textContent('#redeem'),/9,600 G币/)
    await p.tap('#redeem')
    await shot('store')
    await p.tap('#payTickets')
    assert.doesNotMatch(await p.textContent('#redeem'),/确认/)
    await p.tap('#payGold')
    await p.tap('#redeem')
    assert.equal((await save()).gold,10400)
    await p.tap('#redeem')
    const bought = await save()
    assert.equal(bought.gold,800)
    assert.equal(bought.tickets,9)
    assert.equal(bought.owned.length,one.owned.length+1)
    await boot()
    assert.equal(await p.textContent('#gold'),'800')
    assert.ok(await p.isDisabled('#drawOne'))
    assert.ok(await p.isDisabled('#drawFive'))
    await p.tap('#storeTab')
    await p.selectOption('#shopRank','B')
    assert.ok(await p.isDisabled('#redeem'))
    await p.tap('#myTab')
    await p.waitForFunction(() => !document.querySelector('#collection').innerText.includes('装配中'))
    await shot('room')
    assert.equal((await save()).xp.fszy1,16000)
    await p.evaluate(()=>{const key='orbitRush.collection.v1';const data=JSON.parse(localStorage.getItem(key));data.gold=0;localStorage.setItem(key,JSON.stringify(data))})
    await boot()
    assert.equal(await p.textContent('#gold'),'0')
    assert.deepEqual(errors,[])
    console.log('XP, level gates, save migration, G draws, shop, insufficient funds and reload OK')
  } finally { await b.close() }
})().catch(e=>{ console.error(e);process.exitCode=1 })
