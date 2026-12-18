import { guidance } from './weapon-effects.js'
export function blastRadius(g) {
  if (!g?.power) return 0
  const n = g.name || ''
  if (g.type !== 2 && !(g.type === 0 && /导弹|核弹|火箭|榴弹/.test(n))) return 0
  if (
    /回旋|飞斧|投掷|锚|飞刀|剑气|光束军刀|浮游剑|钩爪|火神炮|机枪|机炮|机关炮|加特林|格林炮/.test(n) &&
    !/爆破|榴弹|火箭炮|磁轨炮/.test(n)
  )
    return 0
  const extent = Number.isFinite(g.extentA) && g.extentA >= 15 && g.extentA <= 600 ? g.extentA : 0
  if (extent) return Math.min(7, Math.max(2, extent * 7 / 200))
  if (/火箭炮|火箭弹|飞弹|导弹|手雷|榴弹|爆破|磁轨炮|电磁炮|电磁加农/.test(n)) return 3.15
  return 0
}
export function shellSpeed(g) {
  const hint = g?.flightHint
  return hint >= 15 && hint <= 240 ? Math.min(60, 15 + 0.25 * hint) : 45
}
// Distance is measured from impact to the nearest point on the upright body axis.
// Check cover to the torso to avoid clipping through a wall or a ledge.
export function damageScale(pos, radius, unit, direct, blocked, edge = 0.7) {
  if (unit.hp <= 0 || unit.protected || unit.down) return 0
  if (direct) return 1
  if (!radius) return 0
  const body = unit.p.clone()
  body.y += Math.max(0.5 * unit.size, Math.min(2.8 * unit.size, pos.y - unit.p.y))
  const d = pos.distanceTo(body)
  if (d >= radius) return 0
  body.y = unit.p.y + 1.56 * unit.size
  if (blocked(pos, body)) return 0
  // The edge field varies by weapon. Treat it as the start of the outer falloff band.
  const f = d / radius
  const knee = Math.max(0.22, Math.min(0.88, edge))
  return f < knee ? 0.88 - (0.42 * f) / knee : (0.46 * (1 - f)) / (1 - knee)
}
export function ammoBand(ammo, cap) {
  if (!cap) return 'infinite'
  if (!ammo) return 'empty'
  const ratio = ammo / cap
  return ratio <= 0.25 ? 'low' : ratio <= 0.5 ? 'mid' : 'high'
}

// Segment versus the same boxes used for movement. A jump can clear low cover.
export function intersect(p, q, b) {
  let lo = 0,
    hi = 1
  for (let [axis, c, size] of [
    ['x', b.x, b.w],
    ['z', b.z, b.d],
    ['y', b.h / 2, b.h],
  ]) {
    let v = q[axis] - p[axis]
    if (Math.abs(v) < 0.00001) {
      if (Math.abs(p[axis] - c) > size / 2) return false
      continue
    }
    let a = (c - size / 2 - p[axis]) / v,
      d = (c + size / 2 - p[axis]) / v
    lo = Math.max(lo, Math.min(a, d))
    hi = Math.min(hi, Math.max(a, d))
    if (hi < lo) return false
  }
  return true
}

// Positive speed values are in table units. The arcade simulation assumes
// 60 ticks/s and 100 map units/m. Zero is a category default, never zero travel.
export function trajectory(g, category) {
  if (!g || !g.power || (g.type === 1 && !guidance(g))) return { speed: 0, arc: false, guided: false }
  const raw = g.flightHint
  const explicit = raw >= 10 && raw <= 300
  const seeker = guidance(g)
  const arc = !seeker && /手榴弹|抛射|投掷榴弹|手雷/.test(g.name)
  const guided = !!seeker
  // Zero-hint rifle beams cross normal firing distances in one to three
  // frames. Preserve explicit flight speeds and the slower cannon profile.
  const fallback =
    category === 'solid'
      ? /机枪|火神炮|机炮|格林炮|加特林/.test(g.name)
        ? 103
        : 45
      : category === 'scatter'
        ? 105
        : category === 'cannon'
          ? 160
          : category === 'pods'
            ? 114
            : category === 'beam' && !guided ? 1100 : 175
  return { speed: explicit ? raw * 0.6 : fallback, arc, guided, seeker, explicit }
}
