import { podSpec } from './pod-rules.js'
import { multiHits } from './collision.js'

const bound = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
const slotName = (i) => 'atk0' + (i + 1)
// Map 30 Hz clip samples to 1-based 60 Hz action frames. Ignore float32
// noise at exact boundaries. The 10/15/30 clip at 1.4 yields 16/23/44F.
const actionTime = (frame, factor) => (1 + Math.ceil((2 * frame) / factor - 1e-5)) / 60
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
    const numbered = action.match(/_stay(\d+)$/)
    if (has(action) && !/_dash\d+$/.test(action) && !numbered) return [action]
    for (const zero of ['0', '']) {
      const group = []
      for (let j = Number(numbered?.[1]) || 1; j <= 9; j++) {
        const name = prefix + zero + j
        if (!has(name)) break
        // Some rigs place another slot's opener in the same action family.
        if (group.length && asset.card?.gear.some((gun, slot) => slot !== i && gun?.action === name)) break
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
  const blade = g ? g.type === 1 && !podSpec(g) : i === 0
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
    if (blade) {
      // A clip is one input. Multiple contact events within it are not extra inputs.
      const parts = cues.length || multiHits(g)
      const duration = bound(end / (30 * factor), 0.18 + (parts - 1) * 0.033, parts > 1 ? 2.1 : 0.68)
      const hits = Array.from({ length: parts }, (_, n) =>
        duration * (cues.length ? bound(cues[n] / end, 0.025, 0.96) : ratio + (0.88 - ratio) * n / parts),
      )
      const first = hits[0]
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
    // A single discharge plays one action per trigger. Estimate the same-slot
    // cycle as the action plus the table gap. Multi-cue clips are bursts, so
    // charging a full action for each bullet would also slow down machine guns.
    if (i < 3 && g?.power > 1 && !podSpec(g) && cues.length === 1 && cue > 0 && cue < end) {
      const duration = actionTime(end, factor)
      const first = actionTime(cue, factor)
      const release = marker ? actionTime(marker, factor) : first + (duration - first) * 0.4
      const cancel = bound(release - first, 1 / 60, duration - first)
      const interval = duration + explicit
      return { key, first, duration, cancel, interval, lock: interval, marker, single: true }
    }
    const duration = bound(end / (60 * factor), 0.09, 1.8)
    const first = duration * ratio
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

// Start raising a single-shot weapon during the tail of its cooldown.
// The actual discharge still has to wait for cd == 0, including after a swap.
export function canAim(w, rate) {
  const p = w.sequence[0]
  return (!w.cap || w.ammo > 0) && w.cd <= (p.single ? p.first / rate : 0) + 1e-7
}

// Shared by the player and practice opponent. The shot is committed at its cue.
// Releasing a tap keeps that shot, while a swap or stun explicitly discards it.
export function aimShot(a, slot, now) {
  const w = a.rack[slot],
    p = w.sequence[0]
  if (a.windup === null) {
    const chained = a.heldFire && a.lastSlot === slot && now - a.lastShot <= w.cycle + 0.12
    const first = p.first / a.mods.rate
    // With a held trigger the next start can land between simulation ticks.
    const wait = chained && (!p.single || w.cd > 0) ? w.cd : first
    a.windup = { slot, start: now, wait, rate: a.mods.rate, chained }
  }
  const q = a.windup
  const age = now - q.start
  if (w.cd > 0 || age + 1e-7 < q.wait) {
    const remaining = Math.max(w.cd, q.wait - age)
    a.action.pose = { key: p.key, cue: p.first / p.duration, phase: Math.max(0, p.first - remaining * q.rate) / p.duration }
    return false
  }
  a.windup = null
  a.action.shot = true
  w.burstIndex = q.chained ? (w.burstIndex || 0) + 1 : 0
  a.action.pose = { key: p.key, burstIndex: w.burstIndex, cue: p.first / p.duration, phase: p.first / p.duration }
  a.recoil = { key: p.key, slot, burstIndex: w.burstIndex, first: p.first, duration: p.duration, start: now, rate: q.rate }
  a.lastShot = now
  a.lastSlot = slot
  a.cd = p.cancel / q.rate
  return true
}
