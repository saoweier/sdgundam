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

// A flash on each barrel in the same frame is a single volley. Some
// clips (GUTIE3 and 3239) only have synchronized flash and sound events.
export function dischargeFrames(event, end) {
  if (!event) return []
  const frames = list => [...new Set(list)].filter(n => n >= 0 && n <= end).sort((a,b) => a-b)
  const fire = frames(event.fire || [])
  if (fire.length) return fire
  const lights = new Set(event.lights?.map(x => x.frame))
  const paired = frames((event.audio || []).map(x => x.frame).filter(n => lights.has(n)))
  return paired.length >= 2 ? paired : []
}

// MOD event 12:1 is the strike/muzzle cue. Later 12:2 and 12:3 are recovery
// candidates, not verified server cancel frames. Keep estimates bounded on outliers.
export function timing(g, i, asset) {
  const blade = g ? g.type === 1 && !podSpec(g) : i === 0
  const factor = bound(Number.isFinite(g?.factor) && g.factor > 0 ? g.factor : 1.5, 0.7, 4)
  const explicit = seconds(g?.intervalFrames)
  return sequences(g, i, asset, blade).map((key, index) => {
    const event = asset?.fx?.events?.get(key)
    const end = asset?.clips?.get(key)?.end || (blade ? 18 : 30)
    const cues = !blade ? dischargeFrames(event, end) : [...new Set(event?.fire || [])].filter((n) => n >= 0 && n <= end).sort((a, b) => a - b)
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
      // Ammo melee enters at its first contact pose. Preserve every
      // later marker and the full clip coordinates for bone sampling.
      // The hammer spin's subsequent clips run without another input.
      const instant = g?.rounds > 0 && !(g.id === 42126 && index > 0)
      // Epyon's last cue is one frame before full extension. The paid
      // strike starts in the contact pose, so show that extension on hit.
      const extended = instant && /鞭/.test(g.name) && parts === 1 && cue >= end - 1
      const skip = instant ? hits[0] : 0
      // Short default clips used to loop immediately (e.g. 8 frames).
      // Stretch only the recovery, never the hit cues or swap cancel.
      const recovery = !g?.rounds ? Math.min(duration + 0.1, 18 / (30 * factor)) : 0
      const span = Math.max(0.15, duration - skip, recovery)
      const first = hits[0] - skip
      const cancel = Math.min(span, Math.max(first + 0.026, close * duration - skip))
      return {
        key,
        first,
        entry: extended ? 1 : skip / duration,
        contactPhases: hits.map(h => extended ? 1 : h / duration),
        duration: span,
        cancel,
        hits: hits.map(h => h - skip),
        interval: Math.max(explicit, span),
        lock: explicit,
        marker,
      }
    }
    // One trigger starts one entire animation. The weapon-table gap
    // separates cycles, not the individual shots inside the animation.
    if (i < 3 && g?.power > 1 && !podSpec(g) && cues.length > 1) {
      const shots = cues.map(frame => actionTime(frame, factor))
      const first = shots[0], last = shots.at(-1)
      const duration = Math.max(actionTime(end, factor), last + 1/60)
      const release = event.recovery?.find(frame => frame > cues.at(-1) && frame <= end)
      const cancel = release ? actionTime(release, factor) - last : (duration - last) * 0.4
      const interval = duration + explicit
      return { key, first, duration, shots, cancel: Math.max(1/60, cancel), interval,
        lock: interval, marker: release, inferred: !event.fire?.length }
    }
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

// Play back through the last hit at the source rate, then ease through
// the remaining poses over the full recovery window.
export function swingPhase(s, remaining) {
  const elapsed = s.duration - remaining
  const stop = s.hits.at(-1)
  const at = s.contactPhases.at(-1)
  if (elapsed < stop) return s.entry + (at - s.entry) * elapsed / stop
  return at + (1 - at) * (elapsed - stop) / Math.max(1e-7, s.duration - stop)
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
export function canAim(w, rate, windup = null, jammed = false) {
  if (jammed) return false
  if (windup?.next) return true
  const p = w.sequence[0]
  return (!w.cap || w.ammo > 0) && w.cd <= (p.single || p.shots ? p.first / rate : 0) + 1e-7
}

// Shared by the player and practice opponent. The shot is committed at its cue.
// Releasing a tap keeps that shot, while a swap or stun explicitly discards it.
export function aimShot(a, slot, now) {
  if (a.mods.jammed) {
    a.windup = null
    return false
  }
  const w = a.rack[slot],
    p = w.sequence[0]
  if (a.windup === null) {
    const chained = a.heldFire && a.lastSlot === slot && now - a.lastShot <= w.cycle + 0.12
    const first = p.first / a.mods.rate
    // With a held trigger the next start can land between simulation ticks.
    const wait = chained && (!(p.single || p.shots) || w.cd > 0) ? w.cd : first
    a.windup = { slot, start: now, wait, rate: a.mods.rate, chained, next: 0 }
  }
  const q = a.windup
  const age = now - q.start
  const index = q.next
  const cue = p.shots?.[index] ?? p.first
  const due = q.wait + (cue - p.first) / q.rate
  if ((!index && w.cd > 0) || age + 1e-7 < due) {
    const remaining = Math.max(index ? 0 : w.cd, due - age)
    a.action.pose = { key: p.key, burstIndex: index, cue: cue / p.duration,
      phase: Math.max(0, cue - remaining * q.rate) / p.duration }
    return false
  }
  const more = p.shots && index + 1 < p.shots.length && (w.grouped || !w.cap || w.ammo > 1)
  if (more) q.next++
  else a.windup = null
  a.action.shot = true
  a.action.pose = { key: p.key, burstIndex: index, cue: cue / p.duration, phase: cue / p.duration }
  a.recoil = { key: p.key, slot, burstIndex: index, first: cue, duration: p.duration, start: now, rate: q.rate }
  if (!index) {
    a.lastShot = now
    a.lastSlot = slot
  }
  a.cd = more ? 0 : p.cancel / q.rate
  return true
}

// Catch up cues crossed in the same render frame, including at low FPS.
export function nextShotDue(a, now) {
  const q = a.windup
  if (!q?.next) return false
  const p = a.rack[q.slot].sequence[0]
  return now - q.start + 1e-7 >= q.wait + (p.shots[q.next] - p.first) / q.rate
}
