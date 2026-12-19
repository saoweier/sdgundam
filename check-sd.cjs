const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('fs'),
  es = require('esbuild')
const dir = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      resolveDir: process.cwd(),
      contents:
        "export {applyReference} from './reference.js'; export {rules} from './room-rules.js';export {weaponSpec,modifiers} from './catalog.js';export {kitOK,fitted,fitSkill,parts,chips} from './workshop.js'",
    },
    platform: 'node',
    bundle: true,
    format: 'cjs',
    write: false,
  }).outputFiles[0].text,
)(mod)
const { applyReference, rules, weaponSpec, modifiers, kitOK, fitted, fitSkill, parts, chips } = mod.exports
for (const bad of [null, 0, '', '5000', '0700', '0160', '1106', '11111', '__proto__'])
  assert.equal(kitOK(bad), false)
const m = JSON.parse(require('zlib').gunzipSync(fs.readFileSync(dir + '/hangar.bin')))
const catalog = new Map()
for (const c of m.rows) if (!catalog.has(c.code)) catalog.set(c.code, c)
catalog.byId = new Map(m.rows.map((c) => [c.id, c]))
const sourceGear = structuredClone(m.rows.map(c=>c.gear))
applyReference(catalog)
assert.deepEqual(m.rows.map(c=>c.gear),sourceGear)
const grades = { S: 0, A: 0, B: 0, C: 0 }
let matched = 0,
  local = 0,
  armed = 0
for (const n of m.names) {
  const c = catalog.get(n)
  grades[c.rank]++
  const base = fitted(c, {})
  assert.equal(base.hp, c.hp)
  for (const [i, part] of parts.entries()) {
    for (const [j, chip] of chips.entries()) {
      const code = String(i) + j + '15'
      assert.ok(kitOK(code))
      const u = fitted(c, {}, code)
      assert.equal(u.hp, Math.round(base.hp * part[2]))
      assert.equal(u.speed, base.speed * part[3])
      assert.equal(u.boost, Math.round(base.boost * part[4]))
      for (const sp of [0, 33, 100 / 3, 100, 0]) {
        const mods = modifiers(c, c.hp, sp)
        const expected = mods[chip.mod]
        fitSkill(u, mods, sp)
        const active = j > 0 && sp >= 100 / 3
        assert.equal(mods.active.includes(chip), active)
        if (j) assert.equal(mods[chip.mod], active ? expected * chip.rate : expected)
      }
    }
  }
  if (c.reference) matched++
  else local++
}
for (const c of m.rows)
  for (const [i, g] of c.gear.entries()) {
    const spec = weaponSpec(g, i)
    assert.ok(Number.isFinite(spec.path.speed) && Number.isFinite(spec.delay) && spec.delay > 0)
    if (i<3 && g) armed++
  }
assert.deepEqual(grades, { S: 147, A: 143, B: 94, C: 89 })
console.log('units', matched, local, 'V5.3 weapon slots', armed)
const pts = rules('points', 90, 'C', 'S'),
  stock = rules('stock', 180, 'S', 'C')
