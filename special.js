import * as T from 'three'
import { bolt, flash } from './effects.js'

// Only numbered base steps form a sequence. _re and 011/021 are alternatives
// available individually in the raw clip inspector.
export function sequence(asset, root, named, point) {
  const { fx, clips } = asset
  const keys = [...clips.keys()]
    .filter((k) => /^atk0_stay\d{1,2}$/.test(k))
    .sort((a, b) => Number(a.slice(9)) - Number(b.slice(9)))
  let duration = 0
  const stages = keys.map((key, index) => {
    const end = clips.get(key).end
    const events = fx.events.get(key)
    const fires = [...new Set(events?.fire)].filter((f) => f <= end).sort((a, b) => a - b)
    const lights = events?.lights || []
    const attached = lights.filter(
      (l) =>
        named.has(l.bone) &&
        !/^(bip|null|t_node|sceneroot|sld$|[lr]_wing)/.test(l.bone) &&
        !l.path.endsWith('0195.zfx'),
    )
    const cues = fires.map((frame) => ({ frame, charge: false }))
    if (!fires.length && attached.length) cues.push({ frame: attached[0].frame, charge: true })
    for (const cue of cues) {
      const names = [...new Set(attached.filter((l) => l.frame === cue.frame).map((l) => l.bone))].slice(0, 6)
      if (!names.length && !cue.charge) {
        const fallback =
          attached[0]?.bone || ['beam_rifle', 'bip01 r hand', 'bip01'].find((n) => named.has(n))
        if (fallback) names.push(fallback)
      }
      cue.origins = names.map((name) => {
        const profile = fx.profile(key, cue.frame, !/rifle/.test(name), name)
        if (/^cannon/.test(name)) profile.color.set(0x5bceff)
        else if (/^bazooka/.test(name)) profile.color.set(0xffbc4e)
        else if (/rifle/.test(name)) profile.color.set(0xff64bc)
        return { bone: named.get(name), profile }
      })
    }
    if (!cues.length && index === keys.length - 1) {
      const origin = named.get('beam_rifle') || named.get('bip01 r hand') || named.values().next().value
      if (origin)
        cues.push({ frame: end * 0.38, origins: [{ bone: origin, profile: fx.profile(key, 0, true) }] })
    }
    const stage = { key, index, start: duration, end, cues, audio: events?.audio || [] }
    duration += end / 60
    return stage
  })
  const rate = duration ? duration / T.MathUtils.clamp(duration * 1.68, 7.5, 11) : 1
  duration /= rate
  const at = (time) => stages.find((s) => time * rate < s.start + s.end / 60) || stages.at(-1)
  let active = [],
    current = null,
    previous = null,
    prevFrame = -1
  const emitters = () => active.length
  function clear() {
    for (const o of active) {
      o.bolt?.dispose()
      o.flash.dispose()
    }
    active = []
    current = null
  }
  function reset() {
    clear()
    previous = null
    prevFrame = -1
  }
  function draw(stage, f, camera, play, scene, aim, onHit) {
    const space = scene || root
    const eye = scene ? camera.position : root.worldToLocal(camera.position.clone())
    const last = previous === stage && prevFrame <= f ? prevFrame : -1
    if (play) {
      const sounds = new Set()
      for (const a of stage.audio) if (a.frame > last && a.frame <= f && sounds.size < 3) sounds.add(a.path)
      for (const path of sounds) play(fx.sounds.get(path), 0.105)
    }
    previous = stage
    prevFrame = f
    const cue = stage.cues.findLast((c) => c.frame <= f)
    if (!cue || (!cue.charge && f - cue.frame > 23)) {
      clear()
      return
    }
    if (current !== cue) {
      clear()
      current = cue
      active = cue.origins.map(({ bone, profile }) => ({
        bone,
        profile,
        flash: flash(space, profile, new T.Vector3()),
        bolt: cue.charge ? null : bolt(space, { ...profile, size: root.scale.x, salvo: true }),
      }))
    }
    if (!cue.charge && cue.frame > last) onHit?.(active[0]?.profile || fx.melee)
    const elapsed = f - cue.frame
    for (const o of active) {
      const p = point(o.bone, new T.Vector3())
      if (scene) root.localToWorld(p)
      o.flash.group.position.copy(p)
      if (cue.charge) {
        const scale = 0.38 + (0.92 * elapsed) / Math.max(1, stage.end - cue.frame)
        o.flash.group.scale.setScalar(scale * root.scale.x)
        o.flash.draw(0.036 + 0.024 * Math.sin(f * 0.8))
      } else {
        o.flash.group.scale.setScalar(root.scale.x)
        o.flash.draw(elapsed / 118)
        const end = aim || p.clone().add(new T.Vector3(0, 0, 9))
        o.bolt.draw(p, end, eye, 0.94 * Math.min(1, (23 - elapsed) / 9))
      }
    }
  }
  return { duration, stages, rate, at, draw, reset, emitters }
}

// Camera coordinates are relative to the two units, including their height difference.
export function shotCamera(camera, hero, target, stage, last, phase, heroSize, targetSize) {
  const focus = hero.clone().add(new T.Vector3(0, 0.35 * heroSize, 0))
  const axis = target.clone().sub(hero).setY(0).normalize()
  const side = new T.Vector3(-axis.z, 0, axis.x)
  let angle, distance, height
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    angle = 2.54
    distance = 9
    height = 2.8
  } else if (stage === last && phase > 0.53) {
    focus.copy(target)
    angle = 3.8 + 0.31 * phase
    distance = 8.9 - 2 * phase
    height = 1.25
  } else if (stage === last) {
    angle = 1.51 + 0.2 * phase
    distance = 12.6 + 1.4 * phase
    height = 2.3 + phase
    focus.lerp(target, 0.5)
  } else if (stage === last - 1 && stage > 0) {
    angle = -0.97 + 0.67 * phase
    distance = 9.5 - 2.4 * phase
    height = 0.75 - phase
  } else if (stage % 2 === 0) {
    angle = 0.41 + 0.8 * phase
    distance = 7.6 + phase * 0.8
    height = 0.45 + phase
  } else {
    angle = 2.17 + 0.57 * phase
    distance = 8.6
    height = 1.7
    focus.lerp(target, 0.07)
  }
  const size = !reduced && stage === last && phase > 0.53 ? targetSize : heroSize
  const wide = reduced || (stage === last && phase <= 0.53)
  distance *= Math.max(1, 0.98 / camera.aspect) * (wide ? Math.sqrt(size) : size)
  if (!reduced && stage === last && phase <= 0.53) {
    distance = Math.max(
      distance,
      ((0.5 * hero.distanceTo(target) + 2.1) * 1.16) /
        (Math.tan((camera.fov * Math.PI) / 360) * camera.aspect),
    )
  }
  height *= size
  const pos = camera.position
    .copy(focus)
    .addScaledVector(axis, distance * Math.cos(angle))
    .addScaledVector(side, distance * Math.sin(angle))
  pos.y += height
  // The map is hidden during the movie. Do not pitch over invisible terrain.
  camera.lookAt(focus)
  camera.updateMatrixWorld()
}
