import * as T from 'three'
import { studioMat } from './effects.js'
const white = 0xffffff,
  cyan = 0x43ddff
const blend = {
  transparent: true,
  blending: T.AdditiveBlending,
  depthWrite: false,
  fog: false,
  toneMapped: false,
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const V = () => new T.Vector3()
const fraction = (n) => n - Math.floor(n)
export function skillTint(skill, fx) {
  const layer = fx?.def(skill.effect)[0]
  const tint = layer?.color?.clone() || new T.Color(skill.hp < 100 ? 0xffcb46 : cyan)
  if (tint.r + tint.g + tint.b < 0.08 || Math.min(tint.r, tint.g, tint.b) > 0.9)
    tint.set(skill.hp < 100 ? 0xffba46 : cyan)
  // Keep dark source tints legible over both hangar steel and sunlit terrain.
  const hsl = tint.getHSL({})
  return tint.setHSL(hsl.h, Math.max(.74, hsl.s), Math.max(.56, hsl.l))
}
function sprite(g, map, color, soft = false) {
  const obj = new T.Sprite(new T.SpriteMaterial({ ...blend, map, color }))
  if (soft) studioMat(obj.material)
  obj.renderOrder = soft ? 2 : 4
  g.add(obj)
  return obj
}
function ring(parent, inner, outer) {
  const geometry = new T.RingGeometry(inner, outer, 80, 4)
  const rgba = []
  for (const alpha of [0, 0.23, 0.95, 0.44, 0]) {
    for (let i = 0; i <= 80; i++) {
      const arc = 0.65 + 0.35 * Math.cos(i * Math.PI / 10)
      rgba.push(1, 1, 1, alpha * arc)
    }
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(rgba, 4))
  const obj = new T.Mesh(geometry, new T.MeshBasicMaterial({
    ...blend, blending: T.NormalBlending, side: T.DoubleSide, vertexColors: true,
  }))
  obj.material.forceSinglePass = true
  obj.rotation.x = -Math.PI / 2
  parent.add(obj)
  return obj
}
// Each fighter owns a fixed budget of glow layers and a single point cloud.
// No allocations proportional to fire rate or to the number of bones.
export function particles(scene, a) {
  const root = new T.Group()
  scene.add(root)
  const swirls = new T.Group()
  root.add(swirls)
  const halo = sprite(swirls, null, cyan, true),
    flare = sprite(swirls, null, white)
  const ripple = ring(swirls, 0.925, 1),
    wave = ring(swirls, 0.87, 1)
  const sparks = Array.from({ length: 10 }, () => sprite(swirls, null, cyan))
  const plumes = Array.from({ length: 8 }, () => ({
    glow: sprite(root, null, cyan, true),
    fire: sprite(root, null, white),
    star: sprite(root, null, cyan),
  }))
  // Each plume is a tapered fan attached to a booster socket. Its tip
  // trails the velocity vector, with the wing nozzles flaring outwards.
  const exhaust = new T.BufferGeometry()
  const coords = new Float32Array(8 * 3 * 3),
    rgb = new Float32Array(8 * 3 * 4)
  exhaust.setAttribute('position', new T.BufferAttribute(coords, 3).setUsage(T.DynamicDrawUsage))
  exhaust.setAttribute('color', new T.BufferAttribute(rgb, 4).setUsage(T.DynamicDrawUsage))
  const fans = new T.Mesh(
    exhaust,
    new T.MeshBasicMaterial({ ...blend, blending: T.NormalBlending, side: T.DoubleSide, vertexColors: true }),
  )
  fans.frustumCulled = false
  fans.material.forceSinglePass = true
  root.add(fans)
  const lateral = V(),
    tip = V()
  const count = 96,
    pos = new Float32Array(count * 3),
    colors = new Float32Array(count * 3)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('color', new T.BufferAttribute(colors, 3).setUsage(T.DynamicDrawUsage))
  const cloud = new T.Points(geometry, new T.PointsMaterial({ ...blend, vertexColors: true, size: 0.13 }))
  cloud.frustumCulled = false
  root.add(cloud)
  const origin = V(),
    trail = V(),
    tmp = V()
  const palette = [0x53eaff, 0x9b93ff, 0x55ffce, 0x64baff, 0x98f4ff]
  let source = null,
    key = '',
    age = 10,
    charge = 0,
    tint = new T.Color(cyan),
    jet = new T.Color(),
    pattern = []
  function setTexture(obj, map) {
    obj.material.map = map
    obj.material.needsUpdate = true
  }
  function update(t, dt, hidden) {
    const fx = a.model.asset?.fx
    root.visible = !!fx && !hidden && a.hp > 0 && !a.down
    if (!root.visible) return
    const active = a.litSkills || []
    const skill = active.at(-1)?.chip && active.length > 1 ? active.at(-2) : active.at(-1)
    const fresh = source !== a.model
    if (fresh) {
      source = a.model
      jet.set(palette[(a.u.card?.id || 0) % palette.length])
      const c = fx.jetColor
      if (c) jet.lerp(c, 0.29)
      for (const p of plumes) {
        setTexture(p.glow, fx.image(22))
        p.glow.material.color.copy(jet)
        setTexture(p.fire, fx.image(22))
        setTexture(p.star, fx.image(371))
        p.star.material.color.copy(jet)
      }
      setTexture(halo, fx.image(22))
      setTexture(flare, fx.image(27))
      setTexture(cloud, fx.image(22))
    }
    const id = active.map((s) => s.id).join('/')
    if (fresh || id !== key) {
      const added = active.some((s) => !key.split('/').includes(String(s.id)))
      key = id
      age = added ? 0 : 3
      pattern = active.flatMap((s) => fx.def(s.effect)).filter((l) => fx.maps.has(l.tex))
      tint = skill ? skillTint(skill, fx) : jet.clone()
      for (const obj of [halo, flare, wave, ripple]) obj.material.color.copy(tint)
      sparks.forEach((s, i) => {
        const l = pattern[i % pattern.length]
        setTexture(s, fx.image(l?.tex || 22))
        s.material.color.copy(l?.color || tint)
      })
    }
    age += dt
    const u = a.size
    root.position.copy(a.p)
    swirls.visible = !!skill
    const pop = reduced ? 0 : Math.max(0, 1 - age / 1.2)
    const landing = a.ground ? 0 : 0.18
    charge += ((a.powered || a.lift ? 1 : landing) - charge) * (1 - Math.exp(-dt * 17))
    const power = skill?.hp < 100 || active.length > 1 ? 1 : 0.8
    if (skill) {
      halo.position.set(0, 1.68 * u, 0)
      halo.scale.setScalar((6.1 + pop * 2.5) * u)
      halo.material.opacity = (0.36 + 0.06 * Math.sin(t * 4)) * power + pop * 0.37
      flare.position.copy(halo.position)
      flare.scale.set(9.5 * u, 1.12 * u, 1)
      flare.material.opacity = pop * 1.12
      wave.position.y = u * 0.23
      // After ignition, leave a colored rim on the ground under the unit.
      wave.rotation.z = reduced ? 0 : t * 1.8
      wave.scale.setScalar((1.65 + 4 * pop * (1 - pop) * 2.4) * u)
      wave.material.opacity = 0.48 * power + pop * 0.46
      ripple.rotation.z = reduced ? 0 : -t * 2
      ripple.scale.setScalar((1.45 + Math.sin(t * 3) * 0.12) * u)
      ripple.position.y = (0.25 + fraction(t * 0.67) * 3.2) * u
      ripple.material.opacity = Math.sin(fraction(t * 0.67) * Math.PI) * power * 0.72
      sparks.forEach((s, i) => {
        const k = fraction(t * 0.55 + i * 0.382)
        const r = (1.15 + 0.59 * Math.sin(k * Math.PI) + pop * 0.8) * u
        const angle = t * 0.85 + i * 2.4
        const l = pattern[i % pattern.length]
        s.position.set(r * Math.cos(angle), u * (0.1 + k * 3.95), r * Math.sin(angle))
        const width = T.MathUtils.clamp(l?.size || 0.68, 0.66, 1.42) * u * (1 + pop * 0.6)
        s.scale.set(width, width * 1.42, 1)
        s.material.rotation = angle * 0.22
        s.material.opacity = (0.96 * power + pop * 0.72) * Math.sin(k * Math.PI)
      })
    }
    const out = source.emitters()
    const n = Math.max(1, Math.min(out.length, plumes.length))
    origin.set(0, 1.65 * u, 0)
    trail.copy(a.speed).setY(a.vy).multiplyScalar(-0.13)
    if (trail.lengthSq() < 0.01) trail.set(0, 0, -0.38).applyQuaternion(a.model.root.quaternion)
    lateral.set(1, 0, 0).applyQuaternion(a.model.root.quaternion)
    fans.visible = charge > 0.08
    exhaust.setDrawRange(0, n * 3)
    for (let i = 0; i < plumes.length; i++) {
      const p = plumes[i],
        b = out[Math.floor((i * out.length) / n)] || origin
      const enabled = i < n && charge > 0.025
      for (const s of [p.fire, p.glow, p.star]) s.visible = enabled
      if (!enabled) continue
      const w = (1 + 0.08 * Math.sin(t * 36 + i)) * charge * u * (n < 4 ? 1.32 : 1)
      const spread = b.dot(lateral)
      tip.copy(b).addScaledVector(trail, 0.53 * charge)
      tip.addScaledVector(lateral, spread * 0.88 * charge)
      tip.y += ((b.y - 1.9 * u) * 1.4 - 0.48) * charge
      const length = tip.distanceTo(b)
      if (length > 3.5 * u) tip.lerp(b, 1 - (3.5 * u) / length)
      const r = 0.22 * w
      tmp.copy(b).addScaledVector(lateral, -r)
      tmp.y -= r
      tmp.toArray(coords, i * 9)
      tmp.copy(b).addScaledVector(lateral, r)
      tmp.y += r
      tmp.toArray(coords, i * 9 + 3)
      tip.toArray(coords, i * 9 + 6)
      for (let j = 0; j < 3; j++) {
        const k = i * 12 + j * 4
        rgb[k] = jet.r * 0.42
        rgb[k + 1] = jet.g * 0.9
        rgb[k + 2] = jet.b
        rgb[k + 3] = j === 2 ? 0.04 : charge * 0.88
      }
      p.glow.position.copy(b)
      p.fire.position.copy(b)
      p.star.position.copy(b)
      p.glow.scale.setScalar(w * 3.2)
      p.glow.material.opacity = 0.91
      p.fire.scale.setScalar(w * 0.92)
      p.fire.material.opacity = 1.55
      p.star.scale.setScalar(w * 1.48)
      p.star.material.opacity = 0.82
    }
    exhaust.attributes.position.needsUpdate = exhaust.attributes.color.needsUpdate = true
    const amount = charge > 0.02 ? count : skill ? 32 : 12
    cloud.visible = !!skill || charge > 0.02 || n > 0
    if (!cloud.visible) return
    geometry.setDrawRange(0, amount)
    cloud.material.size = u * ((skill ? 0.44 : 0.31) + pop * 0.2)
    for (let i = 0; i < amount; i++) {
      const wake = i >= 32 || !skill
      const k = fraction(i * 0.6180339 + t * (wake ? 3.8 : 0.82))
      const angle = i * 2.39996 + t * 1.5
      if (wake) {
        const b = out[i % n] || origin
        tmp.copy(b).addScaledVector(trail, k)
        tmp.x += Math.cos(angle) * k * u
        tmp.y += Math.sin(angle) * k * u
      } else {
        const r = u * (1.22 + fraction(i * 0.381) * 0.82 + pop * 1.18)
        tmp.set(Math.cos(angle) * r, (0.16 + 4.25 * k) * u, Math.sin(angle) * r)
      }
      tmp.toArray(pos, i * 3)
      const c = wake ? jet : tint
      const amp = wake ? Math.max(0.14, charge) * (1 - k) * 2.2 : Math.sin(k * Math.PI) * (power + 0.5 + pop)
      colors[i * 3] = c.r * amp
      colors[i * 3 + 1] = c.g * amp
      colors[i * 3 + 2] = c.b * amp
    }
    geometry.attributes.position.needsUpdate = geometry.attributes.color.needsUpdate = true
  }
  return {
    update,
    dispose() {
      root.removeFromParent()
      root.traverse((o) => {
        if (!o.isSprite) o.geometry?.dispose()
        o.material?.dispose()
      })
    },
  }
}
