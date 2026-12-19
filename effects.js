import * as T from 'three'
const plane = new T.PlaneGeometry(1, 1),
  white = 0xffffff
const additive = {
  transparent: true,
  blending: T.AdditiveBlending,
  depthWrite: false,
  fog: false,
  toneMapped: false,
}
const vec = () => new T.Vector3()
// A transparent canvas is composited over the light hangar UI. Convert
// intensity masks to alpha there so black texels never obscure the background.
export function studioMat(mat) {
  mat.blending = T.NormalBlending
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <colorspace_fragment>',
      `
 float lumaMask = max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
 gl_FragColor.a = clamp(gl_FragColor.a * smoothstep(0.012,0.58,lumaMask),0.,1.);
 gl_FragColor.rgb = gl_FragColor.rgb/max(lumaMask,.08);
 #include <colorspace_fragment>`,
    )
  }
}
function glow(parent, map, color, mode = T.AdditiveBlending) {
  const sprite = new T.Sprite(new T.SpriteMaterial({ ...additive, map, color, blending: mode }))
  if (parent.userData.studio) studioMat(sprite.material)
  sprite.renderOrder = 5
  parent.add(sprite)
  return sprite
}
function update(obj, x, y, alpha, rotation = 0) {
  obj.scale.set(x, y, 1)
  obj.material.opacity = Math.max(0, alpha)
  obj.material.rotation = rotation
}
function clean(group) {
  group.removeFromParent()
  group.traverse((obj) => obj.material?.dispose())
}
export function flash(parent, profile, position) {
  const { muzzle, image, color, big } = profile
  const group = new T.Group()
  group.position.copy(position)
  group.userData.studio = !parent.isScene
  parent.add(group)
  const size =
    (profile.size ?? 1) *
    (profile.family === 'cannon' ? 1.02 : big ? 1.34 : 1) *
    (group.userData.studio ? 0.72 : profile.rapid ? 1.28 : 1.56) *
    T.MathUtils.clamp((muzzle[0]?.size || 0.4) * 2, 0.7, 1.32)
  const tint = color.clone().lerp(new T.Color(white), 0.08)
  tint.r **= 2
  tint.g **= 2
  tint.b **= 2
  const halo = glow(group, image(22), color)
  const star = glow(group, image(muzzle[0]?.tex || 1468), tint)
  const ring = glow(group, image(muzzle.find((l) => l.tex.endsWith('1466.txr'))?.tex || 1466), color)
  const core = glow(group, image(22), white)
  const streak = glow(group, image(27), tint)
  const life = T.MathUtils.clamp((muzzle[0]?.life || 0.16) * 1.8, 0.22, 0.34)
  const accent = glow(group, image(22), color, T.NormalBlending)
  studioMat(accent.material)
  accent.renderOrder = 3
  const spokes = glow(group, image(371), color)
  const flares = [...new Set(profile.layers?.map((l) => l.tex))]
    .filter((tex) => /0382|0384|0666|1637|1641|0776|0768|0028/.test(tex))
    .slice(0, 5)
    .map((tex) => glow(group, image(tex), color))
  return {
    group,
    life,
    dispose: () => clean(group),
    draw(age) {
      const t = T.MathUtils.clamp(age / life, 0, 1),
        a = (1 - t) ** (profile.family === 'cannon' ? 3 : 1)
      update(accent, 2.9 * size, 2.9 * size, a * 0.7)
      update(spokes, 3.5 * size, 3.5 * size, a * 0.95, t * 2)
      flares.forEach((s, i) => {
        const r = (1.75 + i * 0.45 + t) * size
        update(s, r, r, a * 0.68, t * (i % 2 ? 3 : -3) + i)
      })
      update(core, 0.8 * size, 0.8 * size, a * 1.8)
      update(halo, 3.1 * size, 3.1 * size, a * 1.12)
      const radius = (1.32 + 0.88 * t) * size
      update(star, radius, radius, a * 1.6, t * 0.74)
      update(ring, radius, radius, a * a * 1.28)
      update(streak, 6.8 * size, 0.78 * size, a * 1.04, 0.07)
    },
  }
}
// Camera-facing ribbon. The head and tail remain in world space as the camera turns.
function ribbon(g, map, color, width, opacity) {
  const mat = new T.MeshBasicMaterial({ ...additive, map, color, side: T.DoubleSide, opacity })
  if (g.userData.studio) studioMat(mat)
  mat.forceSinglePass = true
  const obj = new T.Mesh(plane, mat)
  obj.renderOrder = 4
  g.add(obj)
  const look = vec(),
    across = vec(),
    axis = vec(),
    normal = vec(),
    basis = new T.Matrix4()
  return (a, b, cam, fade) => {
    axis.subVectors(b, a)
    const length = axis.length()
    obj.visible = length > 0.001
    if (!obj.visible) return
    obj.position.lerpVectors(a, b, 0.5)
    axis.normalize()
    look.subVectors(cam, obj.position)
    across.crossVectors(axis, look).normalize()
    if (across.lengthSq() < 0.001) across.set(1, 0, 0)
    normal.crossVectors(across, axis)
    obj.quaternion.setFromRotationMatrix(basis.makeBasis(across, axis, normal))
    obj.scale.set(width, length, 1)
    mat.opacity = opacity * fade
  }
}
// This mesh has a shared texture and points along local -Z in the data.
function shellBolt(group, { body, image, size = 1 }) {
  let mesh
  if (body) {
    mesh = new T.Mesh(
      body.geometry,
      new T.MeshLambertMaterial({
        vertexColors: true,
        map: image(body.tex),
        side: T.DoubleSide,
        transparent: true,
      }),
    )
    mesh.scale.setScalar(size)
    group.add(mesh)
  }
  const wake = ribbon(group, image(27), new T.Color(0xff761c), Math.max(0.66, size), 1.36)
  const plume = glow(group, image(22), 0xff8626)
  const flame = glow(group, image(27), 0xffdf8d)
  const smoke = Array.from({ length: 10 }, (_, i) => {
    const s = glow(group, image(i % 2 ? 101 : 331), 0xb8a99a)
    studioMat(s.material)
    s.material.color.set(0xd5d9e3)
    s.renderOrder = 3
    return s
  })
  const dir = vec(),
    rear = vec(),
    forward = new T.Vector3(0, 0, -1)
  return {
    group,
    dispose: () => clean(group),
    draw(a, b, cam, fade = 1) {
      dir.subVectors(b, a).normalize()
      rear.copy(b).addScaledVector(dir, -0.87 * size)
      if (mesh) {
        mesh.position.copy(b).addScaledVector(dir, -0.46 * size)
        mesh.quaternion.setFromUnitVectors(forward, dir)
        mesh.material.opacity = fade
      }
      wake(a, rear, cam, fade)
      plume.position.copy(rear)
      flame.position.copy(rear)
      update(plume, 2.2, 2.2, 1.5 * fade)
      update(flame, 2.25, 0.85, 1.88 * fade)
      smoke.forEach((s, i) => {
        const u = i / 10,
          r = 0.63 + u * 1.03
        s.position.lerpVectors(rear, a, u)
        s.position.y += u * u * 0.22
        update(s, r, r, fade * (1 - u) * 0.75, i * 2.47)
      })
    },
  }
}
const shockGeometry = new T.RingGeometry(0.93, 1, 56)
const streakGeometry = (() => {
  const points = []
  for (let i = 0; i < 22; i++) {
    const a = i * 2.4,
      h = 0.11 + (i % 8) * 0.1,
      r = Math.sqrt(1 - h * h) * (0.58 + (0.42 * (i % 3)) / 2)
    for (const k of [0.57, 1]) points.push(k * r * Math.cos(a), k * h, k * r * Math.sin(a))
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  return geometry
})()
const pulseGeometry = new T.SphereGeometry(1, 24, 16)
function blastWave(group) {
  const streaks = new T.LineSegments(
    streakGeometry,
    new T.LineBasicMaterial({ color: 0xffdb76, transparent: true, depthWrite: false, toneMapped: false }),
  )
  const pulse = new T.Mesh(
    pulseGeometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { age: { value: 0 } },
      vertexShader: `varying float edge;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      edge=1.-clamp(dot(normalize(normalMatrix*normal),normalize(-p.xyz)),0.,1.);
      gl_Position=projectionMatrix*p;
    }`,
      fragmentShader: `uniform float age; varying float edge;
    void main(){
      float glow=pow(edge,2.);
      vec3 c=mix(vec3(1.,.23,.025),vec3(1.,.94,.45),glow);
      gl_FragColor=vec4(c,(.055+.59*glow)*(1.-age));
    }`,
    }),
  )
  group.add(streaks, pulse)
  return (progress, radius) => {
    pulse.scale.setScalar(radius * (1 - (1 - progress) ** 2))
    pulse.material.uniforms.age.value = progress
    streaks.scale.setScalar(radius * Math.sqrt(progress) * 1.15)
    streaks.position.y = -radius * progress * progress * 0.52
    streaks.material.opacity = 1 - progress
    pulse.visible = streaks.visible = progress < 1
  }
}
// A billboard plume inside the ground shockwave.
function fireCloud(group, radius) {
  const fire = new T.Mesh(
    plane,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      uniforms: { age: { value: 0 } },
      vertexShader: `varying vec2 coord;
 void main(){
   coord=uv*2.-1.;
   vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
   gl_Position=projectionMatrix*p;
 }`,
      fragmentShader: `varying vec2 coord;uniform float age;
 float hash2(vec2 p){return fract(sin(dot(p,vec2(132.31,21.91)))*4321.21);}
 float n(vec2 p){
   vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash2(a),hash2(a+vec2(1,0)),f.x),mix(hash2(a+vec2(0,1)),hash2(a+1.),f.x),f.y);
 }
 void main(){
   vec2 p=coord*3.-vec2(0.,age*3.6);
   float noiseVal=.53*n(p)+.32*n(p*2.32)+.15*n(p*5.23);
   float d=length(coord)+.74*(noiseVal-.5);
   float hot=1.-smoothstep(.35,.95,d+1.32*age-.25);
   vec3 c=mix(vec3(.22,.21,.23),vec3(1.,.24,.035),smoothstep(.04,.34,hot));
   c=mix(c,vec3(1.,.88,.28),smoothstep(.32,.83,hot));
   c=mix(c,vec3(1.,1.,.94),smoothstep(.86,1.,hot));
   gl_FragColor=vec4(c,(1.-smoothstep(.47,.91,d))*(1.-smoothstep(.26,.96,age))*(.64+.36*hot));
 }`,
    }),
  )
  fire.renderOrder = 4
  group.add(fire)
  return (f) => {
    fire.material.uniforms.age.value = f
    fire.position.y = radius * (0.06 + 0.69 * f)
    fire.scale.setScalar(radius * (0.26 + 1.5 * Math.sqrt(Math.min(1, f * 2.7))))
  }
}
function explosion(parent, { image, radius }, pos, intensity) {
  const group = new T.Group()
  group.position.copy(pos)
  parent.add(group)
  const front =
    radius && parent.isScene
      ? new T.Mesh(
          shockGeometry,
          new T.MeshBasicMaterial({
            color: 0xffb246,
            transparent: true,
            depthWrite: false,
            side: T.DoubleSide,
            toneMapped: false,
          }),
        )
      : null
  const wave = front && blastWave(group)
  const plume = front && fireCloud(group, radius)
  if (front) {
    front.rotation.x = -Math.PI / 2
    front.position.y = 0.04
    group.add(front)
  }
  const light = glow(group, image(22), 0xffa33a)
  const ring = glow(group, image(804), 0xffdb83)
  const puffs = Array.from({ length: 7 }, (_, i) => {
    const s = glow(group, image(i % 2 ? 334 : 803), i % 2 ? 0xbdaa99 : 0xffead4, T.NormalBlending)
    if (i % 2) studioMat(s.material)
    const a = i * 2.4
    return { s, x: Math.cos(a), y: Math.sin(a) }
  })
  return {
    group,
    life: 0.69,
    dispose: () => clean(group),
    draw(age) {
      const t = Math.min(1, age / 0.69),
        r = intensity * Math.sqrt(t)
      if (front) {
        const progress = Math.min(1, t * 1.85)
        wave(progress, radius)
        plume(t)
        front.scale.setScalar(radius * (1 - (1 - progress) ** 2))
        front.material.opacity = 0.9 * (1 - progress * progress)
      }
      update(light, 9 * intensity, 9 * intensity, 2.2 * Math.max(0, 1 - 2.45 * t))
      update(ring, 8 * r, 5 * r, 1.86 * Math.max(0, 1 - t * 2))
      puffs.forEach(({ s, x, y }, i) => {
        const spread = front ? 1.8 : 1
        s.position.set(x * r * 1.4 * spread, (y * 1.23 + t + (front ? 0.64 : 0)) * r * spread, x * y * r)
        const scale = (1 + 2.4 * r) * (i === 0 ? 1.3 : 1)
        update(s, scale, scale, Math.min(1, (1 - t) * 2) * (i % 2 ? 0.74 : 1), x + t * y)
      })
    },
  }
}
// A camera almost parallel to a billboard sees only its edge. Keep a
// capped, world-space core behind the ZFX ribbons at every viewing angle.
const tube = new T.CylinderGeometry(0.5, 0.5, 1, 20)
const up = new T.Vector3(0, 1, 0)
function beamCore(group, tint, width) {
  const axis = vec()
  const layers = [
    [tint, 1.13, 0.2],
    [tint, 1, 0.65],
    [tint.clone().lerp(new T.Color(white), 0.33), 0.76, 0.63],
    [white, 0.53, 0.95],
  ].map(([color, scale, opacity], i) => {
    const obj = new T.Mesh(tube, new T.MeshBasicMaterial({...additive, color, blending: T.NormalBlending}))
    obj.renderOrder = 2 + i * 0.5
    group.add(obj)
    return {obj, diameter: width * scale, opacity}
  })
  return (a, b, fade) => {
    const length = axis.subVectors(b, a).length()
    axis.normalize()
    for (const {obj, diameter, opacity} of layers) {
      obj.visible = length > 0.001
      obj.position.lerpVectors(a, b, 0.5)
      obj.quaternion.setFromUnitVectors(up, axis)
      obj.scale.set(diameter, length, diameter)
      obj.material.opacity = fade * opacity
    }
  }
}

