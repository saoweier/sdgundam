import { Vector3, MathUtils } from 'three'
import { intersect } from './ordnance.js'

export function turnAssist(error, dt) {
  const limit = 2.1 * dt
  return MathUtils.clamp(error * (1 - Math.exp(-11.5 * dt)), -limit, limit)
}

// Sweep the boom from the pilot to the desired camera. The height field can
// contain vertical cliffs, so never convert a sampled height into camera pitch.
export function chaseCamera(blocks, terrain) {
  const boxes = blocks.map((b) => ({ ...b, w: b.w + 0.32, d: b.d + 0.32, h: b.h + 0.16 }))
  const sample = new Vector3()
  let fraction = 1
  function move(camera, pivot, dt) {
    const end = camera.position
    const length = pivot.distanceTo(end)
    let limit = 1
    if (terrain) {
      const steps = Math.max(1, Math.ceil(length / 0.14))
      for (let i = 1; i <= steps; i++) {
        sample.lerpVectors(pivot, end, i / steps)
        if (terrain(sample.x, sample.z, sample.y + 0.18) + 0.18 >= sample.y) {
          limit = Math.max(0, (i - 1) / steps - 0.16 / length)
          break
        }
      }
    }
    for (const b of boxes) {
      if (!intersect(pivot, sample.lerpVectors(pivot, end, limit), b)) continue
      let lo = 0,
        hi = limit
      for (let j = 0; j < 10; j++) {
        const mid = (lo + hi) / 2
        if (intersect(pivot, sample.lerpVectors(pivot, end, mid), b)) hi = mid
        else lo = mid
      }
      limit = lo
    }
    fraction = Math.min(limit, MathUtils.lerp(fraction, limit, 1 - Math.exp(-9 * dt)))
    end.lerpVectors(pivot, end, fraction)
    return fraction
  }
  return {
    move,
    get fraction() {
      return fraction
    },
    reset() {
      fraction = 1
    },
  }
}

// Use temporary materials so that shared hangar and opponent surfaces stay untouched.
export function pilotFade() {
  let active = null
  const copies = new Map(),
    parts = []
  function restore() {
    for (const [node, mat] of parts) node.material = mat
    parts.length = 0
    for (const mat of copies.values()) mat.dispose()
    copies.clear()
    active = null
  }
  function copy(m) {
    if (!copies.has(m)) {
      const clone = m.clone()
      clone.onBeforeCompile = m.onBeforeCompile
      clone.transparent = true
      clone.depthWrite = false
      clone.forceSinglePass = true
      copies.set(m, clone)
    }
    return copies.get(m)
  }
  function set(root, opacity, occlude = false) {
    if (active && (root !== active || opacity >= 1)) restore()
    if (opacity >= 1) return
    if (!active) {
      active = root
      root.traverse((node) => {
        const mat = node.material
        if (!mat) return
        parts.push([node, mat])
        node.material = Array.isArray(mat) ? mat.map(copy) : copy(mat)
      })
    }
    for (const [source, clone] of copies) {
      clone.depthWrite = occlude && source.depthWrite
      clone.opacity = source.opacity * opacity
      clone.alphaTest = source.alphaTest * opacity
    }
  }
  return { set, restore }
}
