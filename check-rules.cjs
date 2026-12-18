const es = require('esbuild')
const assert = require('node:assert/strict')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      contents:
        "export * from './follow.js';export * from './collision.js'; export * from './catalog.js';export {Vector3} from 'three'",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
  }).outputFiles[0].text,
)(mod)
const {
  chaseCamera,
  turnAssist,
  tune,
  weaponDistance,
  applyStagger,
  footprint,
  sweep,
  meleeShape,
  meleeContact,
  hitStop,
  gainSP,
  weaponSpec,
  Vector3,
  chainWindow,
} = mod.exports
const v = (...xyz) => new Vector3(...xyz)
const body = () => ({
  p: v(),
  size: 0.5,
  hp: 10000,
  u: { hp: 10000 },
  mods: { spGain: 1 },
  sp: 0,
  stagger: 0,
  recover: 0,
})
// A different fuel burn rate must never change the velocity or range.
const card = {
  gear: [{type: 1, power: 1025, range: 650}, {type: 3, power: 1200, range: 2800}],
  walk: 14, mobility: 76, burn: 18, capacity: 100, lockRange: 3800, attack: 130,
}
for (const burn of [12,18,30]) {
  const u = tune({...card, burn}, {})
  assert.ok(Math.abs(u.speed - 5.6) < 1e-6)
  assert.ok(Math.abs(u.speed * u.thrust - 12.92) < 1e-6)
  assert.equal(u.reach, 42)
  assert.equal(u.lockRange, 57)
  assert.equal(u.boost, 100)
}
assert.equal(weaponDistance(card.gear[0]), 6.5)
assert.equal(weaponDistance({type: 2, power: 1450, range: 3500}), 52.5)
const rifle = footprint({ power: 1100, type: 3, name: '光束步枪' }, 'beam')
const cannon = footprint({ power: 1800, type: 3, name: '光束炮', axisX: 100, axisY: 65 }, 'heavy')
const crossing = (x, y, shape) => sweep(v(x, y, -8), v(x, y, 8), body(), shape)
assert.equal(crossing(0.96, 0.9, rifle), Infinity)
assert.ok(crossing(0.96, 0.9, cannon) < 0.5)
assert.ok(crossing(0, 2.02, cannon) < 0.5)
assert.equal(crossing(0, 2.02, rifle), Infinity)
assert.equal(crossing(0, 3.5, cannon), Infinity)
assert.equal(sweep(v(0, 1, 0), v(0, 1, 2), body(), rifle), 0)
const a = body(),
  b = body()
const arc = meleeShape({ axisX: 45, axisY: 50, extentA: 80, name: '军刀' }, a.size)
b.p.set(0, 0, 2)
assert.equal(meleeContact(a, b, arc, 0), true)
for (const p of [
  [0, 0, 4],
  [0, 0, -1],
  [2, 0, 0],
  [0, 2.5, 1.6],
]) {
  b.p.set(...p)
  assert.equal(meleeContact(a, b, arc, 0), false)
}
assert.equal(weaponSpec({ type: 1, power: 1000, stagger: 0 }, 0).stagger, 0)
assert.equal(applyStagger(b, 0), false)
for (const value of [200, 40, 40, 40, 40, 40, 200, 200]) assert.equal(applyStagger(b, value), false)
assert.equal(b.stagger, 800)
assert.equal(b.recover, chainWindow)
assert.equal(applyStagger(b, 200), true)
assert.equal(b.stagger, 0)
b.protected = 1
assert.equal(applyStagger(b, 1000), false)
b.protected = 0
assert.equal(applyStagger(b, 1000), true)
assert.equal(applyStagger(b, 800), false)
b.recover = 0
assert.equal(applyStagger(b, 200), false)
assert.equal(b.stagger, 200)
assert.ok(hitStop(b, 200, true) > hitStop(b, 40, true))
gainSP(a, 1000, false, false)
gainSP(b, 1000, true, false)
assert.ok(b.sp > a.sp)
assert.equal(a.sp, 8)
const c = body()
c.mods.spGain = 1.5
gainSP(c, 1000, true, false)
assert.equal(c.sp, b.sp * 1.5)
gainSP(a, 1000, false, true, false)
gainSP(a, 0, true, true)
assert.equal(a.sp, 8)
gainSP(a, 1000, false, true)
assert.equal(a.sp, 28)
gainSP(a, 10000, true, true)
assert.equal(a.sp, 100)
console.log('PASS: swept volume, melee, knockdown, hit stun and SP')

// A cliff directly behind the player must shorten the boom, never lift the eye.
const camera = { position: v(1.4, 3.5, 8) }
const pivot = v(0, 1.1, 0)
let cliff = true
const boom = chaseCamera([], (_x, z) => (cliff && z > 0.65 ? 500 : 0))
const close = boom.move(camera, pivot, 1 / 60)
assert.ok(close < 0.09 && camera.position.y < 1.5 && camera.position.z < 0.65)
cliff = false
camera.position.set(1.4, 3.5, 8)
const release = boom.move(camera, pivot, 1 / 60)
assert.ok(release > close && release < 0.35)
for (let n = 0; n < 90; n++) {
  camera.position.set(1.4, 3.5, 8)
  boom.move(camera, pivot, 1 / 60)
}
assert.ok(camera.position.z > 7.99)
assert.equal(turnAssist(2, 1 / 60), 2.1 / 60)
assert.equal(turnAssist(-2, 1 / 60), -2.1 / 60)
console.log('PASS: cliff, camera recovery and tracking limits')

const dummy = {p:v(0,0,0),size:0.6,model:{body:{radius:0.6}}}
const graze = (x, scale) => sweep(v(x,1,-1),v(x,1,1),dummy,{width:0.1,height:0.1},scale)
assert.equal(graze(0.68),Infinity)
assert.ok(Number.isFinite(graze(0.68,1.1)))
assert.equal(graze(0.72,1.1),Infinity)
console.log('PASS: manual shot tolerance increases body radius but not weapon width')
