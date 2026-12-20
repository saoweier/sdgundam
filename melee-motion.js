import * as T from 'three'

// Bones are in MOD units. Work on a separate pose so seeking the contact
// frames never changes the rendered pose, blending, jets or muzzle sockets.
const hammerHead = /^(hammer|hammer-02|hhammer_a(063|126)|gnhm(b|c|c01|_l))$/
const bladeTip = /^beam[ _-]?(sword|saber)[ _-]?\d*$/i
const hand = /^(bip[lr]03|[lr]03([-_]hand|_?[abc])?|bip01 [lr] hand|[lr]0c_[123]a)$/
const edge = /sword|saber|blade|katana|knife|axe|claw|scythe|^bs_[a-z]_\d+|(^|_)bs[rl]?\d*$/i
const unit = new T.Vector3(0.1, 0.1, -0.1)
export function meleeMotions(asset, sample) {
  const { nodes, clips, geometry } = asset
  const cache = new Map()
  let bounds
  function offsets() {
    if (bounds) return bounds
    bounds = nodes.map(() => new T.Box3())
    const { position, skinIndex } = geometry.attributes
    const p = new T.Vector3()
    for (let j = 0; j < position.count; j++)
      bounds[skinIndex.getX(j)].expandByPoint(p.fromBufferAttribute(position, j))
    return bounds
  }
  function trace(g, plan) {
    const clip = clips.get(plan.key)
    if (!g || !clip || !plan.hits) return null
    const key = g.id + '/' + plan.key
    if (cache.has(key)) return cache.get(key)
    const hammer = /流星锤|神锤|破碎球/.test(g.name)
    const kick = /踢|蹴/.test(g.name)
    const fist = /拳|格斗|掌|冲撞/.test(g.name)
    const noHands = !nodes.some((n) => hand.test(n.name))
    const candidates = []
    const chain = new Set()
    for (const [i, { name }] of nodes.entries()) {
      // The dual hilt and sheathed models are hidden by the renderer.
      let hidden = false
      for (let j = i; nodes[j]; j = nodes[j].parent)
        if (/^(r03_bs2|03sr_bs|03sl_bs|br)$/.test(nodes[j].name)) hidden = true
      if (hidden) continue
      const head = hammer && hammerHead.test(name)
      const beam = bladeTip.test(name)
      const limb = hand.test(name) || (noHands && /^[lr]02$/.test(name)) || (kick && /^bip[lr]13$/.test(name))
      if (!head && !limb && !beam && !edge.test(name)) continue
      const box = offsets()[i]
      const offset = box.getCenter(new T.Vector3())
      if (!head && !beam && !limb && !box.isEmpty()) {
        for (const k of ['x', 'y', 'z'])
          offset[k] = Math.abs(box.max[k]) > Math.abs(box.min[k]) ? box.max[k] : box.min[k]
      }
      candidates.push({ i, name, offset, beam, head, limb, points: [] })
      for (let j = i; nodes[j] && !chain.has(j); j = nodes[j].parent) chain.add(j)
    }
    const tracks = new Map(clip.tracks.map((tr) => [tr.id, tr.channels]))
    const matrices = nodes.map(() => new T.Matrix4())
    const rows = [...chain]
      .sort((a, b) => a - b)
      .map((i) => ({
        rest: nodes[i].rest,
        channels: tracks.get(i),
        m: matrices[i],
        parent: matrices[nodes[i].parent],
      }))
    const p = new T.Vector3(),
      q = new T.Quaternion(),
      s = new T.Vector3()
    const steps = Math.min(360, Math.ceil(clip.end * 3))
    for (let j = 0; j <= steps; j++) {
      const f = (j / steps) * clip.end
      for (const { rest, channels, m, parent } of rows) {
        p.copy(rest.position)
        q.copy(rest.quaternion)
        s.copy(rest.scale)
        if (channels) {
          sample(channels[0], s, f)
          sample(channels[1], q, f)
          sample(channels[2], p, f)
        }
        m.compose(p, q, s)
        if (parent) m.premultiply(parent)
      }
      for (const c of candidates) {
        const m = matrices[c.i]
        const point = c.offset.clone().applyMatrix4(m).multiply(unit)
        if (c.beam && nodes[c.i].parent >= 0) {
          // Same direction and length as the emissive blade in imported.js.
          const parent = new T.Vector3().setFromMatrixPosition(matrices[nodes[c.i].parent]).multiply(unit)
          point.addScaledVector(point.clone().sub(parent).normalize(), 0.204)
        }
        c.points.push(m.getMaxScaleOnAxis() > 0.01 && point.lengthSq() < 100 ? point : null)
      }
    }
    const hits = (plan.contactPhases || plan.hits.map(h => h / plan.duration)).map(phase => phase * steps)
    const strokes = hits.map((frame, n) => {
      const begin = Math.max(0, Math.floor(Math.max(frame - 9, n ? (hits[n - 1] + frame) / 2 : 0)))
      const end = Math.min(
        steps,
        Math.ceil(Math.min(frame + 6, n + 1 < hits.length ? (hits[n + 1] + frame) / 2 : steps)),
      )
      let best = null,
        score = -Infinity
      for (const c of candidates) {
        const pts = c.points.slice(begin, end + 1).filter(Boolean)
        if (pts.length < 2) continue
        const forward = Math.max(...pts.map((v) => v.z))
        const travel = Math.max(...pts.map((v) => v.distanceTo(pts[0])))
        const value =
          forward + Math.min(1.7, travel) * 0.66 + (c.head ? 10 : c.beam && !fist ? 0.46 : c.limb ? 0 : 0.18)
        if (value > score) {
          best = { bone: c.name, head: c.head, points: c.points, frame, pts }
          score = value
        }
      }
      return best
    })
    const result = strokes.every(Boolean) ? { strokes, steps, hammer: strokes.some((h) => h.head) } : null
    cache.set(key, result)
    return result
  }
  return trace
}

