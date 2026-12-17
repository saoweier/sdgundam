const assert = require('node:assert/strict')
const profiles = require('./unit-bodies.json')
const bundle = require('esbuild').buildSync({
  stdin: {
    contents: "export {bodyFor} from './body.js'; export {sweep,meleeContact} from './collision.js'; export {arenaMotion} from './cover.js'",
    resolveDir: process.cwd(),
  },
  bundle: true, format: 'cjs', write: false,
})
const mod = {}
new Function('module', bundle.outputFiles[0].text)(mod)
const { bodyFor, sweep, meleeContact, arenaMotion } = mod.exports
const { Vector3 } = require('three')
const body = code => bodyFor({ code })
const codes = Object.keys(profiles)
assert.equal(codes.length, 608)
const make = code => ({
  p: new Vector3(), size: body(code).height / 3.77, model: { body: body(code) }, speed: new Vector3(),
})
const hits = (target, x, y) =>
  Number.isFinite(sweep({x, y, z: 3}, {x, y, z: -3}, target, {width: 0.1, height: 0.1}))
for (const code of codes) {
  const target = make(code)
  const { height, width, radius, top } = target.model.body
  assert.ok(height > 0 && top >= height && width > 0.5 && width < 3, code)
  assert.ok(hits(target, radius + 0.04, height / 2), code)
  assert.ok(!hits(target, radius + 0.06, height / 2), code)
  assert.ok(!hits(target, 0, top + 0.06), code)
}
const small = make('meisa1'), large = make('1770')
assert.equal(body('meisa1').size, body('fszy1').size)
assert.ok(body('meisa1').width < body('fszy1').width)
assert.ok(body('fszy2').height < body('fszy1').height)
assert.ok(body('bbts92').height < body('bbts92').top / 2)
assert.equal(hits(small, 0.75, 0.8), false)
assert.equal(hits(large, 0.75, 0.8), true)
const shape = { height: 0.8, lift: 0.2, reach: 1, angle: 1 }
const attacker = { p: new Vector3(0, 0, -1.75) }
assert.equal(meleeContact(attacker, small, shape, 0), false)
assert.equal(meleeContact(attacker, large, shape, 0), true)
const room = arenaMotion([{x: 0.80, z: 0, d: 5, w: 0.2, h: 4}], [10, 10])
room.recover(small)
assert.equal(small.p.x, 0)
room.recover(large)
assert.ok(large.p.x < 0)
for (const code of ['meisa1','hexin21','fengling1','fszy1','fszy2','kexi1','1770','4821'])
  console.log(code, ...['size','top','height','width'].map(k => body(code)[k].toFixed(2)))
console.log('PASS', codes.length, 'models, beam edge, melee and wall clearance')
