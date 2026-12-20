import { podSpec } from './pod-rules.js'
const bounded = (x, low, high) => Math.max(low, Math.min(high, x))
const field = (x, d) => (Number.isFinite(x) && x > 0 && x <= 600 ? x : d)
export function footprint(g, kind) {
  const category = family(g, kind)
  if (category === 'scatter') return { width: 0.145, height: 0.145 }
  if (category === 'pods') return { width: 0.19, height: 0.19 }
  const beam = kind === 'beam' || kind === 'heavy'
  const standard = category === 'cannon' ? 92 : beam ? 22 : kind === 'rapid' ? 6 : 14
  const diameter = (v) =>
    category === 'cannon'
      ? bounded(field(v, standard) * 0.018, 0.98, 2.7)
      : bounded(field(v, standard) * (beam ? 0.011 : 0.004), 0.06, beam ? 0.75 : 0.44)
  return { width: diameter(g?.axisX), height: diameter(g?.axisY) }
}
// In normalized space this is segment vs. unit-radius upright capsule.
// Test both end caps and the barrel. Return earliest hit fraction, including starts inside.
export function sweep(p, q, target, shape, bodyScale = 1) {
  const size = target.size
  const rx = (target.model?.body?.radius ?? 1.13 * size) * bodyScale + shape.width / 2,
    ry = 1.05 * size * bodyScale + shape.height / 2
  const x = (p.x - target.p.x) / rx,
    z = (p.z - target.p.z) / rx,
    y = (p.y - target.p.y) / ry
  const vx = (q.x - p.x) / rx,
    vz = (q.z - p.z) / rx,
    vy = (q.y - p.y) / ry
  const bottom = (1.05 * size) / ry,
    top = (2.35 * size) / ry
  let nearest = Infinity
  const aa = vx * vx + vz * vz,
    bb = x * vx + z * vz,
    cc = x * x + z * z - 1
  if (cc <= 0 && y >= bottom && y <= top) return 0
  function roots(a, b, c, barrel = false) {
    if (c <= 0 && !barrel) {
      nearest = 0
      return
    }
    const disc = b * b - a * c
    if (a < 1e-12 || disc < 0) return
    const f = (-b - Math.sqrt(disc)) / a
    if (f < 0 || f > 1 || f >= nearest) return
    if (!barrel || (y + vy * f >= bottom && y + vy * f <= top)) nearest = f
  }
  roots(aa, bb, cc, true)
  for (const cap of [bottom, top]) {
    const h = y - cap
    roots(aa + vy * vy, bb + h * vy, cc + h * h)
  }
  return nearest
}
export function meleeShape(g, size) {
  const scale = bounded(size / 0.52, 0.72, 1.65)
  const fist = /格斗|拳|爪|踢|撞击/.test(g?.name)
  const forward = bounded(field(g?.axisX, 48) * 0.016, 0.28, 2.25) * scale
  const radius = bounded(field(g?.extentA, 80) * 0.017, 0.55, 2.4) * scale
  const orbit = /回转|旋转|回旋斩|回旋攻击|旋回击/.test(g?.name)
  const reach = orbit ? Math.max(radius, field(g?.extentA, 80)*0.01) : forward + radius
  const angle = orbit
    ? Math.PI
    : bounded(Math.atan2(radius, forward) + 0.19, fist ? 0.59 : 0.74, fist ? 0.98 : 1.38)
  return {
    reach,
    scale,
    orbit,
    angle,
    // The swing pivots on the attacker. Oversized offsets must stay within its body.
    height: Math.min(3.4 * size, Math.max(0.15, field(g?.axisY, 50) * 0.017 * scale)),
    lift: radius * 0.48,
    charge: bounded((g?.range || 650) / 100, 3, 12),
  }
}
export function meleeContact(a, b, shape, heading, impact) {
  const dx = b.p.x - a.p.x,
    dz = b.p.z - a.p.z
  const d = Math.hypot(dx, dz)
  const y = a.p.y + shape.height
  const radius = b.model?.body?.radius ?? b.size * 1.13
  if (d > shape.reach + radius || y + shape.lift < b.p.y || y - shape.lift > b.p.y + 3.4 * b.size)
    return false
  if (shape.pieces) {
    const sin = Math.sin(heading), cos = Math.cos(heading)
    const local = { size: b.size, model: b.model,
      p: { x: dx*cos-dz*sin, y: b.p.y-a.p.y, z: dx*sin+dz*cos } }
    for (const [p,q,width] of shape.pieces) {
      const u = sweep(p, q, local, { width, height:width })
      if (!Number.isFinite(u)) continue
      if (impact) {
        const x = p.x + (q.x-p.x)*u, z = p.z + (q.z-p.z)*u
        impact.set(a.p.x + x*cos + z*sin, a.p.y + p.y + (q.y-p.y)*u, a.p.z - x*sin + z*cos)
      }
      return true
    }
    return false
  }
  if (d < 0.001) return true
  heading += shape.bias || 0
  const dot = (Math.sin(heading) * dx + Math.cos(heading) * dz) / d
  const edge = Math.asin(Math.min(0.9, (0.708 * radius) / d))
  return dot >= Math.cos(Math.min(Math.PI, shape.angle + edge))
}
export function hitStop(target, points, melee) {
  const bulk = bounded(target.size / 0.52, 0.76, 1.4)
  const frames = melee
    ? bounded(36 + points / 40 - (bulk - 1) * 9, 34, 48)
    : bounded(3.5 + points / 85, 4, 12)
  return ((target.mods.cleanse ? 0.5 : 1) * frames) / 60
}