// Use the sector actually traversed around this cue. Retain a forward core
// for body contact and for rigs with hilt markers but no modeled blade.
export function contactPose(shape, stroke) {
  if (!stroke) return { ...shape }
  const pts = stroke.pts
  const max = Math.max(...pts.map((v) => Math.hypot(v.x, v.z)))
  const scale = shape.scale
  if (shape.orbit) {
    const reach = Math.max(shape.reach, max + 0.2)
    return { ...shape, reach, height: pts.reduce((sum, v) => sum + v.y, 0) / pts.length, lift: 0.48 * scale }
  }
  const front = pts.filter((v) => v.z > 0.25 * scale)
  if (!front.length) return { ...shape }
  const angles = front.map((v) => Math.atan2(v.x, v.z))
  const core = shape.angle * 0.56
  const pad = stroke.head ? 0.24 : 0.34
  const left = Math.max(-1.65, Math.min(-core, Math.min(...angles) - pad))
  const right = Math.min(1.65, Math.max(core, Math.max(...angles) + pad))
  const depth = Math.max(...front.map((v) => v.z))
  const reach = stroke.head
    ? Math.max(1.3 * scale, depth + 0.24)
    : Math.max(shape.reach * 0.85, Math.min(shape.reach * 1.3, depth + shape.reach * 0.44))
  const low = Math.min(...front.map((v) => v.y)),
    high = Math.max(...front.map((v) => v.y))
  // On the compact Breaker Ball swings use the actual arc, not the
  // bounding sector (a diagonal uppercut would otherwise hit out to the side).
  const path = stroke.bone === 'hammer' ? pts : null
  return {
    ...shape,
    path,
    reach,
    angle: (right - left) / 2,
    bias: (right + left) / 2,
    height: (low + high) / 2,
    lift: (high - low) / 2 + Math.max(0.32, shape.lift * 0.65),
  }
}

// A local ribbon through sampled positions, never a canned alternating arc.
export function motionTrail(root, glow) {
  const count = 24
  const geo = new T.BufferGeometry()
  const pos = new T.Float32BufferAttribute(new Float32Array(count * 9), 3)
  geo.setAttribute('position', pos)
  const indices = [],
    colors = []
  for (let i = 0; i < count; i++) {
    const a = (1 - i / count) ** 1.6,
      k = i * 3
    colors.push(a * 0.11, a * 0.11, a * 0.11, a, a, a, a * 0.34, a * 0.34, a * 0.34)
    if (i) for (let j = k; j < k + 2; j++) indices.push(j - 3, j - 2, j, j, j - 2, j + 1)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  const material = new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
  })
  const mesh = new T.Mesh(geo, material)
  mesh.frustumCulled = false
  const spark = glow()
  spark.material = spark.material.clone()
  root.add(mesh, spark)
  mesh.visible = spark.visible = false
  const p = new T.Vector3()
  return {
    draw(track, phase, scale, color) {
      mesh.visible = spark.visible = false
      if (!track) return
      const f = phase * track.steps
      const stroke = track.strokes.reduce((a, b) => (Math.abs(a.frame - f) < Math.abs(b.frame - f) ? a : b))
      if (!stroke.head && Math.abs(f - stroke.frame) > 13) return
      const list = stroke.points
      material.color.set(stroke.head ? 0xffad44 : color || 0xff4291)
      material.opacity = stroke.head ? 0.94 : 0.8
      const width = stroke.head ? 0.23 : 0.16
      let stop = false
      for (let i = 0; i < count; i++) {
        const j = Math.max(0, f - i * (stroke.head ? 0.42 : 0.35))
        const n = Math.floor(j),
          v = list[n],
          w = list[n + 1] || v
        if (!i && !v) return
        if (!v || (i && p.distanceTo(v) > 1.65)) stop = true
        if (!stop) p.copy(v).lerp(w, j - n)
        const r = width * (1 - i / count),
          k = i * 3
        for (let b = -1; b <= 1; b++) {
          const a = scale * (1 + (b * r) / Math.max(0.5, Math.hypot(p.x, p.z)))
          pos.setXYZ(k + b + 1, p.x * a, (p.y + b * r * 0.63) * scale, p.z * a)
        }
        if (!i && stroke.head) {
          spark.visible = true
          spark.material.color.set(0xffbd5b)
          spark.material.opacity = 0.62
          spark.position.copy(p).multiplyScalar(scale)
          spark.scale.setScalar(scale * 0.66)
        }
      }
      mesh.visible = true
      pos.needsUpdate = true
    },
    dispose() {
      geo.dispose()
      material.dispose()
      spark.material.dispose()
    },
  }
}