export function bolt(parent, profile, enemy = false) {
  const { image, trace, big, rapid } = profile
  const group = new T.Group()
  group.userData.studio = !parent.isScene
  parent.add(group)
  if (profile.kind === 'shell') return shellBolt(group, profile)
  const tint = enemy ? new T.Color(0xff673d) : profile.color.clone()
  if (!enemy && trace) tint.lerp(trace.color, 0.18)
  tint.r **= 3
  tint.g **= 3
  tint.b **= 3
  const diameter =
    profile.shape?.width ??
    Math.max(profile.salvo ? 0.5 : 0.8, profile.size ?? 1) *
      (rapid ? 0.16 : big ? 0.44 : 0.255) *
      T.MathUtils.clamp((trace?.size || 0.6) / 0.6, 0.78, 1.1)
  const cannon = profile.family === 'cannon'
  const cluster = profile.family === 'scatter' || profile.family === 'pods'
  // Keep the collision volume independent of the colored fringe. A flat
  // saturated spine behind the textured bloom stays visible on white maps.
  const broad = cannon && !group.userData.studio
  const extra = profile.traceLayers?.find(layer => layer.tex !== trace?.tex)
  const sourceWidth = Math.max(trace?.size || 0, extra?.size || 0)
  const width = broad ? Math.max(1.32, diameter * 1.22, sourceWidth * 1.16)
    : group.userData.studio ? diameter
    : Math.max(rapid ? 0.13 : cluster ? 0.18 : 0.29, diameter * (cluster ? 1.12 : 1.34))
  if (!enemy && rapid && profile.family !== 'pods') tint.set(0xff7924)
  if (Math.max(tint.r, tint.g, tint.b) < 0.16) tint.copy(profile.color)
  if (broad && !enemy && trace?.color && !profile.ultimate) tint.lerp(trace.color, 0.28)
  if (broad) {
    // Saturate the fringe so stacked muzzle flashes do not erase the beam.
    const low = Math.min(tint.r, tint.g, tint.b)
    if (Math.max(tint.r, tint.g, tint.b) - low > 0.06) tint.addScalar(-low * 0.96)
  }
  const volume = broad && beamCore(group, tint, width)
  const strip = image(trace?.tex || 1467)
  const spine = ribbon(group, null, tint, width * (cannon ? 1 : 1.22), 0.88)
  group.children.at(-1).material.blending = T.NormalBlending
  group.children.at(-1).renderOrder = 2
  const under = ribbon(group, strip, tint, width * (cannon ? 1.35 : 2.6), 0.9)
  studioMat(group.children.at(-1).material)
  group.children.at(-1).renderOrder = 3
  const rim = ribbon(group, broad && extra ? image(extra.tex) : strip, tint, width * (cannon ? 2.15 : 2.85), 0.86)
  const core = ribbon(group, strip, white, width * 1.16, 1.32)
  const outer = ribbon(group, image(22), tint, width * (cannon ? 3.1 : 7.8), cluster || profile.salvo ? 0.45 : 0.85)
  const light = glow(group, image(22), tint)
  const hot = glow(group, image(22), white)
  const cap = glow(group, image(27), tint)
  return {
    group,
    dispose: () => clean(group),
    draw(a, b, cam, fade = 1) {
      if (volume) volume(a, b, fade)
      spine(a, b, cam, fade)
      under(a, b, cam, fade)
      outer(a, b, cam, broad ? fade * 0.34 : fade)
      rim(a, b, cam, broad ? fade * 0.42 : fade)
      core(a, b, cam, broad ? fade * 0.38 : fade)
      light.position.copy(b)
      hot.position.copy(b)
      cap.position.copy(b)
      update(light, width * (cannon ? 2.7 : 6), width * (cannon ? 2.7 : 6), fade * 0.74)
      update(hot, width * 2, width * 2, fade * (broad ? 0.7 : 1.5))
      update(cap, width * 6, width, fade * 0.72)
    },
  }
}
export function impact(parent, profile, pos, intensity = 1, melee = false) {
  if (profile.kind === 'shell' && profile.radius !== 0) return explosion(parent, profile, pos, intensity)
  const { image, hit, color } = profile,
    group = new T.Group()
  group.position.copy(pos)
  group.userData.studio = !parent.isScene
  parent.add(group)
  const strength = group.userData.studio ? 1 : melee ? 1.95 : profile.rapid ? 1.32 : 1.58
  const size = (profile.big ? 1.9 : 1.36) * intensity * strength
  const cross = glow(group, image(27), color)
  // The charge can connect on the last swing frame. Anchor the cut to contact
  // so its short afterimage survives a follow-up, cancel or weapon swap.
  const cut = melee && !profile.blunt && glow(group, image(27), color)
  if (cut) {
    studioMat(cut.material)
    cut.renderOrder = 6
    cross.renderOrder = 7
  }
  const wave = glow(group, image(hit[0]?.tex || 1454), color)
  const flare = glow(group, image(22), color),
    fire = glow(group, image(profile.flash || 803), white, T.NormalBlending)
  const star = glow(group, image(hit[2]?.tex || 576), white),
    ring = glow(group, image(1466), color)
  const fragments = []
  for (let i = 0; i < (profile.big ? 12 : 7); i++) {
    const angle = i * 2.39996 + Math.random() * 0.4
    const sprite = glow(group, image(hit[1]?.tex || 636), white)
    fragments.push({ sprite, angle, rate: 0.6 + Math.random() * 0.74, z: Math.random() - 0.5 })
  }
  const life = melee ? 0.27 : T.MathUtils.clamp(hit[2]?.life || 0.36, 0.38, 0.55)
  return {
    group,
    life,
    dispose: () => clean(group),
    draw(age) {
      const t = Math.min(1, age / life),
        a = 1 - t,
        r = (0.38 + Math.sqrt(t)) * size
      if (cut) update(cut, 7.3 * r, r * 0.92, Math.min(1, a * 2), 0.78)
      if (profile.blunt) update(cross, 1.4*r, 1.4*r, a*0.55, -t)
      else update(cross, 6 * r, (melee ? 0.31 : 0.61) * r, a * 1.34, melee ? 0.78 : -0.13)
      const shine = melee ? a * 0.4 : a
      update(wave, 3.5 * r, 3.5 * r, shine * 0.77, t)
      update(fire, 1.44 * r, 1.44 * r, shine * 0.94, t * 0.5)
      update(ring, 2.25 * r, 2.25 * r, a * a * 1.55)
      update(star, 2.15 * r, 2.15 * r, a * shine * 1.58, -t * 0.72)
      update(flare, 3 * r, 3 * r, a * shine * 1.42)
      for (const { sprite, angle, rate, z } of fragments) {
        const d = (1 - a * a) * rate * size * 1.44
        sprite.position.set(d * Math.cos(angle), d * Math.sin(angle) - t * t * 0.63, z * d)
        update(sprite, 0.3 * size, 1.86 * a * size, a * 1.6, angle - Math.PI * 0.5)
      }
    },
  }
}
// Transient effects share decoded textures; each instance owns only its materials.
export function fxTrack() {
  let live = []
  return {
    push(effect) {
      live.push({ effect, age: 0 })
      effect.draw(0)
    },
    update(dt) {
      live = live.filter((o) => {
        o.age += dt
        if (o.age >= o.effect.life) {
          o.effect.dispose()
          return false
        }
        o.effect.draw(o.age)
        return true
      })
    },
    clear() {
      for (const { effect } of live) effect.dispose()
      live = []
    },
  }
}
export function gallery(parent) {
  let active = [],
    lastKey = ''
  function clear() {
    for (const x of active) {
      x.flash.dispose()
      x.bolt.dispose()
    }
    active = []
    lastKey = ''
  }
  const up = vec(),
    end = vec(),
    axis = new T.Vector3(0, 0, 1)
  function render(key, profile, positions, time, eye, attachments) {
    if (time < 0 || time > 0.29) {
      clear()
      return
    }
    if (key !== lastKey || positions.length !== active.length) {
      clear()
      lastKey = key
      active = positions.map((p) => ({ flash: flash(parent, profile, p), bolt: bolt(parent, profile) }))
    }
    const dist = time * (profile.kind === 'shell' ? 21 : 38)
    active.forEach((o, i) => {
      const p = positions[i]
      o.flash.group.position.copy(attachments[i])
      o.flash.draw(time * 1.38)
      up.copy(p).addScaledVector(axis, Math.max(0, dist - (profile.rapid ? 1.8 : 4)))
      end.copy(p).addScaledVector(axis, dist + 0.05)
      o.bolt.draw(up, end, eye, Math.min(1, (0.29 - time) * 8))
    })
  }
  return { render, clear }
}