assert.equal(pts.kill, 5)
assert.equal(pts.loss, 2)
assert.equal(pts.end(100, 200), false)
assert.deepEqual(stock.mine, [1, 0.4])
assert.deepEqual(stock.theirs, [1, 1, 1, 0.5])
assert.equal(stock.end(3, 1), false)
assert.equal(stock.end(4, 1), true)
assert.equal(stock.end(3, 2), true)
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.route('https://orbit.test/**', (r) =>
      r.fulfill({ path: path.resolve(dir, new URL(r.request().url()).pathname.slice(1) || 'index.html') }),
    )
    await p.goto('https://orbit.test/')
    await p.waitForSelector('#boot', { state: 'detached' })
    await p.tap('#import')
    for (const [grade, count] of Object.entries(grades)) {
      await p.selectOption('#libRank', grade)
      assert.equal(await p.locator('#codes option').count(), count)
    }
    await p.tap('#dismiss')
    await p.tap('#drawOpen')
    await p.waitForTimeout(400)
    console.log(errors, await p.locator('#boxPreview button').count())
    await p.screenshot({ path: 'test-visual/sd-first.png' })
    await p.locator('#boxPreview').scrollIntoViewIfNeeded()
    await p.waitForSelector('#boxPreview img[src]', { timeout: 3000 })
    const capture = (name) => p.screenshot({ path: 'test-visual/sd-' + name + '.png' })
    await capture('gacha')
    const codes = () => p.locator('#boxPreview button').evaluateAll((a) => a.map((x) => x.dataset.unit))
    const initial = await codes()
    assert.equal(initial.length, 6)
    await p.tap('#nextBox')
    const next = await codes()
    assert.notDeepEqual(next, initial)
    const count = await p.locator('#boxPreview button:disabled').count()
    await p.tap('#drawOne')
    assert.deepEqual(await p.locator('.costLine b').allTextContents(), ['12 张','−1 张','11 张'])
    await p.tap('#noDraw')
    assert.equal(await p.textContent('#tickets'), '12')
    assert.equal(await p.locator('#drawResults button').count(), 0)
    await p.tap('#drawOne')
    await p.evaluate(() => {
      document.querySelector('#yesDraw').click()
      document.querySelector('#yesDraw').click()
    })
    await p.waitForSelector('#openEgg', { timeout: 16000 })
    const savedDraw = () => p.evaluate(() => JSON.parse(localStorage.getItem('orbitRush.collection.v1')))
    const pending = await savedDraw()
    assert.equal(pending.tickets, 11)
    assert.equal(pending.lastDraw.length, 1)
    assert.equal(await p.locator('#drawResults button').count(), 0)
    // Both the dispensing model and the separate shell model must occupy
    // the center at handoff. A missing bind pose teleports the shell.
    const centers = await p.evaluate(async () => {
      const screen = document.querySelector('#rollScreen')
      const alpha = () => screen.getContext('2d').getImageData(screen.width / 2, screen.height / 2, 1, 1).data[3]
      const before = alpha()
      document.querySelector('#openEgg').click()
      await new Promise(requestAnimationFrame)
      return [before, alpha()]
    })
    assert.deepEqual(centers, [255,255])
    await p.waitForSelector('#prizeCanvas', { timeout: 16000 })
    assert.equal((await savedDraw()).tickets, 11)
    await p.tap('#finishDraw')
    assert.equal(await p.locator('#boxPreview button:disabled').count(), count - 1)
    assert.ok(next.includes(await p.locator('#drawResults button').first().getAttribute('data-unit')))
    assert.equal(await p.locator('#drawResults button').first().getAttribute('data-unit'), pending.lastDraw[0])
    await p.tap('#myTab')
    await p.tap('#favUnit')
    await p.selectOption('#unitOrder', 'star')
    assert.equal(await p.locator('#album button').first().getAttribute('data-unit'), 'fszy1')
    await capture('managed')
    await p.reload()
    await p.waitForSelector('#boot', { state: 'detached' })
    await p.tap('#roomOpen')
    assert.equal(await p.getAttribute('#favUnit', 'aria-pressed'), 'true')
    assert.equal(await p.textContent('#tickets'), '11')
    await p.tap('#drawTab')
    await p.tap('#drawFive')
    await p.tap('#yesDraw')
    await p.tap('#skipDraw')
    const saved = await savedDraw()
    assert.equal(saved.tickets, 6)
    assert.equal(new Set(saved.lastDraw).size, 5)
    assert.deepEqual(saved.team, pending.team)
    assert.equal(saved.selected, pending.selected)
    assert.equal(await p.locator('#prizeList button').count(), 5)
    const last = p.locator('#prizeList button').last()
    await last.tap()
    assert.equal(await p.textContent('.prizeName h2'), await last.getAttribute('aria-label'))
    await p.tap('#viewPrize')
    assert.ok(await p.isVisible('#roomView'))
    await p.tap('#drawTab')
    await p.tap('#drawOne')
    await p.tap('#yesDraw')
    const interrupted = await savedDraw()
    await p.reload()
    await p.waitForSelector('#boot', { state: 'detached' })
    await p.tap('#drawOpen')
    assert.equal(await p.textContent('#tickets'), '5')
    assert.equal(await p.getAttribute('#drawResults button','data-unit'), interrupted.lastDraw[0])
    assert.equal(await p.isDisabled('#drawOne'), true)
    await p.emulateMedia({reducedMotion:'reduce'})
    await p.tap('#nextBox')
    await p.tap('#drawOne')
    await p.tap('#yesDraw')
    await p.waitForSelector('#finishDraw', {timeout:1800})
    await p.tap('#finishDraw')
    assert.equal(await p.textContent('#tickets'), '4')
    assert.deepEqual(errors, [])
    console.log('collection OK')
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.message.slice(0, 320))
  process.exitCode = 1
})
