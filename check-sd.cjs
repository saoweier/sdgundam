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
        "export {applyReference} from './reference.js'; export {rules} from './room-rules.js';export {weaponSpec} from './catalog.js'",
    },
    platform: 'node',
    bundle: true,
    format: 'cjs',
    write: false,
  }).outputFiles[0].text,
)(mod)
const { applyReference, rules, weaponSpec } = mod.exports
const m = JSON.parse(require('zlib').gunzipSync(fs.readFileSync(dir + '/hangar.bin')))
const catalog = new Map()
for (const c of m.rows) if (!catalog.has(c.code)) catalog.set(c.code, c)
catalog.byId = new Map(m.rows.map((c) => [c.id, c]))
applyReference(catalog)
const grades = { S: 0, A: 0, B: 0, C: 0 }
let matched = 0,
  local = 0,
  armed = 0
for (const n of m.names) {
  const c = catalog.get(n)
  grades[c.rank]++
  if (c.reference) matched++
  else local++
}
for (const c of m.rows)
  for (const [i, g] of c.gear.entries()) {
    const spec = weaponSpec(g, i)
    assert.ok(Number.isFinite(spec.path.speed) && Number.isFinite(spec.delay) && spec.delay > 0)
    if (g?.reference) armed++
  }
assert.deepEqual(grades, { S: 147, A: 143, B: 94, C: 89 })
console.log('units', matched, local, 'reference weapon slots', armed)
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
    assert.equal(await p.locator('#boxPreview button:disabled').count(), count - 1)
    assert.ok(next.includes(await p.locator('#drawResults button').first().getAttribute('data-unit')))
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
    assert.deepEqual(errors, [])
    console.log('collection OK')
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.message.slice(0, 320))
  process.exitCode = 1
})
