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
    await p.click('#review')
    for (const [key, frame, n] of [
      ['boost_forward_02', 560, 'boost'],
      ['atk02_stay', 354, 'preview'],
      ['atk03_stay', 566, 'double'],
    ]) {
      await p.selectOption('#raw', key)
      await p.locator('.scrub input').fill(String(frame))
      await p.waitForTimeout(130)
      await shot(n)
    }
    await p.getByText('开火', { exact: true }).click()
    await p.locator('.scrub input').fill('371')
    await p.waitForTimeout(140)
    await shot('salvo')
    for (const [name, frame] of [
      ['副射', 526],
      ['必杀', 674],
    ]) {
      await p.locator('#clips button').filter({ hasText: name }).click()
      await p.locator('.scrub input').fill(String(frame))
      await p.waitForTimeout(160)
      await shot(name === '副射' ? 'shell' : 'cinema')
    }
    await p.click('#return')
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
    console.log('rack', await p.textContent('#weapons'))
    const icons = () =>
      p.locator('#weapons button:visible i').evaluateAll((nodes) => nodes.map((n) => n.dataset.icon))
    const fireIcon = () => p.locator('#fire i').getAttribute('data-icon')
    assert.deepEqual(await icons(), ['twin', 'beam', 'rail'])
    assert.equal(await fireIcon(), 'beam')
    await shot('icons')
    assert.equal(
      await p
        .locator('#weapons button')
        .nth(2)
        .textContent()
        .then((v) => v.trim()),
      '3磁轨炮4/4',
    )
    await p.keyboard.press('1')
    const switched = await tick(1)
    assert.equal(switched.weapon, '1')
    assert.equal(await fireIcon(), 'twin')
    await shot('icons-blade')
    assert.equal(switched.motion, 'swap01')
    await p.keyboard.press('q')
    assert.equal((await tick(1)).weapon, '2')
    assert.equal(await fireIcon(), 'beam')
    await p.keyboard.down('j')
    await p.keyboard.down('f')
    const first = await tick(8)
    assert.equal(first.fx, 'fxrs\\0152.zfx')
    assert.equal(first.tracer, 'txrs\\1467.txr')
    assert.equal(first.sfx, 'zsd')
    assert.equal(first.emitters, '1')
    console.log('start', first)
    await shot('start')
    console.log('trail', await tick(4))
    await shot('trail')
    const hit = await tick(6)
    assert.equal(hit.impact, 'unit')
    console.log('hit', hit.impact)
    await shot('impact')
    await p.keyboard.up('j')
    await p
      .locator('#weapons button')
      .nth(2)
      .evaluate((el) => el.click())
    await p.keyboard.down('j')
    let aux
    for (let i = 0; i < 45; i++) {
      aux = await tick(1)
      if (aux.kind === 'shell') break
    }
    console.log('aux', aux)
    assert.equal(aux.weapon, '3')
    assert.equal(aux.emitters, '2')
    assert.equal(aux.fx, 'fxrs\\0144.zfx')
    assert.equal(aux.body, 'txrs\\0661.txr')
    const hpBefore = Number((await p.textContent('#target b')).split('　').at(-1))
    await tick(6)
    await shot('round')
    await tick(25)
    await shot('detonate')
    const dealt = hpBefore - Number((await p.textContent('#target b')).split('　').at(-1))
    assert.equal(dealt, 0, 'Unled shells should miss a strafing target')
    await p.keyboard.up('f')
    await p.keyboard.down('f')
    await p.keyboard.press('2')
    for (let j = 0; j < 90; j++) {
      await tick(6)
      if ((await p.textContent('#ult span')) === '100%') break
    }
    console.log('charge', await p.textContent('#ult span'), await p.textContent('#target'))
    await p.keyboard.up('j')
    const enemyHP = async () => Number((await p.textContent('#target b')).split('　').at(-1))
    const before = await enemyHP()
    const enhanced = (await p.locator('#field').getAttribute('data-passives')).includes('70520')
    await p.keyboard.press('l')
    const stages = new Set()
    let sources = 0,
      pausedOnce = false
    for (let i = 0; i < 235; i++) {
      const ult = await tick(3)
      if (!ult.stage && ult.cast === 'ranged') continue
      if (!ult.stage) {
        console.log('result', ult.cast, ult.distance, ult.sp, ult.aimError)
        break
      }
      assert.equal(+ult.sp, 0)
      assert.equal(ult.passives, '')
      stages.add(ult.stage)
      if (!pausedOnce) {
        pausedOnce = true
        await shot('opening')
        await p.keyboard.press('Escape')
        const paused = await p.textContent('#cut span')
        await tick(65)
        assert.equal(await p.textContent('#cut span'), paused)
        await p
          .locator('#panel button')
          .first()
          .evaluate((el) => el.click())
      }
      if (i === 49) await shot('charge')
      if (+ult.sources > sources) {
        sources = +ult.sources
        if (sources === 5) await shot('ult')
      }
      if (i === 113) await shot('full')
      if (ult.stage === 'atk0_stay04' && +ult.sources === 5 && !stages.has('capture')) {
        await shot('salvo')
        stages.add('capture')
      }
    }
    console.log('stages', stages, sources)
    assert.equal(before - (await enemyHP()), Math.min(enhanced ? 6578 : 5720, before))
    stages.delete('capture')
    assert.equal(stages.size, 5)
    assert.equal(sources, 5)
    assert.equal(await p.textContent('#ult span'), '0%')
    assert.ok(await p.locator('#weapons').isVisible())
    await tick(7)
    console.log('audio', await p.evaluate(() => window.sounds), 'errors', errors)
    assert.ok((await p.evaluate(() => window.sounds.length)) >= 3)
    // Change to the highland map, move behind the raised cover, and exercise the wall sweep.
    const button = (sel) => p.locator(sel).evaluate((el) => el.click())
    await button('#pause')
    await button('#panel button:last-child')
    await button('#go')
    await button('#map')
    await p.waitForFunction(() => !document.querySelector('#stageSelect').disabled, null, { polling: 30 })
    await button('#stageGo')
    await p.keyboard.down('f')
    await p.keyboard.down('j')
    await p.keyboard.down('d')
    let wall = false
    for (let k = 0; k < 160; k++) {
      const st = await tick(3)
      if (st.impact === 'wall') {
        wall = true
        await shot('wall')
        break
      }
      if (k === 30) await p.keyboard.up('d')
      if (k === 42) await p.keyboard.down('a')
    }
    console.log('wall', wall)
    await p.keyboard.up('j')
    await p.keyboard.up('a')
    await p.keyboard.up('d')
    assert.ok(wall)
    const hp = await p.textContent('#target b')
    await tick(14)
    assert.equal(await p.textContent('#target b'), hp)
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
