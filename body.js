import profiles from './unit-bodies.json'

// V5.3 idle measurements in model units. The 0237 value is a size hint,
// not a proven collider radius. Never scale the mesh a second time by it.
export function bodyFor(card, rawHeight = 19) {
  const [hint, top, bulk, span, head, shoulder] = profiles[card?.code] || [6, rawHeight, rawHeight, 6]
  const size = card?.bodySize > 0 && card.bodySize < 20 ? card.bodySize : hint
  // Ignore raised barrels and backpacks above the head. In flight mode the
  // folded head can sit below the fuselage, so use the bulk of the hull.
  const crown = head && head >= Math.min(bulk * 0.8, 13) ? head : bulk * 1.1
  const height = Math.min(top, crown) * 0.1
  const half = shoulder || span
  const fitted = Math.min(size * 1.6, Math.max(size * 0.62, half * 0.86))
  // Limit unusually large table values on narrow forms, with room for
  // shoulder armour beyond the 94th percentile of the core mesh.
  const radius = Math.min(half * 1.2, size * 0.6 + fitted * 0.4) * 0.1
  return { size, height, radius, width: radius * 2, top: top * 0.1 }
}
export function bodyLabel(card) {
  const { height, width } = bodyFor(card)
  return '主高 ' + height.toFixed(2) + ' · 判定宽 ' + width.toFixed(2) + ' m'
}
