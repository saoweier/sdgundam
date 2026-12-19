import data from './reference-data.json'

// Keep collection grades and suffixes stable. Combat values come from
// the matching V5.3 unit and weapon records, including explicit zero gaps.
export function applyReference(catalog) {
  for (const c of new Set([...catalog.values(), ...catalog.byId.values()])) {
    const row = data.cards[c.id]
    if (!row || row[0] !== c.code || c.reference) continue
    const [, rank, quality, , , , lockRange, mobility, response, burn, capacity, recovery] = row
    Object.assign(c, {rank, quality, reference: true})
    c.lockRange ||= lockRange
    c.response ||= response
    c.burn ||= burn
    c.capacity ||= capacity
    c.recovery ||= recovery
    if (!c.mobility && mobility >= 20) c.mobility = mobility
  }
}

export function grade(c) {
  return c.rank + (c.quality || '')
}
export const rating = { C: 1, B: 2, A: 3, S: 4 }
