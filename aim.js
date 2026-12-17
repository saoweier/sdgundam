// A clear sight line and range gate acquisition only. Retention never
// bypasses stealth, jamming, protection or the projectile collision tests.
export function detectable(unit, radar, distance, reach, obstructed, retained = false) {
  return (
    unit.hp > 0 &&
    !unit.protected &&
    (radar || unit.marked || (!unit.stealth && !unit.mods.jam)) &&
    (retained || (distance <= reach && !obstructed()))
  )
}
// Reticle angles gate acquisition and reentry after an explicit mouse drag.
const degree = Math.PI / 180
const acquire = 7 * degree,
  reenter = 2.4 * degree
export function targeting() {
  let locked = null,
    released = null,
    wait = 0
  function clear() {
    locked = released = null
    wait = 0
  }
  function drag() {
    if (locked) released = locked
    locked = null
    wait = 0.105
  }
  function update(candidates, dt, enabled) {
    wait = Math.max(0, wait - dt)
    const nearest = candidates.reduce((best, c) => (!best || c.error < best.error ? c : best), null)
    const prior = candidates.find((c) => c.unit === released)
    if (!prior || prior.error > acquire || (!wait && prior.error <= reenter)) released = null
    const current = candidates.find((c) => c.unit === locked)
    if (!enabled || wait > 0) locked = null
    else if (current) locked = current.unit
    else locked = nearest && nearest.unit !== released && nearest.error <= acquire ? nearest.unit : null
    if (locked) released = null
    return { locked, nearest: nearest?.unit, dragging: wait > 0 }
  }
  return { clear, drag, update, current: () => locked }
}

// Touch: initial selection is nearest the sight. Cycle in stable roster order,
// not screen order, so crossing flight paths cannot reorder the next tap.
export function persistentTargeting() {
  let locked = null,
    taps = 0
  function clear() {
    locked = null
    taps = 0
  }
  function next() {
    taps++
  }
  function update(candidates, dt, enabled) {
    const nearest = candidates.reduce((best, c) => (!best || c.error < best.error ? c : best), null)?.unit
    const current = candidates.findIndex((c) => c.unit === locked)
    if (!enabled || !candidates.length) locked = null
    else if (current < 0) locked = nearest
    else locked = candidates[(current + taps) % candidates.length].unit
    taps = 0
    return { locked, nearest }
  }
  return { clear, next, update, current: () => locked }
}

// Travel is relative to the contact point, so tapping the edge still fires
// straight. Return screen-space displacement as fractions of viewport height.
export function fireTrim(dx, dy, buttonWidth) {
  const length = Math.hypot(dx, dy)
  const dead = 4
  if (length <= dead) return { x: 0, y: 0 }
  const radius = Math.max(32, Math.min(56, buttonWidth * 0.55))
  const amount = Math.min(1, (length - dead) / radius)
  const scale = (0.118 * amount ** 1.35) / length
  return { x: dx * scale, y: dy * scale }
}
