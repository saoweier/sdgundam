import { isFang } from './weapon-effects.js'
import { multiHits } from './collision.js'

const bound = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
const slotName = (i) => 'atk0' + (i + 1)
const seconds = (n) => (n > 0 && n <= 600 ? n / 60 : 0)

// Prefer the weapon's action family. Some forms exchange slots 2/3 or use btk/ctk.
// A pose-only transition is not an extra damaging combo step.
function sequences(g, i, asset, blade) {
  const action = g?.action?.toLowerCase() || ''
  const family = action.match(/^[a-z]tk\d+(?=_)/)?.[0] || slotName(i)
  const has = (k) => asset?.clips?.has(k)
  const valid = (k) => has(k) && asset.fx?.events?.get(k)?.fire.length
  if (blade) {
    const prefix = family + '_stay'
    if (has(action) && !/_dash\d+$|_stay0?1$/.test(action)) return [action]
    for (const zero of ['0', '']) {
      const group = []
      for (let j = 1; j <= 9; j++) {
        const name = prefix + zero + j
        if (!has(name)) break
        if (valid(name)) group.push(name)
      }
      if (group.length) return group
    }
    return [[action, prefix + '01', prefix, prefix + '1', 'atk01_stay01'].find(has)]
  }
  return [[action, family + '_stay', slotName(i) + '_stay', 'atk02_stay'].find(has)]
}

// MOD event 12:1 is the strike/muzzle cue. Later 12:2 and 12:3 are recovery
// candidates, not verified server cancel frames. Keep estimates bounded on outliers.
export function timing(g, i, asset) {
  const blade = g ? g.type === 1 && !isFang(g) : i === 0
  const factor = bound(Number.isFinite(g?.factor) && g.factor > 0 ? g.factor : 1.5, 0.7, 4)
  const explicit = seconds(g?.intervalFrames)
  return sequences(g, i, asset, blade).map((key) => {
    const event = asset?.fx?.events?.get(key)
    const end = asset?.clips?.get(key)?.end || (blade ? 18 : 30)
    const cues = [...new Set(event?.fire || [])].filter((n) => n >= 0 && n <= end).sort((a, b) => a - b)
    const cue = cues[0] ?? (blade ? end * 0.4 : end * 0.32)
    const ratio = bound(cue / end, 0.06, 0.88)
    const marker = (blade ? event?.follow : event?.recovery)?.find((n) => n > cue && n <= end)
    const close = marker ? marker / end : ratio + (1 - ratio) * 0.4
    const parts = blade ? multiHits(g) : 1
    if (blade) {
      const duration = bound(end / (30 * factor), 0.18 + (parts - 1) * 0.076, parts > 1 ? 1.15 : 0.68)
      const first = duration * Math.min(ratio, parts === 1 ? 0.82 : 0.26)
      const hits = Array.from({ length: parts }, (_, n) =>
        n === 0
          ? first
          : cues.length === parts
            ? (duration * cues[n]) / end
            : first + ((duration * 0.81 - first) * n) / (parts - 1),
      )
      const cancel = Math.min(duration, Math.max(first + 0.026, close * duration))
      return {
        key,
        first,
        duration,
        cancel,
        hits,
        interval: Math.max(explicit, duration),
        lock: explicit,
        marker,
      }
    }
    const duration = bound(end / (60 * factor), 0.09, 1.8)
    const first = duration * ratio
    // An explicit interval is muzzle-to-muzzle. Do not add another wind-up while held.
    const interval = explicit ? Math.max(0.05, explicit) : bound(duration, 0.1, 2)
    const cancel = Math.min(interval, Math.max(0.025, duration * (close - ratio)))
    return { key, first, duration, cancel, interval, lock: interval, marker }
  })
}

export function swingTime(w, index, rate) {
  const p = w.sequence[index % w.sequence.length]
  return {
    ...p,
    duration: p.duration / rate,
    cancel: p.cancel / rate,
    interval: p.interval / rate,
    hits: p.hits.map((n) => n / rate),
  }
}

// Shared by the player and practice opponent. The shot is committed at its cue.
// Releasing a tap keeps that shot, while a swap or stun explicitly discards it.
export function aimShot(a, slot, now) {
  const w = a.rack[slot],
    p = w.sequence[0]
  if (a.windup === null) {
    const chained = a.heldFire && a.lastSlot === slot && now - a.lastShot <= w.cycle + 0.12
    a.windup = { slot, start: now, wait: chained ? 0 : p.first / a.mods.rate, rate: a.mods.rate, chained }
  }
  const q = a.windup
  const age = now - q.start
  if (age + 1e-7 < q.wait) {
    a.action.pose = { key: p.key, phase: (age * q.rate) / p.duration }
    return false
  }
  a.windup = null
  a.action.shot = true
  a.action.pose = { key: p.key, phase: p.first / p.duration }
  a.recoil = { key: p.key, slot, first: p.first, duration: p.duration, start: now, rate: q.rate }
  a.lastShot = now
  a.lastSlot = slot
  a.cd = p.cancel / q.rate
  return true
}
