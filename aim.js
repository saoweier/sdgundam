// Camera tracking is independent of visibility and weapon reach. Touch cycles
// in roster order. A desktop drag explicitly selects the nearest new contact.
export function persistentTargeting() {
  let locked = null,
    taps = 0,
    dragging = 0
  function clear() {
    locked = null
    dragging = taps = 0
  }
  function drag() {
    dragging = 0.105
    locked = null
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
    dragging = enabled ? Math.max(0, dragging - dt) : 0
    return { locked, nearest, dragging: dragging > 0 }
  }
  return { clear, drag, next, update, current: () => locked }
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
