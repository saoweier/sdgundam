const { strict: assert } = require('node:assert')
const { Vector3 } = require('three')
const { buildSync } = require('esbuild')
const mod = {}
new Function('module', buildSync({
  entryPoints: ['cover.js'], format: 'cjs', write: false,
}).outputFiles[0].text)(mod)
const { arenaMotion } = mod.exports
const pilot = (x, y, z) => ({ p: new Vector3(x, y, z), size: 0.52, speed: new Vector3() })
const wall = { x: 0, z: 0, w: 0.1, d: 8, h: 3 }
const room = arenaMotion([wall], [20, 20])
for (const fps of [15, 30, 60, 120]) {
  const a = pilot(-1, 0, 0)
  for (let i = 0; i < fps; i++) {
    a.speed.set(42, 0, 3)
    room.move(a, 1 / fps)
    assert.ok(a.p.x < -0.59, 'dash crossed a thin wall')
  }
  assert.ok(Math.abs(a.p.z - 3) < 0.001, 'blocked tangential movement')
  a.size *= 1.4
  room.recover(a)
  assert.ok(a.p.x < -0.8 && a.p.x > -1, 'wider form trapped or teleported')
  a.speed.set(-4, 0, 0)
  room.move(a, 1 / fps)
  assert.ok(a.p.x < -0.81, 'cannot back out')
}
const trapped = pilot(0.01, 0, 0.02)
arenaMotion([wall, { ...wall, w: 8, d: 0.1 }], [20, 20]).recover(trapped)
assert.ok(Math.abs(trapped.p.x) > 0.59 && Math.abs(trapped.p.z) > 0.59)
const roof = pilot(0, 3, 0)
assert.equal(room.move(roof, 1 / 60), 3)
assert.equal(roof.p.x, 0)
const raised = arenaMotion([], [20, 20], x => x > 0 && x < 0.25 ? 4 : 0)
const runner = pilot(-1, 0, 0)
runner.speed.set(36, 0, 1)
raised.move(runner, 0.08)
assert.ok(runner.p.x < -0.53 && runner.p.z > 0.07)
runner.p.y = 4
runner.speed.set(36, 0, 0)
raised.move(runner, 0.08)
assert.ok(runner.p.x > 1)
console.log('PASS: wall slide, corners, form growth, roof, thin baked terrain and flight')

for (const fps of [15,30,60,120]) {
  const slope = (x,z) => 3 + 0.22*x + 0.48*Math.sin(1.1*x) + 0.08*z
  const hills = arenaMotion([], [20,20], slope)
  const a = pilot(-6,slope(-6,0),0)
  a.ground = true
  for (let i=0;i<fps;i++) {
    a.speed.set(12,0,2)
    const floor = hills.move(a,1/fps)
    assert.equal(a.p.y, floor, 'airborne on a ramp at '+fps)
    assert.equal(a.speed.x,12)
  }
  assert.ok(Math.abs(a.p.x - 6)<1e-6)
  a.lift = true
  const launch = a.p.y
  hills.move(a,1/fps)
  assert.equal(a.p.y, launch, 'upward thrust should detach from terrain')
}
const cliff = arenaMotion([], [10,10], x => x < 0 ? 3 : 0)
const falling = pilot(-0.05,3,0)
falling.ground = true
falling.speed.set(12,0,0)
assert.equal(cliff.move(falling,1/60),0)
assert.equal(falling.p.y,3)
console.log('PASS: continuous slope contact, upward thrust and ledge departure')
