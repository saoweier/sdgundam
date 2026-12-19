import { Vector3 } from 'three'

// Bake vertical intervals per prop, not a solid column from the highest
// triangle down to the ground. A beam, the camera and a walking pilot can
// all use the gap below a raised deck. Coordinates here are stage-local.
export function bakeSurfaces(decks, bounds, base) {
  const grid = 10
  const half = Math.ceil((Math.max(...bounds) + 2) * grid)
  const side = half * 2 + 1,
    cells = side * side
  const top = new Float32Array(cells).fill(-Infinity)
  const bottom = new Float32Array(cells).fill(Infinity)
  // Most cells contain at most one prop. Only allocate extra intervals
  // for genuine overlaps (e.g. a bridge passing over a second platform).
  const lower = new Map()
  const high = new Float32Array(cells).fill(-Infinity)
  const low = new Float32Array(cells).fill(Infinity)
  const touched = []
  let peak = -Infinity
  for (const obj of decks) {
    const {
      index,
      attributes: { position },
    } = obj.geometry
    let foot = Infinity
    const verts = Array.from({ length: position.count }, (_, i) => {
      const v = new Vector3().fromBufferAttribute(position, i).applyMatrix4(obj.matrix)
      foot = Math.min(foot, v.y)
      return v
    })
    for (let i = 0; i < index.count; i += 3) {
      const a = verts[index.getX(i)],
        b = verts[index.getX(i + 1)],
        c = verts[index.getX(i + 2)]
      const det = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z)
      if (Math.abs(det) < 1e-6) continue
      const min = (k) => Math.max(0, Math.floor(Math.min(a[k], b[k], c[k]) * grid) + half)
      const max = (k) => Math.min(side - 1, Math.ceil(Math.max(a[k], b[k], c[k]) * grid) + half)
      const x0 = min('x'),
        x1 = max('x'),
        z1 = max('z')
      for (let r = min('z'); r <= z1; r++)
        for (let col = x0; col <= x1; col++) {
          const x = (col - half) / grid - c.x,
            z = (r - half) / grid - c.z
          const u = ((b.z - c.z) * x + (c.x - b.x) * z) / det
          const v = ((c.z - a.z) * x + (a.x - c.x) * z) / det
          if (u < -0.0001 || v < -0.0001 || u + v > 1.0001) continue
          const k = r * side + col
          if (high[k] === -Infinity) touched.push(k)
          const y = u * a.y + v * b.y + (1 - u - v) * c.y
          high[k] = Math.max(y, high[k])
          low[k] = Math.min(y, low[k])
        }
    }
    for (const k of touched) {
      const roof = high[k]
      // Closed meshes have an underside. Open building shells only have
      // a roof at this sample, so use their actual foundation as the base.
      const floor = Math.min(roof - 0.065, roof - low[k] > 0.005 ? low[k] : foot)
      high[k] = -Infinity
      low[k] = Infinity
      peak = Math.max(peak, roof)
      if (top[k] === -Infinity) {
        top[k] = roof
        bottom[k] = floor
      } else if (floor <= top[k] + 0.02 && roof >= bottom[k] - 0.02) {
        top[k] = Math.max(top[k], roof)
        bottom[k] = Math.min(bottom[k], floor)
      } else {
        const list = lower.get(k) || []
        if (roof > top[k]) {
          list.push(bottom[k], top[k])
          top[k] = roof
          bottom[k] = floor
        } else list.push(floor, roof)
        lower.set(k, list)
      }
    }
    touched.length = 0
  }
  function layer(k, head) {
    if (head >= bottom[k]) return top[k]
    const list = lower.get(k)
    let y = -Infinity
    if (list) for (let i = 0; i < list.length; i += 2) if (head >= list[i]) y = Math.max(y, list[i + 1])
    return y
  }
  function groundAt(x, z, head = Infinity) {
    const u = x * grid + half,
      v = z * grid + half
    const ground = base(x, z)
    if (u < 0 || v < 0 || u >= side - 1 || v >= side - 1) return ground
    const i = Math.floor(u),
      j = Math.floor(v),
      k = j * side + i
    const a = layer(k, head),
      b = layer(k + 1, head),
      c = layer(k + side, head),
      d = layer(k + side + 1, head)
    // Diagonally inclined ramps may rise more than a curb across the
    // diagonal even though each grid edge is continuous. Check each axis.
    if (!(Math.max(Math.abs(a - b), Math.abs(a - c), Math.abs(d - b), Math.abs(d - c)) < 0.16))
      return Math.max(ground, layer(Math.round(v) * side + Math.round(u), head))
    const dx = u - i,
      dz = v - j
    return Math.max(ground, (a + (b - a) * dx) * (1 - dz) + (c + (d - c) * dx) * dz)
  }
  function ceilingAt(x, z, feet) {
    const k = Math.round(z * grid + half) * side + Math.round(x * grid + half)
    let cap = bottom[k] > feet ? bottom[k] : Infinity
    const list = lower.get(k)
    if (list) for (let i = 0; i < list.length; i += 2) if (list[i] > feet) cap = Math.min(cap, list[i])
    return cap
  }
  return { groundAt, ceilingAt, peak }
}