// Classify by the record, independent of the weapon's slot or animation name.
// Ranged reach and radar share a scale. Melee still uses the local swing volume.
export const rangedDistance = (stat) => (stat * 15) / 1000
export function weaponDistance(g) {
  if (!g?.range) return 0
  const kind = family(g)
  return kind === 'melee' || kind === 'utility' ? g.range / 100 : rangedDistance(g.range)
}

export function family(g, fallback = 'beam') {
  const n = g?.name || ''
  if (!g) return fallback
  if (!g.power) return 'utility'
  if (podSpec(g)) return 'pods'
  if (g.type === 1) return 'melee'
  if (/散弹|散彈|霰弹|霰彈|扩散|散射|散布/.test(n)) return 'scatter'
  if (g.type === 2 || g.type === 0) return 'solid'
  if (
    /光束炮|光束加农|光束火箭|粒子炮|加农炮|矮星炮|破坏步枪|高出力|最大出力|高能炮|MEGA|破坏炮|重炮|VSBR|照射|光炮/i.test(
      n,
    ) ||
    g.axisX >= 65 ||
    g.stagger >= 1000
  )
    return 'cannon'
  return 'beam'
}
export function clusterOffsets(family) {
  if (family === 'scatter')
    return [
      [0, 0],
      [-1, 0],
      [1, 0],
      [-0.54, 0.66],
      [0.54, 0.66],
      [-0.54, -0.66],
      [0.54, -0.66],
    ]
  if (family === 'pods')
    return [
      [-1, 0.55],
      [1, 0.55],
      [0, 1.35],
    ]
  return [[0, 0]]
}
export function multiHits(g) {
  if (g?.type !== 1 || !g.power || g.power >= 700) return 1
  if (/连击|连打|组合|连续|乱舞|连斩/.test(g.name)) return 5
  return g.power < 400 ? 4 : 2
}

export const downThreshold = 1000
export const chainWindow = 1.28
export function applyStagger(target, value) {
  if (target.protected || target.hp <= 0) return false
  target.stagger = (target.recover > 0 ? target.stagger : 0) + value
  target.recover = chainWindow
  if (target.stagger + 1e-7 < downThreshold) return false
  target.stagger = target.recover = 0
  return true
}
