// A target must be visible both from the pilot and from the shoulder camera.
export function detectable(unit, radar, distance, reach, obstructed) {
  return (
    unit.hp > 0 &&
    !unit.protected &&
    (radar || (!unit.stealth && !unit.mods.jam)) &&
    distance <= reach &&
    !obstructed()
  )
}
// Angular distances from the reticle, in radians. A larger tracking cone avoids
// cycling targets on small movements. Dragging always releases that extra margin.
const degree = Math.PI / 180
const acquire = 7 * degree,
  retain = 15 * degree,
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
    else if (current && current.error <= retain) locked = current.unit
    else locked = nearest && nearest.unit !== released && nearest.error <= acquire ? nearest.unit : null
    if (locked) released = null
    return { locked, nearest: nearest?.unit, dragging: wait > 0 }
  }
  return { clear, drag, update }
}