// Swept annular segment around the attacker with a bright cutting edge.
export function slashArc(parent, a, reverse) {
  const group = new T.Group()
  parent.add(group)
  const gun = a.u.card?.gear[a.strikeSlot]
  // Match beam trails to the illuminated blade. Contact sparks still use the hit record.
  const hitColor = a.model.asset?.fx.meleeFor(a.strikeSlot).color
  const color = /光束.*(刀|剑|刃|镰|戟)/.test(gun?.name) || !hitColor
    ? new T.Color(0xff207d) : hitColor.clone()
  color.addScalar(-Math.min(color.r, color.g, color.b) * 0.9)
  const claw = /爪|钩/.test(gun?.name)
  const blades = claw ? 3 : /二刀|双|雙|两刃/.test(gun?.name) ? 2 : 1
  const layers = [
    [0.73, 1.035, color.clone().multiplyScalar(0.74), 0.9],
    [0.4, 1.08, color, 0.27],
    [0.82, 1.01, color, 0.31],
    [0.915, 0.994, 0xfffaff, 1],
  ]
  const trails = []
  const swing = a.swing
  const life = swing?.duration || 0.3
  const angle = swing?.angle || 1.24
  for (const [inner, outer, color, opacity] of layers) {
    const g = new T.RingGeometry(inner, outer, 42, 1, -angle, 2 * angle)
    // Taper the leading and trailing ends into a crescent.
    const pos = g.attributes.position
    for (let i = 0; i <= 42; i++) {
      const f = i / 42
      const radius = outer - (outer - inner) * Math.sin(Math.PI * f) ** 0.65
      pos.setXY(i, Math.cos(angle * (2 * f - 1)) * radius, Math.sin(angle * (2 * f - 1)) * radius)
    }
    const arc = new T.Mesh(
      g,
      new T.MeshBasicMaterial({
        ...additive,
        side: T.DoubleSide,
        color,
        opacity,
        blending: inner === 0.73 ? T.NormalBlending : T.AdditiveBlending,
      }),
    )
    arc.material.forceSinglePass = true
    trails.push(arc)
    for (let i = 0; i < blades; i++) {
      const trail = i ? arc.clone() : arc
      trail.rotation.x = Math.PI / 2 + (i && !claw ? -0.74 : 0)
      trail.position.y = claw ? (i - 1) * 0.16 : i * 0.06
      group.add(trail)
    }
  }
  return {
    life,
    dispose() {
      group.removeFromParent()
      for (const arc of trails) {
        arc.geometry.dispose()
        arc.material.dispose()
      }
    },
    draw(age) {
      group.visible = a.swing === swing && !!a.striking && !swing?.cut
      if (!group.visible) return
      // Sweep anew at every contact cue in a multi-hit animation.
      const hits = swing?.hits?.length ? swing.hits : [life / 2]
      let i = 0
      while (i + 1 < hits.length && age > (hits[i] + hits[i + 1]) / 2) i++
      const peak = hits[i]
      const start = i ? (hits[i - 1] + peak) / 2 : 0
      const end = i + 1 < hits.length ? (peak + hits[i + 1]) / 2 : life
      const span = age < peak ? peak - start : end - peak
      const f = 0.5 + 0.5 * T.MathUtils.clamp((age - peak) / Math.max(0.001, span), -1, 1)
      const back = reverse !== !!(i % 2)
      group.position.copy(a.p)
      group.position.y += Math.max(swing?.height || 0, 1.85 * a.size)
      group.rotation.set(
        blades === 2 || back ? 0.36 : -0.36,
        (swing?.heading ?? a.model.root.rotation.y) - Math.PI / 2 + (back ? -1 : 1) * (f - 0.5) * 1.37,
        0.08,
        'YXZ',
      )
      group.scale.setScalar((swing?.reach ?? a.size * 3.51) * (0.86 + 0.14 * Math.sin(f * Math.PI)))
      const fade = Math.sqrt(Math.max(0, Math.sin(Math.PI * f)))
      trails.forEach((arc, i) => (arc.material.opacity = layers[i][3] * fade))
    },
  }
}

const podHull = new T.OctahedronGeometry(1)
export function remotePod(parent, start, profile, blade, enemy) {
  const group = new T.Group()
  const shell = new T.MeshBasicMaterial({ color: enemy ? 0xffbb93 : 0xdceefe })
  const hull = new T.Mesh(podHull, shell)
  hull.scale.set(0.16, 0.12, blade ? 0.64 : 0.41)
  group.add(hull)
  const trim = new T.MeshBasicMaterial({ color: enemy ? 0xdc472a : 0x184fb0 })
  for (const side of [-1, 1]) {
    const fin = new T.Mesh(podHull, trim)
    fin.position.set(side * 0.125, 0, -0.09)
    fin.scale.set(0.058, 0.1, 0.32)
    fin.rotation.y = -side * 0.28
    group.add(fin)
  }
  const light = glow(group, profile.image(22), enemy ? 0xff7240 : profile.color)
  light.position.z = -0.38
  group.position.copy(start)
  parent.add(group)
  return {
    group,
    dispose: () => clean(group),
    draw(target, fire) {
      group.lookAt(target)
      update(light, fire ? 1.3 : 0.65, fire ? 1 : 0.65, 1.2)
    },
  }
}
