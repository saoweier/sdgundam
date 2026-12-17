import data from './reference-data.json'

// Only numeric fields from pairwise joins. V5.3 keeps its assets, actions and slot identity.
export function applyReference(catalog) {
  for (const c of new Set([...catalog.values(), ...catalog.byId.values()])) {
    const row = data.cards[c.id]
    if (!row || row[0] !== c.code || c.reference) continue
    const [, rank, quality, hp, attack, defense, lockRange, mobility, response, burn, capacity, recovery] =
      row
    Object.assign(c, {
      rank,
      quality,
      hp,
      attack,
      defense,
      lockRange: c.lockRange || lockRange,
      response,
      burn: c.burn || burn,
      capacity: c.capacity || capacity,
      recovery: c.recovery || recovery,
      reference: true,
    })
    if (!c.mobility && mobility >= 20) c.mobility = mobility
    c.gear = c.gear.map((g, i) => {
      const w = g && data.weapons[g.id]
      if (i >= 3 || !w || w[0] !== g.type || !g.power || !w[3]) return g
      const [, flightHint, range, power, rounds, refillFrames, intervalFrames, stagger, lastStagger, speed] =
        w
      return {
        ...g,
        reference: true,
        flightHint,
        range: g.range || range,
        power,
        rounds,
        refillFrames,
        factor: speed > 0 && speed <= 10 ? speed : g.factor,
        intervalFrames,
        stagger,
        lastStagger,
      }
    })
  }
}

export function grade(c) {
  return c.rank + (c.quality || '')
}
export const rating = { C: 1, B: 2, A: 3, S: 4 }
