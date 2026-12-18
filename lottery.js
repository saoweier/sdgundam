// The suffix is the grade variant (AS, BS, CS), not part of the model code.
export const shopOnly = card => card.rank === 'S' || card.quality === 'S'

export function machinesFor(pool, card) {
  const ids = pool.filter(id => !shopOnly(card(id))).sort()
  const standardC = ids.filter(id => card(id).rank === 'C')
  return [
    () => true,
    c => c.other,
    c => c.gear.slice(0, 3).some(w => w?.stagger >= 1000),
  ].map((matches, theme) => {
    const themed = ids.filter(id => matches(card(id)))
    const byRank = rank => themed.filter(id => card(id).rank === rank)
    const a = byRank('A'), b = byRank('B')
    // The current transform roster has no grade C. Keep both featured units on theme.
    const featured = byRank('C')
    const c = featured.length >= 4 ? featured : standardC
    if (!a.length || !b.length || c.length < 4) return []
    const count = Math.max(a.length, b.length, Math.ceil(featured.length / 4))
    // Cycle each grade independently to cover all eligible units. Shift the
    // starting index every lap so the same four C units are not always bundled.
    return Array.from({length: count}, (_, i) => {
      const start = i * 4 + Math.floor(i * 4 / c.length) + theme
      return [a[i % a.length], b[i % b.length], ...[0, 1, 2, 3].map(j => c[(start + j) % c.length])]
    })
  })
}
