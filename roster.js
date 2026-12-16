export const presets = ['fszy1', 'fengling1', 'kexi1']
export const starters = [
  presets,
  ['mina1', 'del1', 'pyzaku1'],
  ['byl2', 'wmntd1', 'bbts1'],
  ['vidar1', 'gutie1', 'meisa1'],
  ['baixue1', 'shandian1', 'ij21'],
]
import { checked } from './compatible.js'
export function compatible(pack) {
  const set = new Set(pack.names)
  const originals = starters.flat()
  const extras = checked.filter((n) => set.has(n) && pack.catalog?.has(n) && !originals.includes(n))
  return [...originals.filter((n) => set.has(n)), ...extras]
}
