const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    require('node:fs').mkdirSync('test-visual', { recursive: true })
    const p = await b.newPage({ viewport: { width: 1080, height: 600 }, hasTouch: true })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (e) => {
      if (e.type() === 'error') console.log('ERR', e.text().slice(0, 400))
    })
    await p.addInitScript(() => {
      // Combat fixtures exercise both unlocked passives and the ultimate.
      localStorage.setItem('orbitRush.collection.v1', JSON.stringify({ xp: {fszy1:1600, fengling1:1600, kexi1:1600} }))
      const raf = window.requestAnimationFrame.bind(window)
      window.next = []
      window.requestAnimationFrame = (fn) => (window.frozen ? window.next.push(fn) : raf(fn))
      window.sounds = []
      const orig = AudioContext.prototype.decodeAudioData
      AudioContext.prototype.decodeAudioData = function (bytes) {
        return orig.call(this, bytes).then((buffer) => {
          window.sounds.push(buffer.duration)
          return buffer
        })
      }
    })
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    const shot = async (name) => p.screenshot({ path: 'test-visual/local-fx-' + name + '.png' })
    await p.click('#go')
    await p.click('#stageGo')
    await p.evaluate(() => {
      window.frozen = true
      window.testTime = performance.now()
    })
    await p.waitForFunction(() => window.next.length > 0, null, { polling: 30, timeout: 10000 })
    await p.evaluate(() => {
      window.testTime = performance.now()
    })
    const tick = async (n) =>
      p.evaluate((n) => {
        for (let i = 0; i < n; i++) window.next.splice(0).forEach((cb) => cb((window.testTime += 1000 / 60)))
        return { ...document.querySelector('#field').dataset }
      }, n)
    const restart = async () => {
      for (const sel of ['#pause', '#panel button:last-child', '#go', '#stageGo'])
        await p.locator(sel).evaluate((el) => el.click())
      await tick(2)
    }
    const until = async (pred, count = 130) => {
      let state
      for (let i = 0; i < count; i++) {
        state = await tick(3)
        if (pred(state)) return state
      }
      throw Error(JSON.stringify(state))
    }
    assert.equal((await tick(1)).passives, '')
    assert.equal(await p.locator('#perks .on').count(), 0)
    await p.waitForFunction(() => document.querySelectorAll('#skillKeys canvas').length === 2, null, { polling: 50, timeout: 5000 })
    assert.deepEqual(await p.locator('#skillKeys canvas').evaluateAll(nodes => nodes.map(c => +c.dataset.badge)), [11, 213])
    await shot('sp-empty')
    await p.keyboard.down('w')
    await p.keyboard.down('Shift')
    await until((s) => +s.distance < 8)
    await p.keyboard.press('k')
    await p.keyboard.up('Shift')
    await p.keyboard.up('w')
    const target = await until((s) => +s.enemyStun > 0.35, 16)
    await shot('contact')
    console.log('enemy', target.enemyMotion, target.enemyStun)
    assert.equal(target.enemyMotion, 'hurt_melee')
    assert.equal((await tick(14)).foe, target.foe)
    await shot('stagger')
    assert.equal((await tick(20)).enemyStun, '0.000')
    await restart()
    await p.keyboard.down('f')
    await p.keyboard.down('w')
    await p.keyboard.down('Shift')
    await until((s) => +s.distance < 4)
    await p.keyboard.up('Shift')
    const self = await until((s) => +s.stun > 0.35)
    console.log('self', self.motion, self.stun)
    await p.keyboard.press('3')
    await p.keyboard.down('j')
    await p.keyboard.down('Space')
    await p.keyboard.down('Shift')
    const locked = await tick(12)
    assert.equal(locked.motion, 'hurt_melee')
    assert.equal(locked.location, self.location)
    assert.equal(locked.weapon, '2')
    assert.ok(!locked.kind)
    await shot('locked')
    for (const k of ['j', 'w', 'Shift', 'Space', 'f']) await p.keyboard.up(k)
    await restart()
    const first = await until((s) => +s.sp >= 100 / 3, 250)
    assert.equal(first.passives, '70222')
    await shot('sp-one')
    const half = await until((s) => +s.sp >= 44, 160)
    assert.equal(half.passives, '70222')
    const active = await until((s) => s.passives.includes('70520'), 310)
    assert.ok(+active.sp >= 200 / 3)
    console.log('skills', active.passives, await p.textContent('#life b'))
    assert.ok(await p.isVisible('#radar'))
    assert.ok(active.skillEffects.includes('0375.zfx'))
    assert.equal(await p.locator('#perkAlert').isVisible(), true)
    await tick(12)
    await shot('skills')
    await p.keyboard.down('Shift')
    await p.keyboard.down('d')
    await tick(18)
    await shot('skillboost')
    await p.keyboard.up('d')
    await p.keyboard.up('Shift')
    await tick(102)
    assert.equal(await p.locator('#perkAlert').isVisible(), false)
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
