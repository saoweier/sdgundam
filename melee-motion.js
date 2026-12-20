import * as T from 'three'
import { bodyFor } from './body.js'

// Both the renderer and the trace use this same blade in studio units.
export const bladeLength = 17 * 0.12
const whipEnd = /^(sld_hr2|sw_head[12])$/
const whipLink = /^(sld_hr1_\d+|road\d+|sw_move_core[12])$/

// Bones are in MOD units. Work on a separate pose so seeking the contact
// frames never changes the rendered pose, blending, jets or muzzle sockets.
const hammerHead = /^(hammer|hammer-02|hhammer_a(063|126)|gnhm(b|c|c01|_l))$/
export const bladeTip = /^beam[ _-]?(sword|saber|blade)[ _-]?\d*$/i
const hand = /^(bip[lr]03|[lr]03([-_]hand|_?[abc])?|bip01 [lr] hand|[lr]0c_[123]a)$/
const edge = /bayonet|sword|saber|blade|katana|knife|axe|claw|scythe|^bs_[a-z]_\d+|(^|_)bs[rl]?\d*$/i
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
    const whip = /鞭/.test(g.name)
    const beamLength = bladeLength * bodyFor(asset.card).top / 3.77
    const kick = /踢|蹴|腿|脚/.test(g.name)
    const fist = /拳|格斗|掌|冲撞/.test(g.name)
    const noHands = !nodes.some((n) => hand.test(n.name))
    // Body strikes use the deployed nose or shield. On Delta the hand
    // bones scale to zero throughout this clip as the aircraft unfolds.
    const nose = {42137:'01',46537:'del1',46696:'sld001'}[g.id]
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
      const hull = name === nose
      const emitter = (g.id === 28402 && /^fire0[12]$/.test(name)) || (g.id === 42756 && name === 'fire')
      // Both Dragon rigs also have a sheathed beamsword. Restrict the
      // contact candidates to the deployed head blades, claws or feet.
      const dragon = (g.id === 42757 && /^01_head_[ab]\d+$/.test(name)) ||
        (g.id === 42759 && /^dra_[lr]$/.test(name))
      if ((g.id === 42757 || g.id === 42759) && !dragon) continue
      if (g.id === 42758 && !hand.test(name)) continue
      // Include the boot meshes and toes, not just their ankle pivots.
      const boot = g.id === 42760 && /^(?:[lr]13|bip01 [lr] toe0)$/.test(name)
      if (g.id === 42760 && !boot && !/^bip[lr]13$/.test(name)) continue
      // 23272.ani deploys both shoulder shields as the two jaws of
      // the GN Claw. The stored hand swords travel under the fuselage.
      const jaw = (g.id === 45425 || g.id === 45235) && /^[lr]_sld0[12]$/.test(name)
      const attachment = boot || dragon || jaw || (/钻/.test(g.name) && /zuantou/.test(name)) ||
        (/风车/.test(g.name) && /^wind mil/.test(name)) ||
        (/破壁器/.test(g.name) && /^r_arm_/.test(name)) ||
        (/俯冲/.test(g.name) && /_wing|^hammer$/.test(name)) ||
        (/格斗|爪/.test(g.name) && /qianzi|maganoikutati/.test(name))
      if ((g.id === 28402 || g.id === 42756) && !emitter) continue
      if (nose && !hull) continue
      const links = []
      if (whip && whipEnd.test(name)) {
        // Trace through the articulated links, not a line from torso to tip.
        for (let j = nodes[i].parent; nodes[j] && whipLink.test(nodes[j].name); j = nodes[j].parent)
          if (!offsets()[j].isEmpty()) links.unshift(j)
      }
      const limb = hand.test(name) || (noHands && /^[lr]02$/.test(name)) || (kick && /^bip[lr]13$/.test(name))
      if (!hull && !attachment && !emitter && !links.length && !head && !limb && !beam && !edge.test(name)) continue
      const box = offsets()[i]
      const offset = box.getCenter(new T.Vector3())
      const base = offset.clone()
      const dims = box.getSize(new T.Vector3())
      const axis = ['x','y','z'][dims.toArray().indexOf(Math.max(...dims.toArray()))]
      const solid = !head && !beam && !limb && !links.length && !box.isEmpty()
      if (solid) {
        const outer = Math.abs(box.max[axis]) > Math.abs(box.min[axis])
        offset[axis] = outer ? box.max[axis] : box.min[axis]
        base[axis] = outer ? box.min[axis] : box.max[axis]
      }
      const thickness = dims.toArray().sort((a,b)=>a-b)[1] * 0.1
      // The MOD contains a centerline for glow blades, not an edge mesh.
      // Use the weapon's transverse field for the collision thickness.
      const beamWidth = Math.min(0.62, Math.max(0.24, (g.axisX || 50) * 0.006))
      const width = emitter ? Math.max(0.24, g.extentA * 0.01) : hull ? Math.min(1.4,thickness) : links.length ? 0.16 : head ? 0.52 : beam ? beamWidth :
        Math.max(limb ? 0.3 : 0.16, Math.min(0.65, thickness))
      candidates.push({ i, name, offset, base, beam, head, limb, links, width, hull, emitter, solid, dummy:box.isEmpty() && !limb && !beam, points: [], paths: [] })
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
        const path = []
        if (c.emitter) {
          // Flamethrower is type 1, but its reach is the jet from the two
          // fire sockets. The table length and spread are approximations.
          path.push(point.clone())
          point.z += g.range / 100
        } else if (c.links.length) {
          for (const id of c.links) {
            const link = offsets()[id].getCenter(new T.Vector3()).applyMatrix4(matrices[id]).multiply(unit)
            path.push(link)
          }
        } else if (c.beam && nodes[c.i].parent >= 0) {
          const parent = new T.Vector3().setFromMatrixPosition(matrices[nodes[c.i].parent]).multiply(unit)
          path.push(point.clone())
          point.addScaledVector(point.clone().sub(parent).normalize(), beamLength)
        } else if (!c.head && !c.limb) {
          path.push(c.base.clone().applyMatrix4(m).multiply(unit))
        }
        const visible = m.getMaxScaleOnAxis() > 0.01 && point.lengthSq() < (c.links.length ? 900 : 100)
        c.points.push(visible ? point : null)
        if (c.links.length && path.length) {
          const tip = point.clone().sub(path.at(-1)).normalize()
          path.push(point, point.clone().addScaledVector(tip, offsets()[c.i].getSize(p).length() * 0.05))
        } else path.push(point)
        c.paths.push(visible ? path : null)
      }
    }
    const hits = (plan.contactPhases || plan.hits.map(h => h / plan.duration)).map(phase => phase * steps)
    const strokes = hits.map((frame, n) => {
      const begin = Math.max(0, Math.floor(Math.max(frame - (hammer ? 9 : 15), n ? (hits[n - 1] + frame) / 2 : 0)))
      const end = Math.min(
        steps,
        Math.ceil(Math.min(frame + (hammer || whip ? 6 : 12), n + 1 < hits.length ? (hits[n + 1] + frame) / 2 : steps)),
      )
      let best = null, score = -Infinity
      for (const c of candidates) {
        const start = c.links.length ? Math.max(begin, Math.floor(frame) - 1) : begin
        const pts = c.points.slice(start, end + 1).filter(Boolean)
        if (pts.length < 2) continue
        const forward = Math.max(...pts.map((v) =>
          v.z - Math.max(0, v.y - 2, -v.y) * 1.3 - Math.abs(v.x) * 0.25))
        const travel = Math.max(...pts.map((v) => v.distanceTo(pts[0])))
        const value = forward + Math.min(1.7, travel) * 0.66 +
          (c.dummy ? -0.35 : 0) + (kick && /beamblade|13$/.test(c.name) ? 0.7 : 0) +
          (c.links.length ? 20 : c.head ? 10 : c.beam && !fist ? 0.46 : c.limb ? 0 : 0.18)
        if (value > score) {
          best = { bone: c.name, head: c.head, points: c.points, frame, pts, start, candidate: c }
          score = value
        }
      }
      if (!best) return null
      const c = best.candidate
      const pieces = []
      // Include the active off-hand blade on dual wield rigs.
      for (const part of candidates) {
        if (part !== c) {
          if (c.links.length || c.hull || (c.head && !part.head)) continue
          if (!part.beam && !part.limb && !part.solid && !part.emitter) continue
          if (!part.paths.slice(begin, end+1).some(path=>path?.some(p=>p.z>0.45 && p.y>=0 && p.y<2.3))) continue
        }
        let prev
        for (let f = best.start; f <= end; f++) {
          const path = part.paths[f]
          if (!path) { prev = null; continue }
          for (let j = 0; j < path.length; j++) {
            if (j) pieces.push([path[j-1], path[j], part.width])
            if (prev && prev[j].distanceTo(path[j]) < 1.65) pieces.push([prev[j], path[j], part.width])
            else if (!j && path.length === 1) pieces.push([path[j], path[j], part.width])
          }
          prev = path
        }
      }
      delete best.candidate
      best.pieces = pieces
      best.width = c.width
      best.kind = c.emitter ? '喷口估算' : c.hull ? '机首' : c.links.length ? '鞭节' : c.head ? '锤头' : c.beam ? '光刃' : c.limb ? '肢体' : '兵器'
      return best
    })
    const result = strokes.every(Boolean) ? { strokes, steps, hammer: strokes.some((h) => h.head) } : null
    cache.set(key, result)
    return result
  }
  return trace
}

