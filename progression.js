// Numeric level chart (SDGO Taiwan). Values are per step, not cumulative.
// The client rank and variant select the curve; SR uses S when no separate row exists.
const later = {
  C: [2300, 2700, 3200, 3900, 4800],
  CR: [2400, 2800, 3300, 4000, 5000],
  B: [2400, 3400, 4700, 6600, 9300],
  BR: [2600, 3600, 5000, 7000, 10000],
  A: [3000, 4200, 7000, 12000, 21600],
  AR: [3000, 4200, 7000, 12700, 22900],
  S: [2800, 4700, 9500, 19000, 38000],
  SS: [3000, 5000, 10000, 20000, 40000],
}
const early = [300, 500, 800, 1200, 1600, 2000]
const titles = ['新兵', '士兵', '老兵', '王牌']
export const maxLevel = 12
export const ultimateLevel = 2
export const passiveLevel = slot => slot + 3
export const drawGold = 1600
export const storePrice = (rank, gold) =>
  (({ S: 6, A: 4, B: 3, C: 2 })[rank] || 3) * (gold ? drawGold : 1)

// Local match payouts. The client lists the reward types, not the server formula.
export function payout(win) {
  return { xp: win ? 300 : 200, gold: win ? 400 : 200, tickets: win ? 2 : 1 }
}
export function progress(card, total = 0) {
  const rank = card?.rank || 'C'
  const quality = card?.quality
  const extra = rank === 'S' ? (quality === 'S' ? later.SS : later.S)
    : later[rank + (quality === 'R' || quality === 'S' ? 'R' : '')] || later.C
  const costs = [...early, ...extra]
  let i = 0, value = total
  while (i < costs.length && value >= costs[i]) value -= costs[i++]
  const level = i + 1
  const goal = costs[i] || 0
  const next = level === 1 ? '必杀技' : level < 4 ? card?.passives?.[level - 2]?.name : ''
  return { level, title: titles[i] || '王牌', total, value, goal, next }
}
export function progressText(p) {
  return 'Lv.' + p.level + ' ' + p.title + '　' + (p.goal ? p.value + ' / ' + p.goal + ' EXP' : 'MAX')
}
export function unlockText(card, before, after) {
  return ['必杀技', ...(card?.passives || []).map(s => s.name)]
    .filter((_, i) => before.level < i + 2 && i + 2 <= after.level).join('、')
}
