// A pilot occupies a disc, including while stationary or changing form.
// Keep the height-field props and the explicit boxes in the same test.
export function stageSurfaces(world, scale) {
  const floor = world.groundAt
    ? (x,z,head=Infinity) => world.groundAt(x/scale,z/scale,head/scale)*scale
    : () => 0
  const ceiling = world.ceilingAt &&
    ((x,z,feet) => world.ceilingAt(x/scale,z/scale,feet/scale)*scale)
  // A single ceiling for the entire stage, independent of spawn and of
  // the tile below a flying pilot. Both peers use the same world limits.
  const peak = Math.max(world.peak || 0, ...world.blocks.map(b=>b.h))*scale
  return { floor, ceiling, sky: peak + 14 }
}

export function arenaMotion(blocks, bounds, heightAt, ceilingAt) {
  const rim = Array.from({ length: 8 }, (_, i) => [
    Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4),
  ])
  function overlaps(x, z, radius, box) {
    const dx = Math.max(0, Math.abs(x - box.x) - box.w / 2)
    const dz = Math.max(0, Math.abs(z - box.z) - box.d / 2)
    return dx * dx + dz * dz < radius * radius
  }
  function clear(x, z, y, radius, height = radius*3) {
    if (Math.abs(x) > bounds[0] || Math.abs(z) > bounds[1]) return false
    for (const b of blocks) if (y < b.h - 0.001 && overlaps(x, z, radius, b)) return false
    if (heightAt) {
      const limit = y + Math.max(0.36, radius * 1.28)
      const head = y + height
      if (heightAt(x, z, head) > limit) return false
      for (const [dx, dz] of rim) {
        const u = radius * dx, v = radius * dz
        const edge = heightAt(x + u, z + v, head)
        if (edge <= limit) continue
        // A steep but continuous hillside rises across the pilot footprint.
        // Distinguish it from an abrupt wall with a second terrain sample.
        if (edge > y + radius * 1.6) return false
        const mid = heightAt(x + u/2, z + v/2, head)
        if (Math.max(edge - mid, mid - y) > radius * 0.88) return false
      }
    }
    return true
  }
  function recover(a) {
    const p = a.p, r = a.model?.body ? a.model.body.radius * 0.92 : a.size * 1.04
    const height = bodyHeight(a)
    if (clear(p.x, p.z, p.y, r, height)) return
    // A wider form or a network correction can start inside a wall. Find
    // the nearest valid exit and check it against ALL adjacent colliders.
    let best = Infinity, x, z
    const offer = (u, v) => {
      const d = (u - p.x) ** 2 + (v - p.z) ** 2
      if (d < best && clear(u, v, p.y, r, height)) {
        best = d
        x = u
        z = v
      }
    }
    for (const b of blocks) {
      if (p.y >= b.h - 0.001 || !overlaps(p.x, p.z, r, b)) continue
      for (const sign of [-1, 1]) {
        offer(b.x + sign * (b.w / 2 + r + 0.003), p.z)
        offer(p.x, b.z + sign * (b.d / 2 + r + 0.003))
      }
    }
    for (let d = 0.04; d <= 4 * r && d * d < best; d += 0.08)
      for (const [dx, dz] of rim) offer(p.x + dx * d, p.z + dz * d)
    if (a.safe && a.safe.distanceToSquared(p)<16*r*r) offer(a.safe.x, a.safe.z)
    if (Number.isFinite(best)) {
      p.x = x
      p.z = z
    }
  }
  function bodyHeight(a) {
    return a.model?.body?.height || a.size*3.4 || 1.7
  }
  function overhead(a) {
    if (!ceilingAt) return Infinity
    const {x,y,z} = a.p, height = bodyHeight(a)
    const r = (a.model?.body?.radius || a.size) * 0.92
    let bottom = ceilingAt(x,z,y)
    for (const [dx,dz] of rim)
      bottom = Math.min(bottom,ceilingAt(x+r*dx,z+r*dz,y))
    return Math.max(y, bottom-height-0.015)
  }
  function move(a, dt) {
    recover(a)
    const p = a.p, r = a.model?.body ? a.model.body.radius * 0.92 : a.size * 1.04
    // Follow the surface per substep. Falling from a ledge, jumping and
    // thrusting up must never snap the pilot back onto a lower platform.
    const height = bodyHeight(a)
    let grounded = heightAt && a.ground && !a.lift && !(a.vy > 0)
    const steps = Math.max(1, Math.ceil(a.speed.length() * dt / Math.min(0.18, r * 0.6)))
    for (let i = 0; i < steps; i++) {
      for (const axis of ['x', 'z']) {
        if (!a.speed[axis]) continue
        const start = p[axis], dist = a.speed[axis] * dt / steps
        const advance = (fraction, commit = true) => {
          p[axis] = start + dist * fraction
          const y = grounded ? heightAt(p.x, p.z, p.y + height) : p.y
          const rise = y - p.y
          // A seam or a curb has a physical height, not a per-frame
          // height. Keep the same climb allowance at 15 and 120 fps.
          const step = Math.max(0.26, Math.min(0.48, height * 0.23))
          if (rise > step) return false
          const follow = grounded && rise >= -step
          if (!clear(p.x, p.z, follow ? y : p.y, r, height)) return false
          if (commit) {
            if (follow) p.y = y
            else grounded = false
          }
          return true
        }
        if (advance(1)) continue
        // Advance right up to contact. Drop only the blocked component,
        // leaving the other axis free for strafing along a wall.
        let lo = 0, hi = 1
        for (let j = 0; j < 6; j++) {
          const mid = (lo + hi) * 0.5
          if (advance(mid, false)) lo = mid
          else hi = mid
        }
        advance(lo)
        a.speed[axis] = 0
      }
    }
    if (clear(p.x, p.z, p.y, r, height)) (a.safe ??= p.clone()).copy(p)
    let floor = heightAt ? heightAt(p.x, p.z, p.y + height) : 0
    for (const b of blocks)
      if (p.y >= b.h - 0.001 && overlaps(p.x, p.z, r, b)) floor = Math.max(floor, b.h)
    return floor
  }
  return { move, recover, clear, overhead }
}

