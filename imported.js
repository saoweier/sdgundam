import { bladeTip, bladeLength, meleeMotions, motionTrail } from './melee-motion.js'
import { bodyFor } from './body.js'
import { timing, dischargeFrames } from './timing.js'
import { weaponSockets } from './sockets.js'
import { sequence } from './special.js'
import { gallery, studioMat } from './effects.js'
import * as T from 'three'
const clamp = T.MathUtils.clamp,
  vec = new T.Vector3(),
  quat = new T.Quaternion()
export function sample(channel, target, f) {
  if (!channel) return
  const { time, data, k } = channel
  let a = 0,
    b = time.length / 2
  while (a + 1 < b) {
    const mid = (a + b) >> 1
    if (time[2 * mid] <= f) a = mid
    else b = mid
  }
  target.fromArray(data, k * a)
  const end = time[2 * a + 1]
  if (k === 4) target.normalize()
  if (f <= end || b * 2 >= time.length) return
  const t = (f - end) / (time[2 * b] - end)
  if (k === 4) target.slerp(quat.fromArray(data, k * b).normalize(), t)
  else target.lerp(vec.fromArray(data, k * b), t)
}
function copyPose(to, from) {
  to.position.copy(from.position)
  to.quaternion.copy(from.quaternion)
  to.scale.copy(from.scale)
}
let bloom
function glow() {
  if (!bloom) {
    const c = document.createElement('canvas')
    c.width = c.height = 96
    const ctx = c.getContext('2d'),
      g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48)
    for (const [k, color] of [
      [0, '#ffffff'],
      [0.18, '#dbffff'],
      [0.39, '#47ddffcc'],
      [1, '#3555ff00'],
    ])
      g.addColorStop(k, color)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 96, 96)
    bloom = new T.SpriteMaterial({
      map: new T.CanvasTexture(c),
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  }
  return new T.Sprite(bloom)
}
export function imported(asset) {
  const { nodes, geometry, surfaces, clips } = asset
  const root = new T.Group(),
    rig = new T.Group()
  const bones = nodes.map((n) => new T.Bone()),
    from = nodes.map((n) => new T.Object3D())
  const named = new Map()
  nodes.forEach(({ name, parent }, i) => {
    named.set(name, bones[i])
    ;(bones[parent] || rig).add(bones[i])
  })
  // MOD positions are already bone-local. Apply each rigid transform once.
  const skeleton = new T.Skeleton(
    bones,
    bones.map(() => new T.Matrix4()),
  )
  const mesh = new T.SkinnedMesh(geometry, surfaces)
  const edge = new T.MeshBasicMaterial({ side: T.BackSide, color: 0x0c162a })
  const shell = new T.SkinnedMesh(geometry, edge)
  edge.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      `
 vec4 mvPosition = modelViewMatrix * vec4(transformed,1.0);
 vec3 n = mat3(boneMatX) * normal;
 mvPosition.xyz += normalize(normalMatrix * n) * .007;
 mvPosition.z -= .006;
 gl_Position = projectionMatrix * mvPosition;`,
    )
  }
  for (const obj of [mesh, shell]) {
    obj.bindMode = T.DetachedBindMode
    obj.bind(skeleton, new T.Matrix4())
    obj.frustumCulled = false
    root.add(obj)
  }
  const showFX = gallery(root)
  const trace = meleeMotions(asset, sample)
  const trail = motionTrail(root, glow)
  const jets = [...named]
    .filter(([key]) => key.startsWith('booster'))
    .slice(0, 24)
    .map(([, bone]) => [bone, glow()])
  const sockets = weaponSockets(new Set(named.keys()))
  const muzzle = named.get(sockets.fallback(asset.card?.gear[1])),
    flash = glow()
  root.add(flash, ...jets.map((pair) => pair[1]))
  const jetMat = flash.material.clone()
  jetMat.map = asset.fx.image(22) || jetMat.map
  jetMat.color.set(0x61dcff)
  studioMat(jetMat)
  for (const [, jet] of jets) jet.material = jetMat
  const jetFX = []
  const jetShapeMat = new T.MeshBasicMaterial({
    map: asset.fx.image(767),
    color: 0x44bfff,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    opacity: 0.93,
  })
  jetShapeMat.forceSinglePass = true
  studioMat(jetShapeMat)
  for (const [key, { geometry }] of asset.fx.nozzles) {
    const bone = named.get(key)
    if (!bone) continue
    const obj = new T.Mesh(geometry, jetShapeMat)
    obj.matrixAutoUpdate = false
    obj.frustumCulled = false
    obj.renderOrder = 3
    root.add(obj)
    jetFX.push({ obj, bone })
  }
  const exhaustScale = new T.Vector3(),
    exhaustMirror = new T.Matrix4()
  const hands = ['r03_bs1', 'l03_bs', 'bsr', 'bsl', 'bs', 'bs01'].map((n) => named.get(n)).filter(Boolean)
  const storedEffects = [...named].filter(
    ([name, bone]) => /^funnel[0-9]+$/.test(name) && bone.parent === bones[0],
  )
  const stowed = ['03sr_bs', '03sl_bs', 'br'].map((n) => named.get(n)).filter(Boolean)
  const blades = [...named]
    .filter(([name]) => bladeTip.test(name))
    .map(([,bone]) => bone)
    .map((bone) => {
      const group = new T.Group()
      root.add(group)
      const sparks = Array.from({ length: 18 }, (_, i) => {
        const sprite = glow()
        sprite.material = bloom.clone()
        sprite.material.color.set(0xff428f)
        sprite.scale.setScalar(0.36 - i * 0.008)
        group.add(sprite)
        return sprite
      })
      return { group, bone, sparks }
    })
  let scale = 1,
    current = '',
    blend = 0,
    delay = 0.09
  const clipFor = (...names) => names.find((key) => clips.has(key)) || 'wait_01'
  const last = (k) => clips.get(clipFor(k)).end
  const point = (bone, out) => {
    out.setFromMatrixPosition(bone.matrixWorld).multiplyScalar(scale)
    out.z *= -1
    return out
  }
  const emitPositions = []
  const motors = new Map()
  function emitters() {
    let anchors = motors.get(current)
    if (!anchors) {
      const active = asset.fx.events.get(current)?.jets
      const fallback = asset.fx.events.get('boost_forward_02')?.jets
      anchors = [
        ...new Set((active?.length ? active : fallback || []).map((e) => named.get(e.bone)).filter(Boolean)),
      ]
      if (!anchors.length) anchors = jets.map(([b]) => b)
      motors.set(current, anchors)
    }
    let count = 0
    for (const bone of anchors) {
      const v = point(bone, emitPositions[count] || new T.Vector3())
      if (v.lengthSq() < 0.03 || v.lengthSq() > 60) continue
      emitPositions[count++] = v.multiplyScalar(root.scale.x).applyQuaternion(root.quaternion)
    }
    emitPositions.length = count
    return emitPositions
  }
  const finisher = sequence(asset, root, named, point)
  const definitions = new Map()
  function eventFor(key, burstIndex = 0) {
    const e = asset.fx.events.get(key)
    const last = clips.get(key)?.end || 30
    const frames = dischargeFrames(e, last)
    const index = frames.length ? burstIndex % frames.length : 0
    const cacheKey = index ? key + ':' + index : key
    if (definitions.has(cacheKey)) return definitions.get(cacheKey)
    const big = /^atk0[345]/.test(key)
    const frame = Math.min(
      last,
      frames[index] ?? e?.lights[0]?.frame ?? e?.audio[0]?.frame ?? Math.round(last * 0.31),
    )
    const anchors = sockets.find(e, frame).map((name) => named.get(name))
    const def = { frame, anchors, ratio: frame / last, profile: asset.fx.profile(key, frame, big) }
    definitions.set(cacheKey, def)
    return def
  }
  let previewAge = null,
    currentFrame = 0,
    currentJet = 0,
    previousPreviewFrame = -1,
    previousPreviewKey = ''
  const originPoints = (def, gun) => {
    const ps = def.anchors.map((b) => point(b, new T.Vector3()))
    if (!ps.length) {
      const socket = gun ? named.get(sockets.fallback(gun)) : muzzle
      if (socket) ps.push(point(socket, new T.Vector3()))
    }
    return ps.length ? ps : [new T.Vector3(-0.6, 1.9, 1.3)]
  }
  const firstGun = asset.card?.gear[0]
  const firstKey = clipFor(firstGun?.action, 'atk01_stay', 'atk02_stay')
  const firstRanged = firstGun && firstGun.type !== 1
  function discharge(big = false, slot = big ? 2 : 1, timedKey, index = 0) {
    if (timedKey && clips.has(timedKey)) {
      const key = current.startsWith(timedKey.split('_')[0] + '_') ? current : timedKey
      const def = eventFor(key, index)
      const profile = asset.fx.profile(key, def.frame, big, '', asset.card?.gear[slot])
      const emitter = def.anchors.length ? def : eventFor(timedKey, index)
      return { profile, points: originPoints(emitter, asset.card?.gear[slot]).map((p) => root.localToWorld(p)), ready: true }
    } else if (slot === 0 && firstRanged) {
      const def = eventFor(firstKey)
      const profile = asset.fx.profile(firstKey, def.frame, false, '', firstGun)
      return { profile, points: originPoints(def).map((p) => root.localToWorld(p)), ready: true }
    }
    const key = (big ? /^atk0[345]/.test(current) : current.startsWith('atk02'))
      ? current
      : big
        ? burst
        : 'atk02_stay'
    const def = eventFor(key)
    const points = originPoints(def).map((p) => root.localToWorld(p))
    return { points, profile: def.profile, ready: currentFrame >= def.frame }
  }
  const eye = new T.Vector3()
  function previewFX(camera, play) {
    const stage = finisher.stages.find((s) => s.key === current)
    if (stage) {
      showFX.clear()
      previousPreviewKey = ''
      finisher.draw(stage, currentFrame, camera, play)
      return
    }
    finisher.reset()
    if (play && previousPreviewKey === current && currentFrame >= previousPreviewFrame) {
      const sound = asset.fx.events
        .get(current)
        ?.audio.find((a) => a.frame > previousPreviewFrame && a.frame <= currentFrame)
      if (sound && /^atk0[123]|^jump_01|^boost_.*_01/.test(current))
        play(asset.fx.sounds.get(sound.path), 0.14)
    }
    previousPreviewKey = current
    previousPreviewFrame = currentFrame
    if (cuts.has(current) || !/^atk0[2345]/.test(current)) {
      showFX.clear()
      return
    }
    const def = eventFor(current)
    root.worldToLocal(eye.copy(camera.position))
    const age = previewAge ?? (currentFrame - def.frame) / 60
    if (!def.origins) {
      const saved = currentFrame,
        thrust = currentJet
      pose(current, def.frame)
      def.origins = originPoints(def)
      pose(current, saved, 0, thrust)
    }
    showFX.render(current, def.profile, def.origins, age, eye, originPoints(def))
    root.userData.fx = age >= 0 && age < 0.29 ? def.profile.path : ''
  }
  function pose(key, f, dt = 0, thrust = 0, flare = 0, bladePose, kick = 0) {
    trail.draw(null)
    rig.rotation.x = kick
    currentFrame = f
    currentJet = thrust
    const data = clips.get(key)
    if (current !== key && dt) {
      bones.forEach((b, i) => copyPose(from[i], b))
      blend = 1
      delay = /^[a-z]tk/.test(key) ? 0.048 : 0.078
    }
    if (!dt) blend = 0
    current = key
    blend = Math.max(0, blend - dt / delay)
    const mix = blend * blend * (3 - 2 * blend)
    bones.forEach((b, i) => copyPose(b, nodes[i].rest))
    for (const { id, channels } of data.tracks) {
      const b = bones[id]
      sample(channels[0], b.scale, f)
      sample(channels[1], b.quaternion, f)
      sample(channels[2], b.position, f)
    }
    if (mix)
      bones.forEach((b, i) => {
        const a = from[i]
        b.position.lerp(a.position, mix)
        b.quaternion.slerp(a.quaternion, mix)
        b.scale.lerp(a.scale, mix)
      })
    const striking = bladePose ?? (key.startsWith('atk01') && !firstRanged)
    // A number of rigs store both stowed and equipped variants in the same hand.
    for (const bone of striking ? stowed : hands) bone.scale.setScalar(0.000001)
    for (const [, bone] of storedEffects) if (bone.position.lengthSq() < 0.01) bone.scale.setScalar(0.000001)
    named.get('r03_bs2')?.scale.setScalar(0.000001)
    rig.updateMatrixWorld(true)
    for (const { group, bone, sparks } of blades) {
      group.visible = striking && asset.card?.id !== 17069 && !(asset.card?.id === 17068 && !key.startsWith('atk01')) && bone.matrixWorld.getMaxScaleOnAxis() > 0.001
      if (!group.visible) continue
      point(bone, group.position)
      const dir = point(bone.parent, new T.Vector3()).sub(group.position)
      group.visible = dir.lengthSq() > 0.0001
      dir.normalize()
      sparks.forEach((s, i) => s.position.copy(dir).multiplyScalar(-bladeLength * i / (sparks.length - 1)))
    }
    for (const [bone, obj] of jets) {
      obj.visible = thrust > 0
      if (obj.visible) {
        point(bone, obj.position)
        obj.scale.setScalar(thrust * (0.54 + 0.08 * Math.cos(f * 2)))
      }
    }
    for (const { obj, bone } of jetFX) {
      obj.visible = thrust > 0
      if (!obj.visible) continue
      const e = bone.matrixWorld.elements
      const width = 0.76 * thrust
      const length = thrust * (1.08 + 0.12 * Math.sin(f * 2 + bone.id))
      exhaustScale.set(
        width / Math.hypot(e[0], e[1], e[2]),
        length / Math.hypot(e[4], e[5], e[6]),
        width / Math.hypot(e[8], e[9], e[10]),
      )
      if (!Number.isFinite(exhaustScale.lengthSq())) {
        obj.visible = false
        continue
      }
      obj.matrix
        .copy(bone.matrixWorld)
        .scale(exhaustScale)
        .premultiply(exhaustMirror.makeScale(scale, scale, -scale))
      obj.matrixWorldNeedsUpdate = true
    }
    root.userData.exhaust = jetFX.length
    flash.visible = !asset.fx.maps.size && !!muzzle && flare > 0
    if (flash.visible) {
      point(muzzle, flash.position)
      flash.scale.setScalar(flare * 1.3)
    }
    root.userData.motion = key
    root.userData.frame = f
  }
  pose('wait_01', 0)
  skeleton.update()
  const bounds = new T.Box3()
  for (let i = 0; i < geometry.attributes.position.count; i++)
    bounds.expandByPoint(mesh.getVertexPosition(i, vec))
  const height = bounds.max.y
  if (!Number.isFinite(height) || height < 0.1) throw Error('模型尺寸无效')
  // Preserve the MOD's own scale in battle. Camera height follows the
  // main body, not the tip of a tall cannon or the studio turntable.
  const studioHeight = 3.77
  const body = bodyFor(asset.card, height)
  const combatScale = body.height / studioHeight
  const renderScale = height * 0.1 / studioHeight
  scale = studioHeight / height
  for (const obj of [mesh, shell]) obj.scale.set(scale, scale, -scale)
  let run, air, land, dash, shot, hit, swap, ground, direction
  function reset() {
    showFX.clear()
    previousPreviewKey = ''
    finisher.reset()
    run = 0
    ground = true
    direction = 'forward'
    air = land = dash = shot = hit = swap = 10
    pose('wait_01', 0)
  }
  // Preview the same slots, contact clips and speeds as the battle rack.
  const cuts = new Map()
  const previews = new Map()
  for (const [slot, g] of (asset.card?.gear || []).slice(0,3).entries()) {
    if (g?.type !== 1 || !g.power) continue
    const plans = timing(g, slot, asset).filter(p => p.hits && clips.has(p.key))
    if (!plans.length) continue
    previews.set([5,2,6][slot], plans)
    for (const plan of plans) cuts.set(plan.key, { g, plan, slot })
  }
  function drawCut(key, phase, track, slot) {
    const cut = cuts.get(key)
    if (!cut && !track) return
    trail.draw(track || trace(cut.g, cut.plan), phase, scale * 10, asset.fx.meleeFor(slot ?? cut.slot)?.color)
  }
  const burst = clipFor(
    'atk03_stay',
    'atk03_stay01',
    'atk03_dash_forward',
    'atk04_stay',
    'atk05_stay',
    'atk02_stay',
  )
  const auxiliary = burst !== 'atk02_stay'
  function perform(t) {
    const stage = finisher.at(t)
    const f = clamp((t * finisher.rate - stage.start) * 60, 0, stage.end)
    pose(stage.key, f)
    return { stage, f }
  }
  function react(t) {
    const key = clipFor('hurt_special', 'hurt_melee')
    pose(key, Math.min(t * 60, last(key)))
  }
  const periods = [last('wait_01') / 60, last('run_forward') / 60, 1.1, 1.45, 1.47, 1.36, 1.6]
  for (const [k, plans] of previews) periods[k] = plans.reduce((t,p)=>t+p.duration,0) + 0.28
  if (finisher.duration) periods.push(finisher.duration)
  function preview(k, t, raw) {
    previewAge = null
    if (!raw && k !== 2 && k !== 6) showFX.clear()
    root.position.y = 0
    if (raw) {
      const f = t * 60
      pose(
        raw,
        f,
        0,
        /boost|dash/.test(raw) ? 0.84 : 0,
        !cuts.has(raw) && raw.startsWith('atk02') ? Math.max(0, 1 - Math.abs(f - 9) / 4) : 0,
        cuts.has(raw) || undefined,
      )
      if (cuts.has(raw)) drawCut(raw, f / last(raw))
      return
    }
    const time = t % periods[k]
    if (previews.has(k)) {
      let elapsed = time
      for (const plan of previews.get(k)) {
        if (elapsed < plan.duration) {
          const phase = elapsed / plan.duration
          pose(plan.key, last(plan.key)*phase, 0, 0, 0, true)
          drawCut(plan.key, phase)
          return
        }
        elapsed -= plan.duration
      }
      pose('wait_01', 0)
      return
    }
    if (k === 7) {
      perform(time)
      return
    }
    let key = 'wait_01',
      phase = time / periods[k],
      jet = 0,
      light = 0
    if (k === 1) key = 'run_forward'
    if (k === 2) {
      key = clipFor(asset.card?.gear[1]?.action, 'atk02_stay')
      const timing = eventFor(key).ratio
      const elapsed = time - 0.13
      previewAge = elapsed - 0.67 * timing
      // Hold the release pose briefly for readability at normal gallery speed.
      phase = clamp((elapsed - clamp(previewAge, 0, 0.075)) / 0.67, 0, 1)
      light = Math.max(0, 1 - Math.abs(phase - 0.3) * 10)
    }
    if (k === 3 || k === 4) {
      if (k === 4) root.position.y = 1.12 * Math.sin(Math.PI * phase)
      const fly = k === 4,
        stage = time < 0.29 ? 1 : time < 1 ? 2 : 3
      key = clipFor((fly ? 'jump_0' : 'boost_forward_0') + stage, 'run_forward')
      phase =
        stage === 1
          ? time / 0.29
          : stage === 2
            ? (((time - 0.29) * 60) / last(key)) % 1
            : (time - 1) / (periods[k] - 1)
      jet = Math.min(1, phase * 6 + (stage > 1 ? 1 : 0), stage === 3 ? (1 - phase) * 1.3 : 1)
    }
    if (k === 5) key = firstKey
    if (k === 6) {
      key = clipFor(asset.card?.gear[2]?.action, burst)
      const elapsed = time - 0.1
      const timing = eventFor(key).ratio
      previewAge = elapsed - 1.23 * timing
      phase = clamp((elapsed - clamp(previewAge, 0, 0.08)) / 1.23, 0, 1)
      jet = Math.sin(phase * Math.PI)
    }
    pose(key, last(key) * phase, 0, jet, light)
  }
  let cruise = 0, recoil = 0
  function advance(t, dt, a) {
    if (a.stun > 0) {
      shot = swap = dash = 10
      if (a.down) {
        const key = clipFor('knockdown', 'knockdown_back', 'hurt_melee')
        const t = 1 - a.down / 1.6
        const f =
          t < 0.23
            ? (t / 0.23) * 0.38
            : t < 0.58
              ? 0.38 + (t - 0.23) * 0.2
              : 0.45 + ((t - 0.58) / 0.42) * 0.55
        pose(key, last(key) * clamp(f, 0, 1), dt)
        return
      }
      const k = clipFor('hurt_melee', 'hurt_special')
      pose(k, last(k) * Math.min(0.96, 1 - a.stun / a.lockTime), dt)
      return
    }
    cruise = a.dashStart ? 0 : cruise + dt
    air += dt
    land += dt
    dash += dt
    shot += dt
    hit += dt
    swap += dt
    if (a.swap && clips.has('swap01')) {
      swap = 0
      shot = 10
    }
    if (a.pose || a.shot || a.punch || a.hit || a.boosting || !a.ground) swap = 10
    const speed = Math.hypot(a.x, a.z),
      move = speed > 0.06
    run = move ? run + dt * clamp(speed, 0.45, 1) : 0
    const dir =
      Math.abs(a.x) > Math.abs(a.z) ? (a.x < 0 ? 'right' : 'left') : a.z < 0 ? 'backward' : 'forward'
    if (a.dashStart) {
      dash = 0
      direction = dir
    }
    if (!a.ground && ground) air = 0
    if (a.ground && !ground) land = 0
    ground = a.ground
    if (a.shot) {
      shot = 0
      recoil = a.kick || 0.043
    }
    if (a.hit) hit = 0
    let key = 'wait_01',
      phase = ((t * 60) / last(key)) % 1,
      jet = 0
    const boosting = a.boosting
    if (boosting) direction = dir
    else if (dash < 0.23) dash = 0.23
    if (move) {
      key = clipFor('run_' + dir, 'run_forward')
      phase = ((run * 60) / last(key)) % 1
    }
    if (!ground || land < 0.17) {
      const n = ground ? 3 : air < 0.15 ? 1 : 2
      key = clipFor('jump_0' + n, key)
      phase = ground ? land / 0.17 : n === 1 ? air / 0.15 : ((air * 60) / last(key)) % 1
      jet = ground ? 0 : a.lift ? 1.12 : 0.38
    }
    if (boosting || dash < 0.4) {
      const n = dash < 0.09 ? 1 : boosting ? 2 : 3
      key = clipFor('boost_' + direction + '_0' + n, 'boost_forward_0' + n, key)
      phase =
        n === 1 ? dash / 0.09 : n === 2 ? (((cruise - 0.09) * 60) / last(key)) % 1 : (dash - 0.23) / 0.17
      jet = boosting ? 1.28 : 1 - phase
    }
    if (boosting) dash = Math.min(dash, 0.229)
    const suffix = boosting ? 'dash_' + direction : !ground ? 'jump' : move ? 'run_' + dir : 'stay'
    if (swap < 0.24 && !a.pose?.blade) {
      key = 'swap01'
      phase = swap / 0.24
    } else if (a.pose?.key) {
      key = a.pose.key
      phase = clamp(a.pose.phase, 0, 1)
      if (!a.pose.blade) {
        // Align the fire cue in each ground, strafe, flight and boost variant.
        const moving = key.replace(/_stay$/, '_' + suffix)
        if (suffix !== 'stay' && clips.has(moving)) key = moving
        const base = clamp(a.pose.cue ?? eventFor(a.pose.key).ratio, 0.01, 0.99)
        const marker = eventFor(key, a.pose.burstIndex).ratio
        phase = phase <= base
          ? (marker * phase) / base
          : marker + ((1 - marker) * (phase - base)) / (1 - base)
      }
    } else if (hit < 0.16) {
      key = clipFor('hurt_melee', key)
      phase = hit / 0.16
    }
    // The projectile samples the un-kicked firing pose. The rig then recoils
    // and settles without moving the collision body or the aim reticle.
    const kick = shot < 0.19 ? recoil * Math.sin(Math.PI * (shot / 0.19) ** 0.6) : 0
    const blade = a.pose?.blade
    pose(key, last(key) * phase, a.shot || blade ? 0 : dt, jet, Math.max(0, 1 - shot / 0.086), blade, blade ? 0 : kick)
    if (blade) drawCut(key, phase, a.pose.track, a.pose.slot)
  }
  // Only use these cached local offsets for the pre-shot cover indicator.
  // Damage and flashes always sample the playing animation on the fire frame.
  const sights = asset.card?.gear.slice(0, 3).map((gun, slot) => {
    if (!gun || gun.type === 1 || !gun.power) return
    const key = timing(gun, slot, asset)[0].key
    if (!clips.has(key)) return
    const def = eventFor(key)
    pose(key, def.frame, 0, 0, 0, false)
    return originPoints(def, gun)
  })
  reset()
  return {
    root,
    trace,
    effectAnchor(name) {
      const b = name !== 'null' && named.get(name)
      return b && root.localToWorld(point(b, new T.Vector3()))
    },
    sightOrigins(slot, heading) {
      if (heading === undefined) return sights?.[slot]?.map(p => root.localToWorld(p.clone()))
      const rotation = new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0), heading)
      return sights?.[slot]?.map(p => p.clone().multiply(root.scale).applyQuaternion(rotation).add(root.position))
    },
    emitters,
    combatScale,
    renderScale,
    body,
    rawHeight: height,
    change(key, phase) {
      pose(key, last(key) * phase)
    },
    asset,
    discharge,
    finisher,
    perform,
    react,
    auxiliary,
    weapons: [
      firstRanged ? (firstGun.type === 2 ? 'shell' : 'beam') : 'melee',
      asset.card && !asset.card.gear[1] ? null : eventFor('atk02_stay').profile.kind,
      ...(auxiliary && (!asset.card || asset.card.gear[2]) ? [eventFor(burst).profile.kind] : []),
    ],
    previewFX,
    periods,
    preview,
    reset,
    advance,
    origin: () => root.localToWorld(muzzle ? point(muzzle, new T.Vector3()) : new T.Vector3(-0.6, 1.9, 1.3)),
    dispose() {
      root.removeFromParent()
      showFX.clear()
      finisher.reset()
      trail.dispose()
      jetMat.dispose()
      jetShapeMat.dispose()
      skeleton.dispose()
      edge.dispose()
      for (const { sparks } of blades) for (const s of sparks) s.material.dispose()
      asset.dispose()
    },
  }
}