// Bounding dimensions only reject distant targets. The narrow test uses
// the segments of the weapon itself at 3 samples per source animation frame.
// The MOD sample and the rendered rig use +Z forward. Rotate a copy of the
// sampled segments so the next attack can reuse the original, level stroke.
export function contactPose(shape, stroke, pitch = 0) {
  if (pitch && stroke?.pieces.length && !shape.orbit) {
    const sin = Math.sin(pitch), cos = Math.cos(pitch)
    const tilt = ({ x, y, z }) => ({ x, y: y*cos + z*sin, z: z*cos - y*sin })
    const pieces = stroke.pieces.map(([a,b,w]) => [tilt(a),tilt(b),w])
    return contactPose(shape, {kind:stroke.kind, width:stroke.width, pieces})
  }
  if (!stroke?.pieces.length) return { ...shape }
  if (stroke.volume?.scale === shape.scale) return stroke.volume

  let reach = 0, low = Infinity, high = -Infinity, min = Math.PI, max = -Math.PI
  for (const [from,to,width] of stroke.pieces) for (const v of [from,to]) {
    const radius = width / 2
    reach = Math.max(reach, Math.hypot(v.x, v.z) + radius)
    low = Math.min(low, v.y - radius)
    high = Math.max(high, v.y + radius)
    const a = Math.atan2(v.x,v.z)
    min = Math.min(min, a)
    max = Math.max(max, a)
  }
  const volume = {
    ...shape, reach, angle: (max-min)/2, bias: (max+min)/2,
    height: (low+high)/2, lift: (high-low)/2,
    kind: stroke.kind, pieces: stroke.pieces, width: stroke.width,
  }
  // A full rotation sweeps the chain as well as the hammer head.
  if (shape.orbit && stroke.head) {
    volume.angle = Math.PI
    volume.pieces = null
  }
  stroke.volume = volume
  return volume
}

// A local ribbon through sampled positions, never a canned alternating arc.
export function motionTrail(root, glow) {
  const white = new T.Color(0xffffff)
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
  spark.name = 'contactGlow'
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
      const hand = stroke.kind === '肢体'
      const pulse = Math.max(0, 1 - Math.abs(f - stroke.frame) / 10)
      material.color.set(stroke.head ? 0xffad44 : color || 0xff4291)
      material.opacity = stroke.head ? 0.94 : 0.8
      const width = stroke.head ? 0.23 : hand ? 0.26 : 0.18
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
        if (!i && (stroke.head || pulse)) {
          spark.visible = true
          spark.material.color.copy(material.color).lerp(white, 0.4)
          spark.material.opacity = stroke.head ? 0.8 : 0.45 + pulse * 0.52
          spark.position.copy(p).multiplyScalar(scale)
          spark.scale.setScalar(scale * ((hand ? 0.68 : 0.42) + pulse * 0.45))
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