// Search both ends together. The fixed clearance covers the widest measured
// form and keeps both peers on the same pair, independent of their loadouts.
export function edgeSpawn([width, depth], groundAt, clear) {
  const margin = Math.min(7, depth * 0.15)
  const edge = depth - margin
  let best, cost = Infinity
  function score(x, z) {
    const floor = groundAt(x, z)
    if (!Number.isFinite(floor) || !clear(x, z, floor, 1.1)) return Infinity
    const length = Math.hypot(x, z)
    const dx = x / length, dz = z / length
    let penalty = 0, previous = floor
    // Walk the first eight metres inwards and reserve a camera path behind.
    for (let i = 1; i <= 16; i++) {
      const d = i * 0.5, u = x - d * dx, v = z - d * dz
      const h = groundAt(u, v)
      if (!clear(u, v, previous, 1) || Math.abs(h - previous) > 0.4) {
        penalty += 80 - i * 3
        break
      }
      penalty += Math.abs(h - previous) * 1.5
      previous = h
    }
    for (let d = 0.5; d <= Math.min(margin, 6.5); d += 0.5) {
      const u = x + d * dx + dz * 0.19 * d, v = z + d * dz - dx * 0.19 * d
      if (!clear(u, v, floor + 0.5 + 0.24 * d, 0.24)) {
        penalty += 28 - d * 3
        break
      }
    }
    return penalty
  }
  for (let inset = 0; inset < edge && inset <= cost; inset += 2) {
    const z = edge - inset
    for (let i = 0; i <= width - 3; i += 2) {
      const base = inset + i * 0.15
      if (base >= cost) break
      for (const x of i ? [i, -i] : [0]) {
        const a = score(x, z)
        if (a + base >= cost) continue
        const value = base + a + score(-x, -z) + Math.abs(groundAt(x, z) - groundAt(-x, -z))
        if (value < cost) {
          cost = value
          best = {x, z}
        }
      }
    }
  }
  return best
}
