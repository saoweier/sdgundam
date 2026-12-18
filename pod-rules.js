import types from './pod-types.json'

// 0238 byte 106 distinguishes launch behavior from the damage family at 107.
// DEL1 uses the prototype wing deployment from the previous build.
export function podSpec(g) {
  const type = types[g?.id] || (g?.id === 47040 ? 4 : 0)
  if (!type) return null
  const blade = type === 5,
    rapid = type === 6,
    single = g.rounds === 1
  const rounds = blade ? 3 : rapid ? 7 : single ? 5 : 4
  const cadence = blade ? 0.92 : rapid ? 0.52 : single ? 0.88 : 0.84
  return {
    blade,
    rapid,
    rounds,
    cadence,
    speed: Math.max(22, Math.min(52, (g.flightHint || 60) * 0.6)),
    limit: Math.min(6, g.rounds || 1),
    duration: (rounds - 1) * cadence + 0.55,
  }
}
export function podLabel(g) {
  const w = podSpec(g)
  return w ? (w.blade ? '浮游刃' : '浮游炮') + ' · 追击' + w.rounds + '次' : ''
}

// Lift when the next leg is blocked. Keeping a little upward travel while
// crossing the lip prevents a shallow approach from scraping along the roof.
export function podStep(p, goal, travel, blocked) {
  const next = goal.clone().sub(p).clampLength(0, travel).add(p)
  if (!blocked(p, next)) return next
  // Skim along the top until there is room to descend on the far side.
  if (next.y < p.y) {
    next.y = p.y
    if (!blocked(p, next)) return next
  }
  next.copy(p)
  next.y += travel
  return blocked(p, next) ? null : next
}
