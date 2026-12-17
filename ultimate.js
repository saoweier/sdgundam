import { MathUtils } from 'three'
import { rangedDistance, sweep, meleeShape, meleeContact } from './collision.js'
import { bolt, flash, impact, slashArc } from './effects.js'

export const ultNames = { melee: '近战必杀', ranged: '远程必杀', area: '范围必杀' }
export function ultimateSpec(g) {
  const range = g?.range || 800
  // V5.3 differentiates the sustained weapons by 21 charges or a MAP action.
  const mode =
    g?.rounds > 1 || /map/i.test(g?.action || '')
      ? 'area'
      : /dash/i.test(g?.action || '') || range <= 800
        ? 'melee'
        : 'ranged'
  const diameter = (v) => MathUtils.clamp((v || 100) * 0.017, 1.45, 4.2)
  return {
    mode,
    range: mode === 'melee' ? range / 100 : rangedDistance(range),
    shape: { width: diameter(g?.axisX), height: diameter(g?.axisY) },
    count: mode === 'area' ? MathUtils.clamp(g.rounds || 21, 2, 32) : 1,
  }
}

// A cast owns only the initial contact or the live MAP beam. The cinematic
// starts separately and never runs on a miss.
export function castUltimate({ me, bot, aim, center, scene, camera, sample, localFx, blocked, pulse }) {
  const gun = me.u.card?.gear[3]
  const spec = ultimateSpec(gun)
  const { mode, shape, range, count } = spec
  const melee = mode === 'melee',
    area = mode === 'area'
  const start = center(me)
  const dir = (melee ? center(bot) : aim.clone()).sub(start).normalize()
  const heading = Math.atan2(dir.x, dir.z)
  const key = gun?.action || 'atk0_dash03'
  const { fx, clips } = me.model.asset
  const profile = {
    ...fx.profile(key, 0, true, '', gun),
    kind: 'heavy',
    family: 'cannon',
    ultimate: true,
    rapid: false,
    big: true,
    shape,
    size: me.size,
  }
  profile.color = profile.color.clone().set(area ? 0x38d8ff : 0xff9954)
  const swing = { ...meleeShape(me.u.card?.gear[0], me.size), heading, duration: 0.4 }
  swing.angle = Math.min(1.15, swing.angle)
  swing.reach = Math.min(swing.reach, range)
  const segment = area ? 0.145 : 0,
    warm = area ? 0.38 : melee ? 0.08 : 0.105
  const duration = area ? warm + (count - 1) * segment : melee ? 0.42 : warm + range / 62
  const trail = melee ? null : bolt(scene, profile)
  if (trail) trail.group.visible = false
  const from = start.clone(),
    to = start.clone()
  let time = 0,
    fired = false,
    ticks = 0
  const wallEnd = (a, b) => {
    if (!blocked(a, b)) return false
    let lo = 0,
      hi = 1
    const mid = a.clone()
    for (let i = 0; i < 10; i++) {
      const f = (lo + hi) / 2
      if (blocked(a, mid.lerpVectors(a, b, f))) hi = f
      else lo = f
    }
    b.lerpVectors(a, b, lo)
    return true
  }
  const pose = (name, f) => {
    if (clips.has(name)) me.model.change(name, MathUtils.clamp(f, 0, 0.999))
  }
  if (melee) {
    const attacker = { p: me.p, size: me.size, model: me.model, u: me.u, strikeSlot: 3, swing, striking: true }
    localFx.push(slashArc(scene, attacker, false))
  } else localFx.push(flash(scene, profile, start))
  sample(fx.sound(key) || profile.sound, 0.15)
  return {
    mode,
    heading,
    duration,
    direction: dir.clone().setY(0).normalize(),
    get time() {
      return time
    },
    get ticks() {
      return ticks
    },
    // Move along the committed heading using the normal terrain collision path.
    stride(dt) {
      if (!melee) return 0
      const phase = (t) => MathUtils.clamp((t - 0.035) / 0.27, 0, 1)
      return (phase(time + dt) - phase(time)) * Math.max(0, range - swing.reach)
    },
    dispose() {
      trail?.dispose()
    },
    update(dt) {
      time += dt
      me.model.root.rotation.y = heading
      if (melee) {
        pose(key, time / duration)
        if (
          time >= warm &&
          !bot.protected &&
          meleeContact(me, bot, swing, heading) &&
          !blocked(center(me), center(bot))
        )
          return 'hit'
        return time >= duration ? 'miss' : null
      }
      if (area && time > warm && clips.has(key.replace(/01$/, '02')))
        pose(key.replace(/01$/, '02'), (time - warm) / (duration - warm))
      else pose(key, time / (area ? warm : duration))
      if (time < warm) return null
      if (!fired) {
        fired = true
        trail.group.visible = true
        localFx.push(flash(scene, profile, start))
      }
      const dist = area ? range : Math.min(range, (time - warm) * 62)
      to.copy(start).addScaledVector(dir, dist)
      const wall = wallEnd(from, to)
      const f = bot.protected ? Infinity : sweep(from, to, bot, shape)
      const contact = Number.isFinite(f) && !blocked(start, center(bot))
      if (!area) {
        const base = start.clone().addScaledVector(dir, Math.max(0, dist - 3.8))
        trail.draw(base, to, camera.position, 1)
        if (contact) return 'hit'
        if (wall || time >= duration) {
          localFx.push(impact(scene, profile, to, me.size))
          return 'miss'
        }
        from.copy(to)
        return null
      }
      trail.draw(start, to, camera.position, 0.67 + 0.13 * Math.cos(43 * time))
      while (ticks < count && time + 1e-7 >= warm + ticks * segment) {
        ticks++
        if (contact && bot.hp > 0 && !bot.protected) {
          pulse(ticks, count)
          if (ticks % 3 === 1 || ticks === count)
            localFx.push(impact(scene, profile, center(bot), bot.size * 0.64))
        }
      }
      return ticks === count ? 'complete' : null
    },
  }
}
