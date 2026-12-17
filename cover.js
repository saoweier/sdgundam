// A pilot occupies a disc, including while stationary or changing form.
// Keep the height-field props and the explicit boxes in the same test.
export function arenaMotion(blocks, bounds, heightAt) {
  const rim = Array.from({ length: 8 }, (_, i) => [
    Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4),
  ])
  function overlaps(x, z, radius, box) {
    const dx = Math.max(0, Math.abs(x - box.x) - box.w / 2)
    const dz = Math.max(0, Math.abs(z - box.z) - box.d / 2)
    return dx * dx + dz * dz < radius * radius
  }
  function clear(x, z, y, radius) {
    if (Math.abs(x) > bounds[0] || Math.abs(z) > bounds[1]) return false
    for (const b of blocks) if (y < b.h - 0.001 && overlaps(x, z, radius, b)) return false
    if (heightAt) {
      const limit = y + radius * 0.92
      if (heightAt(x, z) > limit) return false
      for (const [dx, dz] of rim)
        if (heightAt(x + radius * dx, z + radius * dz) > limit) return false
    }
    return true
  }
  function recover(a) {
    const p = a.p, r = a.model?.body ? a.model.body.radius * 0.92 : a.size * 1.04
    if (clear(p.x, p.z, p.y, r)) return
    // A wider form or a network correction can start inside a wall. Find
    // the nearest valid exit and check it against ALL adjacent colliders.
    let best = Infinity, x, z
    const offer = (u, v) => {
      const d = (u - p.x) ** 2 + (v - p.z) ** 2
      if (d < best && clear(u, v, p.y, r)) {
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
    if (a.safe) offer(a.safe.x, a.safe.z)
    if (Number.isFinite(best)) {
      p.x = x
      p.z = z
    }
  }
  function move(a, dt) {
    recover(a)
    const p = a.p, r = a.model?.body ? a.model.body.radius * 0.92 : a.size * 1.04
    const steps = Math.max(1, Math.ceil(a.speed.length() * dt / Math.min(0.18, r * 0.6)))
    for (let i = 0; i < steps; i++) {
      for (const axis of ['x', 'z']) {
        if (!a.speed[axis]) continue
        const start = p[axis], dist = a.speed[axis] * dt / steps
        p[axis] += dist
        if (clear(p.x, p.z, p.y, r)) continue
        // Advance right up to contact. Drop only the blocked component,
        // leaving the other axis free for strafing along a wall.
        let lo = 0, hi = 1
        for (let j = 0; j < 6; j++) {
          const mid = (lo + hi) * 0.5
          p[axis] = start + mid * dist
          if (clear(p.x, p.z, p.y, r)) lo = mid
          else hi = mid
        }
        p[axis] = start + lo * dist
        a.speed[axis] = 0
      }
    }
    if (clear(p.x, p.z, p.y, r)) (a.safe ??= p.clone()).copy(p)
    let floor = heightAt ? heightAt(p.x, p.z) : 0
    for (const b of blocks)
      if (p.y >= b.h - 0.001 && overlaps(p.x, p.z, r, b)) floor = Math.max(floor, b.h)
    return floor
  }
  return { move, recover }
}
