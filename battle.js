import { contactPose } from './melee-motion.js'
import { maxLevel, passiveLevel, ultimateLevel } from './progression.js'
import reticles from './reticles.json'
import { podStep } from './pod-rules.js'
import { arenaMotion, edgeSpawn, stageSurfaces } from './cover.js'
import { drawSkill, skillInfo } from './skill-ui.js'
import { effectFor, applyModifiers, drainRack, canTrack, statusLine, steer } from './weapon-effects.js'
import { swingPhase, swingTime, aimShot, canAim, nextShotDue } from './timing.js'
import { fitSkill } from './workshop.js'
import { persistentTargeting, fireTrim } from './aim.js'
import { rules } from './room-rules.js'
import { castUltimate, ultimateSpec, ultNames } from './ultimate.js'
import { chaseCamera, pilotFade, turnAssist } from './follow.js'
import {
  applyStagger,
  weaponDistance,
  downThreshold,
  family,
  clusterOffsets,
  footprint,
  meleeShape,
  meleeContact,
  hitStop,
  sweep,
} from './collision.js'
import { ammoBand, damageScale, intersect } from './ordnance.js'
import { weaponIcon, drawWeapon } from './weapon-icons.js'
import { particles, skillTint } from './particles.js'
import { awakening, gainSP, modifiers, skillRequirement, weaponSpec, createRack, tickRack, ready, spend, spendShot, shotPower } from './catalog.js'
import { shotCamera } from './special.js'
import { remotePod, slashArc, bolt, flash as muzzleFlash, impact, fxTrack } from './effects.js'
import * as T from 'three'
import { solid } from './model.js'
import { units, time } from './data.js'
import { shadow } from './world.js'
const $ = (s) => document.querySelector(s)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  V = (...a) => new T.Vector3(...a)
const ball = new T.IcosahedronGeometry(1, 1),
  tube = new T.CylinderGeometry(1, 1, 1, 8),
  ring = new T.TorusGeometry(1, 0.025, 6, 48)
const colors = new Map()
function fx(parent, geo, color, p) {
  if (!colors.has(color)) colors.set(color, new T.MeshBasicMaterial({ color }))
  return solid(parent, geo, colors.get(color), p.x, p.y, p.z)
}
function center(a) {
  return a.p.clone().add(V(0, 1.56 * a.size, 0))
}
function inside(p, b, r = 0) {
  return Math.abs(p.x - b.x) < b.w / 2 + r && Math.abs(p.z - b.z) < b.d / 2 + r
}
export function battle({
  arena,
  level = maxLevel,
  models,
  loadOther,
  opponent,
  world,
  selected,
  mapIndex,
  camera,
  popup,
  beep,
  sample,
  silence,
  exit,
  finish,
}) {
  const net = arena?.net
  const { scene } = world
  // Halve the previous 5x arena while keeping simulation units for rigs and attacks.
  const terrainScale = models[selected].asset ? 2.5 : 1
  const stage = new T.Group()
  for (const obj of [...scene.children]) if (!obj.isLight) stage.add(obj)
  stage.scale.setScalar(terrainScale)
  scene.add(stage)
  const fog = scene.fog,
    far = camera.far
  if (fog) {
    fog.near *= terrainScale
    fog.far *= terrainScale
  }
  camera.far = far * terrainScale
  camera.updateProjectionMatrix()
  const {floor:groundAt, ceiling:ceilingAt, sky} = stageSurfaces(world, terrainScale)
  const bounds = (world.bounds || [22.93, 22.93]).map((b) => b * terrainScale)
  // Training targets and the standalone firing drill keep their compact layout.
  const spawnOffset = terrainScale === 1 ? 10 : 7.5
  const blocks = world.blocks.map(({ g, x, z, w, d, h }) => ({
    g,
    x: x * terrainScale,
    z: z * terrainScale,
    w: w * terrainScale,
    d: d * terrainScale,
    h: h * terrainScale,
  }))
  $('#field').dataset.terrainScale = terrainScale
  // Prefer a flat lane with a clear camera and two walkable spawn points.
  function spawnLane() {
    if (terrainScale === 1) return [0, 0]
    let best = [0, 0],
      cost = Infinity
    for (let dz = -30; dz <= 30; dz += 5)
      for (let dx = -30; dx <= 30; dx += 5) {
        if (Math.abs(dx) + 2 > bounds[0] || Math.abs(dz) + spawnOffset + 2 > bounds[1]) continue
        let penalty = Math.hypot(dx, dz) * 0.03
        if (penalty >= cost) continue
        const base = groundAt(dx, dz)
        for (let z = -12; z <= 20; z += 2) {
          for (const x of [-1, 0, 1]) {
            const p = V(dx + x, 0, dz + z)
            const h = groundAt(p.x, p.z)
            penalty += Math.min(5, Math.abs(h - base)) * 0.035
            if (blocks.some((b) => inside(p, b, 0.5) && b.h > h)) penalty += 10
          }
        }
        if (penalty < cost) {
          best = [dx, dz]
          cost = penalty
        }
      }
    return best
  }
  const motion = arenaMotion(blocks, bounds, world.groundAt && groundAt, ceilingAt)
  const duel = arena && arena.mode !== 'range'
  const pair = duel && edgeSpawn(bounds, groundAt, motion.clear)
  const [spawnX, spawnZ] = pair ? [0, 0] : spawnLane()
  const start = pair || {x: 0, z: spawnOffset}
  blocks.forEach((b) => (b.g.visible = true))
  // Include the endpoint, even on flat stages and sub-step movements.
  function obstruction(p, q) {
    if (blocks.some((b) => intersect(p, q, b))) return 'wall'
    const steps = world.groundAt ? Math.max(1, Math.ceil(p.distanceTo(q) / 0.16)) : 1
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const y = p.y + (q.y - p.y) * t
      if (groundAt(p.x + (q.x - p.x) * t, p.z + (q.z - p.z) * t, y) >= y) return 'ground'
    }
    return null
  }
  const blocked = (p, q) => !!obstruction(p, q)
  const events = new AbortController(),
    on = (el, k, fn) => el.addEventListener(k, fn, { signal: events.signal })
  const keys = new Set(),
    actions = new Set(),
    held = new Map(),
    pad = $('#pad')
  const buttons = ['fire', 'evade', 'boost', 'jump', 'strike', 'ult', 'assist']
  let outer = false,
    stick = null,
    sx = 0,
    sy = 0,
    t = 0,
    remaining = arena?.seconds ?? 90,
    noticeTime = 0,
    shake = 0,
    flash = 0,
    respawn = 0,
    done = false
  let blue = 0,
    red = 0,
    fxs = [],
    shots = [],
    forward = V(0, 0, -1),
    zoom = 0,
    yaw = 0
  const record = { u: selected, m: mapIndex, shots: 0, hits: 0, damage: 0, taken: 0, dashes: 0 }
  const make = (i, custom) => {
    const model = custom?.model || models[i],
      size = model.combatScale ?? 1,
      shade = shadow(scene, 3.83 * size)
    model.root.scale.setScalar(model.renderScale ?? size)
    scene.add(model.root)
    return {
      i,
      model,
      size,
      fade: pilotFade(),
      p: model.root.position,
      base: custom?.unit || units[i],
      u: { ...(custom?.unit || units[i]) },
      shade,
    }
  }
  let me = make(selected),
    bot = make((selected + 1 + (mapIndex % 2)) % 3, opponent)
  const rangeMode = arena?.mode === 'range' && !net
  const rivals = [bot, ...(rangeMode ? opponent.targets.map((rig) => make(bot.i, rig)) : [])]
  me.level = level
  for (const enemy of rivals) enemy.level = net ? arena.rivalLevel : maxLevel
  const ultimateUnlocked = level >= ultimateLevel
  const combatants = [me, ...rivals]
  const activeFX = combatants.map((a) => particles(scene, a))
  const markers = rivals.map((a, index) => {
    if (!rangeMode) return null
    const marker = document.createElement('span')
    marker.className = 'rangeMark'
    marker.textContent = String(index + 1).padStart(2, '0')
    marker.dataset.index = index + 1
    marker.hidden = true
    $('#hud').append(marker)
    return marker
  })
  const radar = $('#radar')
  const dots = rivals.map(() => document.createElement('i'))
  radar.replaceChildren(...dots)
  let dryUntil = 0
  function plotRadar() {
    radar.hidden = !me.model.asset && !me.mods.radar
    radar.classList.toggle('enhanced', !!me.mods.radar)
    rivals.forEach((unit, i) => {
      const dot = dots[i], dx = unit.p.x - me.p.x, dz = unit.p.z - me.p.z
      const distance = Math.hypot(dx, dz)
      dot.hidden = !unit.hp || !canTrack(me, unit) || (!me.mods.radar && distance > 42)
      if (dot.hidden) return
      const scale = 43 / Math.max(distance, 42)
      dot.style.left = 50 + (-forward.z * dx + forward.x * dz) * scale + '%'
      dot.style.top = 50 - (forward.x * dx + forward.z * dz) * scale + '%'
      dot.classList.toggle('tracked', unit === bot && assisting)
    })
  }
  const gauge = $('#boostGauge'),
    notification = $('#perkAlert'),
    speedFX = $('#speedFX')
  gauge.hidden = !me.model.asset
  $('#hud').classList.toggle('localHUD', !!me.model.asset)
  let notifyTime = 0,
    readyTime = 0,
    charged = false
  const readyBanner = $('#spReady')
  const skillKeys = $('#skillKeys')
  delete skillKeys.dataset.ids
  function showSkills(keys, duration) {
    notification.replaceChildren()
    for (const key of keys) {
      const name = document.createElement('strong')
      const effect = document.createElement('div')
      name.textContent = key.dataset.name + ' · ' + key.dataset.state
      for (const stat of key.dataset.effect.split(' · ')) {
        const item = document.createElement('span')
        item.textContent = stat
        effect.append(item)
      }
      notification.append(name, effect)
    }
    notification.style.setProperty('--tip', keys.at(-1).offsetLeft + keys.at(-1).offsetWidth / 2 + 'px')
    notification.style.setProperty('--skill', keys.at(-1).style.getPropertyValue('--skill'))
    notification.hidden = false
    notifyTime = duration
  }
  on(skillKeys, 'click', (e) => {
    const key = e.target.closest('button')
    if (key && !movie && !state.paused) showSkills([key], 4)
  })
  const baseSky = scene.background
  $('#target').classList.toggle('compact', !!bot.model.asset)
  let contact = (me.size + bot.size) * 0.5

  const rack = $('#weapons'),
    slots = [...rack.children]
  let kinds = me.model.weapons
  let finisher = me.model.finisher
  const aimPad = $('#hud'),
    sight = $('#sight'),
    assistant = $('#assist')
  const lookPointers = new Map(),
    muzzleTarget = V(),
    sightPoint = V()
  let pitch = 0,
    assisting = false,
    manualFire = false,
    mouseAssist = false
  assistant.hidden = sight.hidden = !kinds
  const touchLock = matchMedia('(pointer: coarse)').matches
  const manualBodyScale = 1.1
  const tracker = persistentTargeting()
  const preference = touchLock ? 'orbitRush.touchLock.v1' : 'orbitRush.autoAim.v1'
  let lockPress = null,
    trim = null
  const telemetry = $('#field').dataset
  telemetry.aimMode = 'persistent'
  assistant.removeAttribute('aria-pressed')
  assistant.classList.toggle('cycle', touchLock)
  for (const [key, url] of Object.entries(reticles))
    aimPad.style.setProperty('--reticle-' + key, 'url("' + url + '")')
  const label = touchLock ? '点按脱锁或重新索敌，长按换目标' : '自动索敌 · F'
  assistant.setAttribute('aria-label', label)
  assistant.title = label
  function switchLock() {
    if (!touchLock || !autoAim) return toggleAssist()
    if (casting || movie || state.paused) return
    if (assisting && Number(telemetry.candidates) < 2) {
      say('仅一个目标 · 点按脱锁', 0.8)
      return
    }
    if (!assisting) tracker.clear()
    tracker.next()
    lookDirty = true
  }
  function checkHold() {
    if (!lockPress || performance.now() - lockPress.start < 450) return
    lockPress = null
    if (!movie && !state.paused && !state.waiting) switchLock()
  }
  let autoAim = true,
    fPressed = null,
    lookDirty = false
  try {
    autoAim = localStorage.getItem(preference) !== 'off'
  } catch {}
  const assistOn = () => autoAim || mouseAssist || keys.has('KeyF')
  function toggleAssist() {
    autoAim = !autoAim
    lookDirty = true
    trim = null
    tracker.clear()
    assisting = false
    try {
      localStorage.setItem(preference, autoAim ? 'on' : 'off')
    } catch {}
  }
  const boom = chaseCamera(blocks, world.groundAt && groundAt)
  const quietMotion = matchMedia('(prefers-reduced-motion: reduce)')
  function restoreModels() {
    for (const unit of combatants) unit.fade.restore()
  }
  function showProtection(unit, opacity) {
    // Only knockdown protection pulses. The cinematic and channel use the
    // same damage guard, but have their own visuals. Keep one material set
    // until recovery so a pulse never allocates or disposes materials.
    if (!unit.protected) unit.gettingUp = false
    if (unit.gettingUp) {
      const pulse = Math.sin(Math.PI * 2.5 * (t - unit.knockedAt)) ** 2
      opacity *= quietMotion.matches ? 0.55 : 0.985 - 0.88 * pulse
    }
    unit.fade.set(unit.model.root, opacity, unit.gettingUp)
  }
  const spanAngle = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle))
  const labelsFor = () =>
    me.u.card?.gear.map((g, i) =>
      family(g) === 'pods'
        ? '浮游'
        : g?.power <= 1 && effectFor(g)?.self
          ? effectFor(g).label.slice(0, 2)
          : g?.power === 0
            ? '突进'
            : g?.type === 1
              ? i
                ? '格斗'
                : '近击'
              : /磁轨炮|电磁加农炮/.test(g?.name)
                ? '磁轨炮'
                : g?.type === 3
                  ? i === 2
                    ? '重光束'
                    : '光束'
                  : null,
    )
  let labels = labelsFor()
  const formButton = $('#transform'),
    original = { model: me.model, unit: me.base }
  let other = null,
    alt = false,
    morph = null,
    formCD = 0,
    disposed = false
  const automatic = awakening(original.unit.card)
  formButton.hidden = !!automatic || !me.u.card?.other
  formButton.disabled = true
  formButton.classList.remove('alt', 'timed')
  if (me.u.card?.other) {
    formButton.querySelector('span').textContent = '装配中'
    loadOther(me.u.card)
      .then((value) => {
        if (disposed) {
          value.model.dispose()
          return
        }
        other = value
        syncFormButton()
      })
      .catch((e) => {
        if (!disposed) {
          console.warn('形态装配失败', e.message)
          formButton.querySelector('span').textContent = '未适配'
        }
      })
  }
  function requestTransform() {
    if (!state.paused && !state.waiting && !movie && respawn <= 0 && !formButton.disabled) {
      formButton.classList.add('down')
      actions.add('transform')
    }
  }
  on(formButton, 'pointerdown', (e) => {
    if (e.button === 0) requestTransform()
  })
  on(formButton, 'click', (e) => {
    if (!e.detail) requestTransform()
  })
  const cut = $('#cut')
  const names = { melee: '近击', shell: '炮弹', rapid: '速射', beam: '光束', heavy: '重射' }
  let weapon = 1,
    movie = null,
    casting = null,
    castDamage = 0,
    castResult = '',
    pulseHits = 0
  rack.hidden = !kinds
  $('#strike').hidden = !!kinds
  const ultArt = $('#ult i')
  const defaultUlt = ultArt.innerHTML
  describeUltimate()
  $('#fire span').textContent = '射击'
  const triggerButton = $('#fire')
  const triggerArt = triggerButton.querySelector('i')
  const defaultArt = triggerArt.innerHTML
  function paintSlot(b, i) {
    const g = me.u.card?.gear[i]
    b.hidden = !kinds[i]
    const short = labels?.[i] || names[kinds[i]] || ''
    const title = g?.name || short
    b.title = title
    b.querySelector('span').textContent = short
    b.setAttribute('aria-label', i + 1 + '号 ' + title)
    const art = b.querySelector('i')
    if (b.hidden) {
      art.replaceChildren()
      delete art.dataset.icon
    } else drawWeapon(art, weaponIcon(g, i, kinds[i]), g)
  }
  function showWeapon(i) {
    $('#field').dataset.weapon = String(i + 1)
    $('#fire span').textContent = labels?.[i] || names[kinds[i]]
    const title = slots[i].title
    triggerButton.title = title
    triggerButton.setAttribute('aria-label', '使用 ' + title)
    drawWeapon(triggerArt, slots[i].querySelector('i').dataset.icon, me.u.card?.gear[i])
    for (const [j, b] of slots.entries()) b.setAttribute('aria-pressed', j === i)
  }
  function equip(i) {
    if (!kinds?.[i] || movie || casting || me.stun > 0 || morph) return
    if (weapon !== i) {
      if (me.swing) me.swing.closed = true
      me.queuedMelee = me.queuedShot = null
      me.recoil = null
      if (me.striking > 0) requestCancel(me)
      trim = null
    }
    if (weapon !== i && me.action) me.action.swap = true
    if (weapon !== i) {
      me.windup = null
      me.heldFire = false
    }
    weapon = i
    showWeapon(i)
  }
  function initialSlot() {
    // Some dual-blade kits reuse the same clip for the ordinary blade
    // and the single-charge special. Open on the unlimited blade.
    const g = me.u.card?.gear
    if (kinds[0] && g?.[0] && family(g[0]) === 'melee' && !g[0].rounds &&
        g[1] && family(g[1]) === 'melee') return 0
    return kinds[1] ? 1 : kinds.findIndex(Boolean)
  }
  if (kinds) {
    slots.forEach((b, i) => {
      paintSlot(b, i)
      on(b, 'pointerdown', (e) => {
        if (e.pointerType === 'touch' && !state.paused && !state.waiting) equip(i)
      })
      on(b, 'click', (e) => {
        if (!state.paused && !state.waiting && e.pointerType !== 'touch') equip(i)
      })
    })
    equip(initialSlot())
  } else delete $('#field').dataset.weapon
  function swapForm(next) {
    trim = null
    if (alt === next) return
    const source = alt ? other : original
    const dest = next ? other : original
    me.recoil = me.swing = me.queuedShot = null
    source.rack = me.rack
    source.slot = weapon
    restoreModels()
    const old = source.model.root
    const { model, unit } = dest
    old.removeFromParent()
    old.scale.setScalar(1)
    model.reset()
    model.root.position.copy(old.position)
    model.root.rotation.copy(old.rotation)
    model.root.visible = true
    scene.add(model.root)
    alt = next
    me.model = model
    me.p = model.root.position
    me.size = model.combatScale
    model.root.scale.setScalar(model.renderScale ?? me.size)
    me.shade.scale.setScalar(me.size / original.model.combatScale)
    contact = (me.size + bot.size) * 0.5

    me.queuedMelee = null
    me.base = unit
    me.u = { ...unit, hp: me.u.hp }
    me.rack = dest.rack || createRack(me.u.card, me.model.asset)
    const fraction = me.en / me.cap
    me.lastHP = null
    refresh(me)
    me.en = fraction * me.cap
    kinds = model.weapons
    finisher = model.finisher
    labels = labelsFor()
    weapon = dest.slot ?? initialSlot()
    slots.forEach(paintSlot)
    showWeapon(weapon)
    describeUltimate()
    formButton.classList.toggle('alt', alt)
    formButton.hidden = !!automatic || (alt && !original.unit.card.reversible)
  }
  function changeForm() {
    if (
      !other ||
      casting ||
      formCD ||
      morph ||
      me.stun ||
      me.striking > 0 ||
      (me.windup !== null && !me.windup.next) ||
      me.hp <= 0 ||
      formButton.hidden
    )
      return
    const next = !alt
    const dest = next ? other : original
    const key = dest.unit.card.id > me.u.card.id ? 'change_ma' : 'change_ms'
    const early = dest.model.asset.clips.has(key) || !me.model.asset.clips.has(key)
    if (early) swapForm(next)
    const clip = me.model.asset.clips.get(key)
    const duration = clip ? clamp(clip.end / 115, 0.13, 0.27) : 0.09
    morph = { next, age: 0, key: clip ? key : null, duration }
    formCD = duration + 1.35
    me.action = { x: 0, z: 0 }
    me.windup = null
    me.heldFire = false
    me.cd = Math.max(me.cd, duration)
    burst(me)
    if (!sample(me.model.asset.fx.sound(key), 0.17)) beep(270, 0.27, 840)
  }
  function transformPulse(source, targets) {
    const radius = 6
    const obj = fx(scene, ring, 0xffc239, center(source))
    obj.rotation.x = Math.PI / 2
    obj.scale.setScalar(0.1)
    fxs.push({ obj, life: 0.44, wave: radius / (12 * 0.44) })
    for (const target of targets) {
      if (!target.hp || target.protected || (target === me && casting) ||
          center(target).distanceTo(center(source)) > radius) continue
      target.stun = Math.max(target.stun, 0.75)
      interrupt(target)
    }
  }
  function updateForm(dt) {
    if (!net && !remoteAlt && opponent?.alt && bot.hp && !bot.protected &&
        bot.litSkills.some(s => s.id === awakening(remoteBase.unit.card))) mirrorForm(true)
    if (!other) return
    if (automatic) {
      if (!alt && me.hp && !me.protected && !casting && me.litSkills.some(s => s.id === automatic)) {
        interrupt(me)
        swapForm(true)
        if (automatic === 70077) transformPulse(me, rivals)
        say(me.litSkills.find(s => s.id === automatic)?.name || me.u.card.title, 0.85)
      }
      return
    }
    formCD = Math.max(0, formCD - dt)
    const parked = alt ? original : other
    if (parked.rack) {
      const c = parked.unit.card
      const mods = modifiers(c, (me.hp * c.hp) / me.u.hp, me.sp, me.lastLife, me.level)
      applyModifiers(me, mods)
      tickRack({ rack: parked.rack, mods }, dt)
    }
    if (morph) {
      morph.age += dt
      if (morph.age >= morph.duration || me.stun) {
        swapForm(morph.next)
        morph = null
        say(me.u.card.title + '　·　' + me.u.name, 0.85)
      }
    }
    if (actions.has('transform')) changeForm()
    syncFormButton()
  }
  function syncFormButton() {
    if (!other || automatic) return
    formButton.hidden = !!automatic || (alt && !original.unit.card.reversible)
    formButton.classList.remove('down')
    formButton.querySelector('span').textContent = morph
      ? '变形中'
      : formCD
        ? formCD.toFixed(1) + 's'
        : alt
          ? '还原'
          : '变形'
    formButton.classList.toggle('timed', !!(morph || formCD))
    formButton.disabled = !!(casting || formCD || me.stun || me.striking > 0 || (me.windup !== null && !me.windup.next))
  }
  function describeUltimate() {
    const kind = me.model.asset ? ultimateSpec(me.u.card?.gear[3]).mode : ''
    const label = ultNames[kind] || '爆发'
    if (kind) drawWeapon(ultArt, 'special', me.u.card?.gear[3])
    $('#ult').dataset.mode = kind
    $('#ult strong').textContent = label
    $('#ult').title = ultimateUnlocked ? label : 'Lv.2 解锁必杀技'
    $('#ult').classList.toggle('levelLocked', !ultimateUnlocked)
    $('#field').dataset.unitLevel = level
  }
  function stopCast(result) {
    if (!casting) return
    if (casting.mode === 'area') {
      me.protected = 0
      if (result === 'complete' && pulseHits) stagger(bot, downThreshold)
    }
    casting.dispose()
    casting = null
    castResult = result
    me.cd = 0.26
    me.speed.set(0, 0, 0)
    me.action = { x: 0, z: 0 }
    if (result === 'miss' || (result === 'complete' && !pulseHits)) say('未命中 · 保留两格 SP', 1.1)
  }
  const twoCells = 200 / 3
  function startCast() {
    if (morph) {
      swapForm(morph.next)
      morph = null
    }
    if (me.striking) transmit('cutSwing')
    me.swing = null
    me.gettingUp = false
    me.stun = me.lockTime = me.down = me.protected = 0
    // Reserve just the third cell. The lower cells stay active until first contact.
    castDamage = damage(me, bot, me.u.skill, 'special')
    spendSP(100 - twoCells)
    castResult = ''
    pulseHits = 0
    me.windup = me.queuedMelee = me.recoil = me.queuedShot = null
    me.dash = me.striking = me.vy = 0
    me.powered = me.lift = me.heldFire = false
    me.speed.set(0, 0, 0)
    me.action = { x: 0, z: 0 }
    casting = castUltimate({
      me,
      bot,
      aim: muzzleTarget,
      center,
      scene,
      camera,
      sample,
      localFx,
      blocked,
      pulse(n, count) {
        const amount = Math.round((n * castDamage) / count) - Math.round(((n - 1) * castDamage) / count)
        if (!pulseHits) spendSP(twoCells)
        hurt(bot, amount, false)
        pulseHits++
        if (bot.hp <= 0) return
        if (n < count) {
          transmit('pulse')
          bot.stun = bot.lockTime = 0.205
          bot.striking = bot.dash = bot.vy = 0
          bot.speed.set(0, 0, 0)
          bot.action = { x: 0, z: 0, hit: true }
        }
      },
    })
    if (casting.mode === 'area') me.protected = casting.duration + 0.5
    me.cd = casting.duration + 0.1
    say(ultNames[casting.mode], 0.64)
  }
  function updateCast(dt) {
    if (!casting) return
    if (!me.hp || !bot.hp) {
      stopCast('cancel')
      return
    }
    const result = casting.update(dt)
    if (result) {
      stopCast(result)
      if (result === 'hit') {
        spendSP(twoCells)
        beginMovie(castDamage)
      }
    }
  }
  function endMovie() {
    if (!movie) return
    movie = null
    me.protected = bot.protected = 0
    if (rangeMode)
      rivals.forEach((u) => {
        u.model.root.visible = u.shade.visible = !!u.hp
      })
    stage.visible = true
    scene.background = baseSky
    me.shade.visible = bot.shade.visible = true
    if (watching) bot.model.finisher.reset()
    watching = false
    finisher.reset()
    cut.hidden = true
    $('#hud').classList.remove('directing')
    delete $('#field').dataset.stage
    delete $('#field').dataset.sources
    actions.clear()
  }
  function spendSP(amount) {
    me.sp = Math.max(0, me.sp - amount)
    notifyTime = readyTime = 0
    refresh(me, true)
  }
  function beginMovie(hit) {
    restoreModels()
    me.protected = bot.protected = Infinity
    me.cd = 0.24
    me.windup = null
    me.striking = 0
    me.action = { x: 0, z: 0 }
    me.model.root.rotation.y = Math.atan2(bot.p.x - me.p.x, bot.p.z - me.p.z)
    me.model.reset()
    clearFx()
    clean()
    if (!watching) transmit('movie')
    movie = { hit, time: 0, react: 0, lastHit: -1 }
    if (rangeMode)
      rivals.forEach((u, i) => {
        markers[i].hidden = true
        if (u !== bot) u.model.root.visible = u.shade.visible = false
      })
    stage.visible = false
    scene.background = new T.Color(0x03091c)
    for (const effect of activeFX) effect.update(t, 0, true)
    me.shade.visible = bot.shade.visible = false
    cut.hidden = false
    $('#hud').classList.add('directing')
    $('#cut strong').textContent = (watching ? bot : me).u.name + '  /  必杀'
  }
  function direct(dt) {
    const actor = watching ? bot : me,
      victim = watching ? me : bot
    const finisher = actor.model.finisher
    const duration = finisher.duration || 2.1
    movie.time = Math.min(duration, movie.time + dt)
    const { stage, f } = finisher.duration
      ? actor.model.perform(movie.time)
      : { stage: { index: 0, key: 'fallback', end: duration }, f: movie.time }
    const last = Math.max(0, finisher.stages.length - 1)
    const aim = center(victim)
    shotCamera(camera, center(actor), aim, stage.index, last, f / stage.end, actor.size, victim.size)
    localFx.update(dt)
    movie.react += dt
    if (!finisher.duration) {
      actor.model.advance(movie.time, dt, {
        x: 0,
        z: 0,
        ground: true,
        shot: movie.time < dt * 2,
        trigger: true,
      })
      if (movie.time >= 0.4 && movie.time < 1.7) {
        beam(center(actor), aim, 0x75ecff, 0.25)
        victim.model.react?.(movie.time - 0.4)
      }
    } else
      finisher.draw(stage, f, camera, sample, scene, aim, (profile) => {
        if (movie.time - movie.lastHit < 0.075) return
        movie.lastHit = movie.time
        movie.react = 0
        localFx.push(impact(scene, profile, aim, victim.size * (stage.index === last ? 1.18 : 0.72)))
        sample(profile.impact, 0.064)
      })
    if (movie.lastHit >= 0) victim.model.react?.(movie.react)
    const n = stage.index + 1
    const label =
      actor.model.asset.id === 'fszy1' ? ['起手', '连射', '展开', '蓄力', '齐射'][stage.index] : null
    $('#cut span').textContent =
      (label || '连段') + '　' + String(n).padStart(2, '0') + ' / ' + String(last + 1).padStart(2, '0')
    $('#cut i').style.width = (100 * movie.time) / duration + '%'
    $('#field').dataset.stage = stage.key
    $('#field').dataset.sources = String(finisher.emitters())
    actions.clear()
    if (movie.time >= duration) {
      if (watching) return
      transmit('cutEnd')
      const hit = movie.hit
      endMovie()
      localFx.push(impact(scene, me.model.asset.fx.melee, aim, 2.25 * bot.size))
      hurt(bot, hit, false)
      stagger(bot, downThreshold)
      shake = 0.17
      burst(bot)
    }
  }
  const ui = {
    time: $('#clock'),
    blue: $('#blue'),
    red: $('#red'),
    hp: $('#life b'),
    health: $('#life div span'),
    fuel: $('#life div:nth-of-type(2) span'),
    energy: $('#life small'),
    target: $('#target'),
    enemy: $('#target b'),
    bar: $('#target span'),
    dist: $('#target small'),
    notice: $('#notice'),
    flash: $('#flash'),
    sp: $('#ult span'),
  }
  function say(text, n = 0.9) {
    ui.notice.textContent = text
    noticeTime = n
  }
  const localFx = fxTrack()
  const projectiles = []
  const drones = []
  let podIndex = 0
  function deployPod(a, target, spec, slot, profile, volley, power, source, serial) {
    const enemy = a !== me
    const rig = remotePod(scene, source, profile, spec.pod.blade, enemy)
    const theta = 0.6 + 2.4 * (serial % 8)
    drones.push({
      rig,
      serial,
      a,
      target,
      slot,
      profile,
      volley,
      spec,
      theta,
      age: 0,
      tracking: 0,
      shots: 0,
      wait: 0.18,
      phase: 'launch',
      p: rig.group.position,
      power: (power * (spec.pod.limit === 1 ? 1.9 : 1.45)) / spec.pod.rounds,
    })
    localFx.push(muzzleFlash(scene, profile, source))
  }
  function podShot(d, aim) {
    const { a, target, spec, profile, volley, slot } = d
    const enemy = a !== me,
      source = d.p.clone(),
      dir = aim.clone().sub(source).normalize()
    const speed = spec.pod.blade ? 32 : 125
    localFx.push(muzzleFlash(scene, profile, source))
    sample(profile.sound, enemy ? 0.025 : 0.04)
    projectiles.push({
      source,
      current: source.clone(),
      dir,
      points: [source.clone()],
      aim,
      profile,
      trails: [bolt(scene, profile, enemy)],
      target,
      damage: d.power,
      attacker: a,
      weapon: spec,
      slot,
      speed,
      length: spec.pod.blade ? 1.2 : 4.8,
      big: false,
      enemy,
      guided: false,
      arc: false,
      travel: 0,
      limit: 9,
      fade: 0,
      first: true,
      volley,
      pod: true,
    })
    if (!enemy) telemetry.podShots = String(Number(telemetry.podShots || 0) + 1)
  }
  function removeDrone(i, hit) {
    const d = drones[i]
    if (hit) hitFx(d.p, 0xffbb58, 6)
    d.rig.dispose()
    drones.splice(i, 1)
  }
  function updateDrones(dt) {
    for (let i = drones.length - 1; i >= 0; i--) {
      const d = drones[i],
        { a, target, p, spec } = d,
        rule = spec.pod
      d.age += dt
      if (!a.hp || !target.hp || respawn > 0 || d.age > rule.duration + 4) {
        removeDrone(i, false)
        continue
      }
      if (
        !canTrack(a, target) ||
        d.shots >= rule.rounds ||
        d.tracking > rule.duration ||
        (d.phase === 'launch' && d.age > 2.5)
      )
        d.phase = 'return'
      const returning = d.phase === 'return'
      const focus = center(returning ? a : target)
      const theta = d.theta + d.age * (rule.blade ? 2.35 : 1.48)
      const radius = Math.max(2.35, 3.6 * target.size)
      const goal = returning
        ? focus
        : focus
            .clone()
            .add(V(Math.cos(theta) * radius, 1.05 + Math.sin(theta * 1.6) * 0.65, Math.sin(theta) * radius))
      // Keep the orbit on the target's side of cover. Climb in free
      // space until the next segment clears the roof, including on return.
      if (!returning && blocked(focus, goal)) goal.lerp(focus, 0.88)
      const velocity = d.phase === 'orbit' ? Math.max(17, rule.speed * 0.76) : rule.speed
      const next = podStep(p, goal, velocity * dt, blocked)
      if (!next) {
        removeDrone(i, true)
        continue
      }
      p.copy(next)
      if (returning && p.distanceTo(focus) < 0.45) {
        removeDrone(i, false)
        continue
      }
      if (d.phase === 'launch' && p.distanceTo(focus) < radius + 1.1 && !blocked(p, focus)) d.phase = 'orbit'
      let fired = false
      if (d.phase === 'orbit') {
        d.tracking += dt
        d.wait -= dt
        if (d.wait <= 0 && !target.protected && p.distanceTo(focus) < 6.8 && !blocked(p, focus)) {
          podShot(d, focus)
          d.shots++
          d.wait = rule.cadence
          fired = true
        }
      }
      d.rig.draw(focus, fired)
    }
    const count = drones.filter((d) => d.a === me).length
    telemetry.pods = String(count)
    telemetry.enemyPods = String(drones.length - count)
    const readout = $('#podsOut')
    const msg = count ? '浮游单元 × ' + count : ''
    if (readout.textContent !== msg) readout.textContent = msg
  }
  function canDeploy(a, w, target) {
    if (!w.pod) return true
    const range = shotRange(a, a.rack.indexOf(w))
    return (
      (a !== me || assisting) &&
      canTrack(a, target) &&
      center(a).distanceTo(center(target)) <= range &&
      drones.filter((d) => d.a === a && d.spec === w).length < w.pod.limit
    )
  }
  const numbers = []
  let numberId = 0
  function damagePop(unit, actual, melee) {
    const el = document.createElement('b')
    const incoming = unit === me
    el.className = 'damagePop' + (incoming ? ' incoming' : actual >= 1200 ? ' heavy' : '')
    const blade = !incoming && melee
    const previous = numbers.filter(n => n.unit === unit)
    const last = previous.at(-1)
    let hits = 1
    if (blade) {
      // One live readout per melee chain. Refresh the individual damage and
      // stagger value on every hit without piling up fifteen labels.
      if (last?.blade && t - last.time <= 0.56) {
        hits = last.hits + 1
        last.el.remove()
        numbers.splice(numbers.indexOf(last), 1)
        previous.pop()
      }
      el.classList.add('bladeHit')
      el.dataset.combo = hits === 1 ? 'HIT' : hits + ' HIT'
    }
    el.textContent = '−' + actual
    if (previous.length >= 8) {
      previous[0].el.remove()
      numbers.splice(numbers.indexOf(previous[0]), 1)
    }
    const lane = blade ? (unit.p.x < me.p.x && rangeMode ? 1 : 0) : previous.length ? unit.nextDamageLane : 0
    unit.nextDamageLane = (lane + 1) % 8
    numbers.push({ el, unit, point: center(unit), time: t, lane, incoming, blade, hits })
    $('#damageLayer').append(el)
    if (numbers.length > 48) numbers.shift().el.remove()
    telemetry.damageCount = String(++numberId)
  }
  function drawDamage() {
    for (let i = numbers.length - 1; i >= 0; i--) {
      const { point, el, time, lane, incoming, blade } = numbers[i]
      const age = t - time
      if (age > 0.86) {
        el.remove()
        numbers.splice(i, 1)
        continue
      }
      const screen = point.clone().project(camera)
      const side = lane % 2 ? -1 : 1
      const x = innerWidth * 0.5 * (1 + screen.x)
      const y = innerHeight * 0.5 * (1 - screen.y)
      const col = side * (Math.min(100, innerWidth * 0.1) + Math.sin(age * 3) * 16)
      const row = blade && rangeMode && numbers[i].unit === bot ? 38 : Math.floor(lane / 2) * 27
      el.hidden = screen.z > 1 || screen.z < -1 || Math.abs(screen.x) > 1.1 || Math.abs(screen.y) > 1.1
      const left = clamp(x + col, 34, innerWidth - 34),
        top = clamp(y - (incoming ? 35 : 4) - row - age * 35, 26, innerHeight - 42)
      el.style.transform =
        'translate3d(' +
        left +
        'px,' +
        top +
        'px,0) translate(-50%,-50%) scale(' +
        (1 + 0.33 * Math.max(0, 1 - age * 7)) +
        ')'
      el.style.opacity = String(Math.min(1, (0.86 - age) * 4))
    }
  }
  function clearFx(keepNumbers = false) {
    for (const d of drones) d.rig.dispose()
    drones.length = 0
    $('#podsOut').textContent = ''
    telemetry.pods = telemetry.enemyPods = telemetry.podShots = '0'
    if (!keepNumbers) {
      for (const n of numbers) n.el.remove()
      numbers.length = 0
    }
    localFx.clear()
    for (const s of projectiles) for (const trail of s.trails) trail.dispose()
    projectiles.length = 0
    $('#field').dataset.projectiles = '0'
    silence()
    for (let e of [...fxs, ...shots]) e.obj.removeFromParent()
    fxs = []
    shots = []
  }
  const tilt = new Map()
  // In friend matches each player simulates their own inputs and hit tests.
  // The host advances the clock, stocks and rounds. Old packets expire on respawn.
  let round = 0,
    remotePose = null,
    nextPose = 0,
    watching = false,
    remoteAlt = false
  const remoteBase = { model: bot.model, unit: bot.base }
  const remoteHome = net && !net.host
  const modeRules = rules(arena?.mode, arena?.seconds, me.base.card?.rank, bot.base.card?.rank)
  $('#score small').textContent = modeRules.label
  $('#field').dataset.match = net ? 'peer' : arena ? 'cpu' : 'quick'
  const transmit = (type, data = {}) => net?.send({ type, round, ...data })
  function mirrorForm(next) {
    if ((!net && !awakening(remoteBase.unit.card)) || remoteAlt === next || !opponent?.alt) return
    const rig = next ? opponent.alt : remoteBase
    bot.fade.restore()
    const old = bot.model.root
    old.removeFromParent()
    bot.model = rig.model
    bot.model.root.position.copy(old.position)
    bot.model.root.rotation.copy(old.rotation)
    bot.model.root.visible = true
    bot.model.reset()
    bot.p = bot.model.root.position
    bot.u = { ...rig.unit, hp: bot.u.hp }
    bot.size = bot.model.combatScale
    bot.model.root.scale.setScalar(bot.model.renderScale ?? bot.size)
    bot.recoil = bot.swing = bot.windup = null
    bot.striking = 0
    bot.rack = createRack(bot.u.card, bot.model.asset)
    bot.lastHP = null
    refresh(bot, true)
    scene.add(bot.model.root)
    contact = (me.size + bot.size) * 0.5
    remoteAlt = next
    if (next && awakening(remoteBase.unit.card) === 70077) transformPulse(bot, [me])
  }
  const safeVec = (v) =>
    Array.isArray(v) && v.length === 3 && v.every((n) => Number.isFinite(n) && Math.abs(n) < 5000)
  function incoming(d) {
    if (!d || done || disposed || d.round !== round) return
    if (d.type === 'clock' && remoteHome && Number.isFinite(d.left)) {
      remaining = clamp(d.left, 0, modeRules.seconds)
      return
    }
    if (d.type === 'result' && remoteHome && [d.blue, d.red, d.result].every(Number.isFinite)) {
      blue = d.red
      red = d.blue
      hud()
      conclude(-d.result)
      return
    }
    if (d.type === 'respawn' && remoteHome && [d.blue, d.red, d.mine, d.rival].every(Number.isFinite)) {
      blue = d.red
      red = d.blue
      respawn = 0
      round++
      reset()
      me.hp = clamp(d.rival, 1, me.u.hp)
      bot.hp = clamp(d.mine, 1, bot.u.hp)
      refresh(me)
      refresh(bot)
      return
    }
    if (d.type === 'ko' && remoteHome && [d.blue, d.red].every(Number.isFinite)) {
      blue = d.red
      red = d.blue
      respawn = 2
      clean()
      clearFx(true)
      say('重新出击', 1)
      return
    }
    if (respawn > 0) return
    if (
      d.type === 'pose' &&
      safeVec(d.pos) &&
      safeVec(d.vel) &&
      Number.isFinite(d.sp) &&
      Number.isFinite(d.angle)
    ) {
      remotePose = d
      mirrorForm(!!d.alt)
      bot.sp = clamp(d.sp, 0, 100)
      if (!bot.down && !movie && d.safe) bot.protected = Math.max(bot.protected, 0.15)
      refresh(bot, true)
    } else if (
      d.type === 'shot' &&
      [0, 1, 2].includes(d.slot) &&
      safeVec(d.aim) &&
      !movie &&
      bot.u.card?.gear[d.slot]
    ) {
      bot.action.shot = true
      const p = bot.rack[d.slot].sequence[0]
      const index = Number.isInteger(d.index) && p.shots?.[d.index] != null ? d.index : 0
      bot.recoil = {
        ...p, slot: d.slot, start: t, rate: bot.mods.rate,
        burstIndex: index, first: p.shots?.[index] ?? p.first,
      }
      bot.striking = 0
      animateUnit(bot, me, 0)
      launch(
        bot,
        me,
        0,
        d.slot === 2,
        d.slot,
        V(...d.aim),
        !!d.guided,
        Number.isSafeInteger(d.serial) ? d.serial : 0,
        d.manual === true,
      )
    } else if (d.type === 'intercept' && Number.isSafeInteger(d.serial)) {
      const i = drones.findIndex((p) => p.a === me && p.serial === d.serial)
      if (i >= 0) removeDrone(i, true)
    } else if (d.type === 'swing' && [0, 1, 2].includes(d.slot) && bot.rack[d.slot].melee) {
      startSwing(bot, me, d.slot, Number.isInteger(d.combo) && d.combo >= 0 && d.combo < 9 ? d.combo : 0, d)
    } else if (d.type === 'cutSwing' && bot.striking) {
      bot.striking = 0
      bot.action.swap = true
    } else if (d.type === 'movie' && !movie && bot.model.finisher) {
      watching = true
      beginMovie(0)
    } else if (d.type === 'cutEnd' && watching) {
      endMovie()
    } else if (d.type === 'hit' && Number.isFinite(d.n) && d.n > 0 && !movie) {
      const damage = clamp(Math.round(d.n), 1, 15000)
      if (d.origin) {
        const {form,slot,id} = d.origin
        const card = [remoteBase.unit.card, opponent?.alt?.unit.card].find(c => c && c.id === form)
        if (!card || ![0,1,2].includes(slot) || (card.gear[slot]?.id ?? 0) !== id) return
        const w = weaponSpec(card.gear[slot],slot)
        weaponHit(bot, me, damage, {...w, origin:d.origin}, d.trigger === true, true)
      } else hurt(me, damage, !!d.sp, true)
    } else if (d.type === 'stop' && d.ultimate === true) {
      stagger(me, downThreshold)
    } else if (d.type === 'pulse' && !casting && !movie) {
      me.stun = me.lockTime = 0.205
      me.speed.set(0, 0, 0)
      beam(center(bot), center(me), 0x60eaff, 0.28)
    } else if (d.type === 'proc' && Number.isInteger(d.weapon) && !movie) {
      const gun = [remoteBase.unit.card, opponent?.alt?.unit.card]
        .filter(c => c && c.id === d.form)
        .flatMap((c) => c.gear.slice(0, 3))
        .find((g) => g?.id === d.weapon)
      const e = effectFor(gun)
      if (e?.self) proc(bot, me, e, true)
    }
  }
  function moveRival(dt) {
    const d = remotePose
    if (!d) return
    const position = V(...d.pos)
    position.x = clamp(position.x, -bounds[0], bounds[0])
    position.z = clamp(position.z, -bounds[1], bounds[1])
    const floor = groundAt(position.x, position.z, position.y + bot.size*3.4)
    position.y = clamp(position.y, floor, sky)
    bot.p.lerp(position, 1 - Math.exp(-32 * dt))
    motion.recover(bot)
    bot.speed.set(...d.vel)
    bot.powered = bot.action.boosting = !!d.boost
    bot.lift = bot.action.lift = !!d.lift
    bot.vy = d.vel[1]
    bot.ground = !!d.ground
    bot.action.x = clamp(d.vel[0] / 8, -1, 1)
    bot.action.z = clamp(d.vel[2] / 8, -1, 1)
    bot.shade.position.set(bot.p.x, floor + 0.043, bot.p.z)
    for (const k of ['down', 'stun', 'protected', 'recover']) bot[k] = Math.max(0, bot[k] - dt)
    if (!bot.recover) bot.stagger = 0
  }
  function sendPose() {
    if (!net || t < nextPose) return
    nextPose = t + 0.045
    transmit('pose', {
      pos: me.p.toArray(),
      vel: [me.speed.x, me.vy, me.speed.z],
      angle: me.model.root.rotation.y,
      ground: me.ground,
      boost: me.powered,
      lift: me.lift,
      sp: me.sp,
      alt,
      safe: !!me.protected,
    })
    if (net.host) transmit('clock', { left: remaining })
  }
  if (net) net.receive = incoming

  function reset() {
    respawn = 0
    actions.delete('transform')
    trim = lockPress = null
    telemetry.lastTrim = '0,0'
    tracker.clear()
    remotePose = null
    nextPose = 0
    mirrorForm(false)
    if (movie) endMovie()

    stopCast('reset')
    castResult = ''
    pulseHits = 0
    restoreModels()
    boom.reset()
    morph = null
    formCD = 0
    if (alt) swapForm(false)
    notifyTime = readyTime = 0
    charged = ultimateUnlocked && me.sp >= 100
    notification.hidden = readyBanner.hidden = true
    original.rack = null
    if (other) other.rack = null
    clearFx()
    for (const key of [
      'meleeSlot',
      'meleeDamage',
      'meleePart',
      'meleeCombo',
      'family',
      'diameter',
      'pellets',
      'contacts',
      'impact',
      'blastDamage',
      'blastRadius',
      'blastScale',
      'blastContact',
      'blastPoint',
      'fx',
      'emitters',
      'muzzles',
      'obstructed',
      'tracer',
      'sfx',
      'kind',
      'body',
    ])
      delete $('#field').dataset[key]
    for (let a of combatants) {
      const base = a.base
      const losses = a === me ? red : blue
      const lives = a === me ? modeRules.mine : modeRules.theirs
      const lastLife = !!lives && losses === lives.length - 1
      const previous = modeRules.survival && a.hp > 0 ? a.hp : 0
      a.u.hp = Math.round(base.hp * (lastLife && base.card?.passives.some((s, i) => s.id === 70020 && a.level >= passiveLevel(i)) ? 1.18 : 1))
      Object.assign(a, {
        phaseLock: 0,
        specialWait: 2.6,
        controlWait: 0,
        strikePower: 0,
        hp: previous || Math.round(a.u.hp * (lives?.[losses] ?? 1)),
        striking: 0,
        queuedShot: null,
        recoil: null,
        lastSlot: -1,
        lastShot: -10,
        rack: createRack(a.u.card, a.model.asset),
        down: 0,
        gettingUp: false,
        protected: 0,
        stagger: 0,
        lastImpact: null,
        statuses: new Map(),
        surge: 0,
        windup: null,
        heldFire: false,
        en: a.u.boost,
        sp: a.sp ?? 0,
        swing: null,
        queuedMelee: null,
        vy: 0,
        ground: true,
        dash: 0,
        speed: V(),
        powered: false,
        depleted: false,
        lift: false,
        cd: a === me ? 0 : 1.45,
        action: { x: 0, z: 0 },
        charge: 0,
        stun: 0,
        lockTime: 0,
        recover: 0,
        cap: a.u.boost,
        lastHP: null,
        lastLife,
        dir: V(),
        jumpCD: 0,
        evade: 0,
      })
      // Built-in units already specify their fire interval in seconds.
      if (!a.model.asset) a.rack[1].delay = a.u.rate
      a.litSkills = []
      refresh(a, true)
      const sign = (a === me) !== !!remoteHome ? 1 : -1
      a.p.set(spawnX + sign * start.x, 0, spawnZ + sign * start.z)
      if (rangeMode && a !== me) {
        const side = [0, -1, 1][rivals.indexOf(a)]
        // Look for a clear lane near the same elevation as the center target.
        if (side) {
          let best = Infinity
          for (const x of [8, 7, 9, 6, 10, 5, 11])
            for (const z of [0, 3, 6, 9, 12, -3]) {
              const pos = V(spawnX + x * side, 0, spawnZ - spawnOffset + z)
              pos.y = groundAt(pos.x, pos.z)
              const penalty =
                (blocked(center(me), pos.clone().add(V(0, 1.56 * a.size, 0))) ? 1000 : 0) +
                Math.abs(pos.y - me.p.y) +
                Math.abs(8 - x) +
                Math.abs(z) * 0.25
              if (penalty < best) {
                best = penalty
                a.p.copy(pos)
              }
            }
        }
        a.homeX = a.p.x
      }
      a.p.y = groundAt(a.p.x, a.p.z)
      a.safe = null
      motion.recover(a)
      a.p.y = groundAt(a.p.x, a.p.z)
      a.model.reset()
      a.model.root.visible = a.shade.visible = true
    }
    syncFormButton()
    pitch = 0
    forward.subVectors(bot.p, me.p).setY(0).normalize()
    yaw = Math.atan2(forward.x, -forward.z)
    me.model.root.rotation.y = Math.atan2(forward.x, forward.z)
    bot.model.root.rotation.y = Math.atan2(-forward.x, -forward.z)
    zoom = 0
    say(kinds ? '' : '长按推进加速  ·  按住跳跃升空', 1.65)
  }
  reset()
  function clean() {
    me.queuedMelee = me.queuedShot = null
    keys.clear()
    held.clear()
    tilt.clear()
    lookPointers.clear()
    trim = lockPress = null
    fPressed = null
    manualFire = mouseAssist = assisting = false
    actions.clear()
    releaseStick()
    buttons.forEach((k) => $('#' + k).classList.remove('down'))
  }
  clean()
  const state = {
    paused: false,
    waiting: false,
    waitForLandscape(value) {
      if (state.waiting === value) return
      state.waiting = value
      clean()
      if (value) silence()
    },
    update,
    dispose() {
      stopCast('exit')
      endMovie()
      restoreModels()
      if (net) net.receive = null
      mirrorForm(false)
      disposed = true
      markers.forEach((m) => m?.remove())
      activeFX.forEach((f) => f.dispose())
      for (const obj of [...stage.children]) scene.add(obj)
      stage.removeFromParent()
      if (fog) {
        fog.near /= terrainScale
        fog.far /= terrainScale
      }
      camera.far = far
      camera.updateProjectionMatrix()
      if (alt) swapForm(false)
      ultArt.innerHTML = defaultUlt
      delete ultArt.dataset.icon
      triggerArt.innerHTML = defaultArt
      delete triggerArt.dataset.icon
      triggerButton.removeAttribute('aria-label')
      triggerButton.removeAttribute('title')
      triggerButton.style.removeProperty('--wait')
      events.abort()
      clean()
      clearFx()
      other?.model.dispose()
      for (let a of combatants) {
        a.model.root.removeFromParent()
        a.model.root.scale.setScalar(1)
        a.p.set(0, 0, 0)
        a.model.root.visible = true
        a.model.reset()
        a.shade.removeFromParent()
        a.shade.geometry.dispose()
        a.shade.material.dispose()
      }
      blocks.forEach((b) => (b.g.visible = true))
    },
  }
  function pause() {
    if (state.waiting || state.paused || done || $('#modal').open) return
    state.paused = !net
    silence()
    clean()
    popup(
      'PAUSED',
      net ? '联机对战仍在进行' : '对战暂停',
      arena
        ? '<p>' + modeRules.label + ' · 返回房间将结束当前对局。</p>'
        : '<p>先得 3 分获胜。用左摇杆或 WASD 移动，按住射击或 J 连射。长按推进或 Shift 持续加速，按住跳跃或空格升空。按住推进向上或向下滑可改变高度，电脑按 C 下降。共用蓝条，落地恢复。退出本局不会记录战报。</p>',
      [
        [
          '继续对战',
          () => {
            state.paused = false
          },
        ],
        ['退出本局', exit],
      ],
    )
  }
  on($('#pause'), 'click', pause)
  on(document, 'visibilitychange', () => {
    if (document.hidden) {
      if (net) clean()
      else pause()
    }
  })
  on(window, 'blur', () => {
    if (!document.hidden) clean()
  })
  const mapping = {
    KeyF: 'assist',
    KeyR: 'transform',
    KeyI: 'aux',
    KeyJ: 'fire',
    ShiftLeft: 'boost',
    ShiftRight: 'boost',
    KeyK: 'strike',
    KeyL: 'ult',
    Space: 'jump',
  }
  on(window, 'keydown', (e) => {
    if (state.waiting || state.paused || done || $('#modal').open) return
    if (e.code === 'Escape') {
      e.preventDefault()
      pause()
      return
    }
    if (e.code in mapping || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyC'].includes(e.code)) e.preventDefault()
    if (e.repeat) return
    if (movie) return
    if (kinds && !e.ctrlKey && !e.altKey && !e.metaKey && /^(Digit[123]|Numpad[123]|KeyQ)$/.test(e.code)) {
      e.preventDefault()
      if (e.code === 'KeyQ') {
        for (let n = 1; n <= kinds.length; n++) {
          const index = (weapon + n) % kinds.length
          if (kinds[index]) {
            equip(index)
            break
          }
        }
      } else equip(Number(e.code.slice(-1)) - 1)
      return
    }
    if (e.code === 'KeyF' && kinds) fPressed = performance.now()
    keys.add(e.code)
    if (mapping[e.code]) actions.add(mapping[e.code])
  })
  on(window, 'keyup', (e) => {
    keys.delete(e.code)
    if (e.code === 'KeyF' && fPressed !== null) {
      if (!state.paused && !movie && performance.now() - fPressed < 240) toggleAssist()
      fPressed = null
    }
  })
  // A captured trigger adjusts only this volley. It never becomes a camera
  // gesture, even if the target disappears before the finger lifts.
  on(aimPad, 'contextmenu', (e) => e.preventDefault())
  on(aimPad, 'pointerdown', (e) => {
    if (
      !kinds ||
      movie ||
      state.waiting ||
      state.paused ||
      e.target.closest('#pad,button:not(#fire),#weapons')
    )
      return
    const trigger = e.target.closest('#fire')
    if (touchLock && autoAim) {
      if (trigger && e.button === 0) {
        if ((!me.rack[weapon].melee || directed(me.u.card?.gear[weapon])) && !me.rack[weapon].utility && trim?.id == null) {
          trim = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            width: trigger.getBoundingClientRect().width,
            x: 0,
            y: 0,
            unit: assisting ? bot : null,
          }
          lookDirty = true
        }
        return
      }
      if (assisting) return
    }
    if (!trigger) aimPad.setPointerCapture(e.pointerId)
    if (e.pointerType === 'mouse') {
      if (e.button === 2) mouseAssist = true
      else if (e.button === 0 && !trigger) {
        manualFire = true
        actions.add('fire')
      }
    }
    lookPointers.set(e.pointerId, [e.clientX, e.clientY, 0])
  })
  on(aimPad, 'pointermove', (e) => {
    if (trim?.id === e.pointerId && !movie && !state.paused && !casting && !me.stun) {
      if (!assisting || trim.unit !== bot) {
        trim.startX = e.clientX
        trim.startY = e.clientY
        trim.unit = assisting ? bot : null
      }
      Object.assign(trim, fireTrim(e.clientX - trim.startX, e.clientY - trim.startY, trim.width))
      lookDirty = true
      return
    }
    if (touchLock && autoAim && assisting) {
      lookPointers.delete(e.pointerId)
      return
    }
    const prev = lookPointers.get(e.pointerId)
    if (!prev || movie || state.paused) return
    if (e.pointerType === 'mouse') {
      mouseAssist = !!(e.buttons & 2)
      manualFire = !!(e.buttons & 1)
    }
    const sens = (e.pointerType === 'mouse' ? 1.65 : 2.45) / Math.max(300, innerHeight)
    if (!me.stun && !casting) {
      const travel = Math.hypot(e.clientX - prev[0], e.clientY - prev[1])
      prev[2] += travel
      if (travel > 0 && prev[2] >= (e.pointerType === 'mouse' ? 2 : 4)) {
        if (!touchLock) tracker.drag()
        assisting = false
        lookDirty = true
      }
      yaw += clamp((e.clientX - prev[0]) * sens, -1, 1)
      pitch = clamp(pitch - (e.clientY - prev[1]) * sens, -1.05, 0.93)
    }
    prev[0] = e.clientX
    prev[1] = e.clientY
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    on(aimPad, type, (e) => {
      // Preserve a quick flick through the existing firing animation, but
      // cancel it immediately on OS interruption or lost capture.
      if (trim?.id === e.pointerId) {
        if (type === 'pointerup') trim.id = null
        else trim = null
        lookDirty = true
      }
      lookPointers.delete(e.pointerId)
      if (e.pointerType === 'mouse') manualFire = mouseAssist = false
    })
  on(window, 'mousedown', (e) => {
    if (!kinds || movie || state.waiting || state.paused || e.target.closest?.('button,#pad')) return
    if (e.button === 2) mouseAssist = true
    if (e.button === 0) {
      manualFire = true
      actions.add('fire')
    }
  })
  on(window, 'mouseup', (e) => {
    if (e.button === 2) mouseAssist = false
    if (e.button === 0) manualFire = false
  })
  function move(e) {
    if (e.pointerId !== stick) return
    let r = pad.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2
    let radius = r.width * 0.31,
      d = Math.max(radius, Math.hypot(x, y))
    const old = outer
    // Leave a full-speed walking band outside the pad for peeking from cover.
    outer = d > r.width * (outer ? 0.57 : 0.72)
    if (!old && outer) actions.add('boost')
    pad.classList.toggle('sprint', outer)
    sx = x / d
    sy = -y / d
    pad.firstChild.style.transform = 'translate(' + sx * radius + 'px,' + -sy * radius + 'px)'
  }
  function releaseStick(e) {
    if (e && e.pointerId !== stick) return
    stick = null
    outer = false
    pad.classList.remove('sprint')
    sx = sy = 0
    pad.firstChild.style.transform = ''
  }
  on(pad, 'pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    // A missing cancel/lost-capture must never reserve the pad indefinitely.
    // Only another contact starting on the pad can take it over.
    releaseStick()
    stick = e.pointerId
    try { pad.setPointerCapture(stick) } catch { /* window listeners still receive the pointer */ }
    move(e)
  })
  on(window, 'pointermove', move)
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    window.addEventListener(event, releaseStick, { capture:true, signal:events.signal })
  }
  on(window, 'pagehide', clean)
  for (const event of ['touchend','touchcancel']) {
    on(window, event, e => {
      if (e.touches.length) return
      releaseStick()
      // Keep queued taps, discard stale touch holds (a stuck fire button
      // continuously enters melee and makes movement appear unresponsive).
      held.clear()
      tilt.clear()
      lookPointers.clear()
      buttons.forEach(k => $('#' + k).classList.remove('down'))
    })
  }
  for (let key of buttons) {
    let el = $('#' + key)
    on(el, 'pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      try { el.setPointerCapture(e.pointerId) } catch { /* handled by the window release below */ }
      if (key === 'assist') {
        if (!movie && !state.paused && !state.waiting) {
          if (touchLock) lockPress = { id: e.pointerId, start: performance.now() }
          else toggleAssist()
        }
      } else actions.add(key)
      held.set(e.pointerId, key)
      if (key === 'boost') tilt.set(e.pointerId, { y: e.clientY, axis: 0 })
      el.classList.add('down')
    })
    on(el, 'pointermove', (e) => {
      const input = tilt.get(e.pointerId)
      if (input) {
        const dy = input.y - e.clientY
        input.axis = Math.abs(dy) < 13 ? 0 : clamp(dy / 42, -1, 1)
      }
    })
    const release = (e) => {
      if (held.get(e.pointerId) !== key) return
      if (key === 'assist' && lockPress?.id === e.pointerId) {
        if (e.type === 'pointerup') {
          checkHold()
          if (lockPress && !movie && !state.paused && !state.waiting) toggleAssist()
        }
        lockPress = null
      }
      held.delete(e.pointerId)
      tilt.delete(e.pointerId)
      if (![...held.values()].includes(key)) el.classList.remove('down')
    }
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) on(window, event, release)
    on(el, 'click', (e) => {
      if (!e.detail && !movie && !state.paused) {
        if (key === 'assist') toggleAssist()
        else actions.add(key)
      }
    })
  }
  function hitFx(p, col, n = 8) {
    for (let j = 0; j < n; j++) {
      let obj = fx(scene, ball, col, p)
      const spark = me.model.asset ? 0.035 : 0.11
      obj.scale.setScalar(spark * (0.45 + Math.random()))
      fxs.push({
        obj,
        v: V(Math.random() - 0.5, Math.random() - 0.27, Math.random() - 0.5).multiplyScalar(10),
        life: 0.13 + Math.random() * 0.18,
      })
    }
  }
  function beam(p, q, c, w = 0.074) {
    let obj = fx(scene, tube, c, p.clone().lerp(q, 0.5))
    obj.scale.set(w, p.distanceTo(q), w)
    obj.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize())
    fxs.push({ obj, life: 0.108, beam: true })
  }
  function refresh(a, quiet = false) {
    if (a.lastHP === a.hp && a.lastSP === a.sp) return
    a.lastSP = a.sp
    a.lastHP = a.hp
    const old = a.cap || a.u.boost
    a.mods = modifiers(a.u.card, a.u.card ? (a.hp * a.u.card.hp) / a.u.hp : a.hp, a.sp, a.lastLife, a.level)
    const chip = fitSkill(a.u, a.mods, a.sp)
    applyModifiers(a, a.mods)
    a.cap = Math.round(a.u.boost * a.mods.fuel)
    a.en = Math.min(a.cap, a.en + Math.max(0, a.cap - old))
    const previous = a.litSkills || []
    a.litSkills = a.mods.active
    const lit = a.litSkills.filter((s) => !previous.some((p) => s.id === p.id))
    if (a === me) {
      const list = $('#perks')
      const skills = [...(a.u.card?.passives || [])]
      if (chip) skills.push(chip)
      const signature = skills.map((s) => s.id).join('/')
      if (skillKeys.dataset.ids !== signature) {
        notifyTime = 0
        skillKeys.dataset.ids = signature
        skillKeys.replaceChildren(...skills.map((s) => {
          const key = document.createElement('button')
          key.dataset.skill = s.id
          key.dataset.name = s.name
          key.dataset.effect = skillInfo(s).text
          drawSkill(key, s)
          return key
        }))
      }
      list.hidden = !skills.length
      $('#field').dataset.kit = a.u.kit || '0000'
      $('#field').dataset.chipActive = String(!!chip && a.litSkills.includes(chip))
      const activated = []
      for (const [index, s] of skills.entries()) {
        const active = a.litSkills.includes(s)
        const key = skillKeys.children[index]
        const status = active ? '已发动' : s.chip ? 'SP 1格'
          : skillRequirement(s, index, (100 * a.hp) / a.u.hp, a.sp, a.lastLife, a.level)
        if (key.dataset.state !== status) notifyTime = 0
        key.style.setProperty('--skill', '#' + skillTint(s, a.model.asset?.fx).getHexString())
        key.classList.toggle('on', active)
        key.dataset.state = status
        const locked = !s.chip && a.level < passiveLevel(index)
        key.classList.toggle('levelLocked', locked)
        key.dataset.slot = s.chip ? '卡' : locked ? 'Lv.' + passiveLevel(index) : index + 1
        key.setAttribute('aria-label', [s.name, status, key.dataset.effect].join('，'))
        if (lit.includes(s)) activated.push(key)
      }
      if (!quiet && activated.length && a.hp > 0) {
        showSkills(activated, 2.1)
        beep(670, 0.28, 1330, 0.054)
      }
    }
  }
  function damage(from, to, n, kind) {
    const a = from.mods,
      d = to.mods
    if (!from.u.card && !to.u.card) return n
    if (d.phase && !to.phaseLock && kind !== 'special') {
      to.phaseLock = 4
      if (to === me) say('伤害无效化')
      return 0
    }
    const dist = from.p.distanceTo(to.p)
    const defense = d.armor * (kind === 'melee' ? d.short : dist < 21 ? d.mid : d.long)
    const resistance =
      kind === 'shell' || kind === 'rapid' ? d.solid : kind === 'beam' || kind === 'heavy' ? d.beam : 1
    const mult = kind === 'melee' ? a.melee : kind === 'special' ? a.special : 1
    return Math.max(1, Math.round(n * a.damage * mult * defense * resistance))
  }
  function requestCancel(a) {
    if (!a.striking || !a.swing) return
    // Stop pending contact immediately. A buffered swap still waits for the release cue.
    a.swing.cut = true
    a.dash = 0
    a.queuedMelee = null
    advanceSwing(a)
  }
  function advanceSwing(a) {
    if (!a.striking || !a.swing) return
    const s = a.swing,
      elapsed = t - s.start
    if (s.closing && !s.cut) {
      // Spend approach time in the boost animation, not the weapon's hit window.
      s.start = t
      return
    }
    if (s.cut && (s.closing || elapsed + 1e-7 >= s.cancel)) {
      a.striking = a.dash = 0
      if (s.exit) dash(a, s.exit)
      a.action.swap = true
      if (a === me) transmit('cutSwing', {})
    } else if (elapsed + 1e-7 >= s.duration) {
      // A slow frame can span the last hit marker and the clip boundary.
      if (a === me || (!net && !rangeMode)) strike(a)
      a.striking = 0
      const w = a.rack[a.strikeSlot]
      if (w.continuousSpin && !s.closed && !s.cut && a.hp && !a.stun &&
          (a === me || !net) && s.combo + 1 < w.sequence.length) {
        const next = startSwing(a, a === me ? bot : me, a.strikeSlot, s.combo + 1)
        next.heading = s.heading
        next.start = s.start + s.duration
        a.striking = next.duration - (t - next.start)
      }
    } else a.striking = s.duration - elapsed
  }
  function playSwing(a) {
    const s = a.swing
    s.closing = false
    a.speed.set(0, 0, 0)
    a.dash = a.vy = 0
    a.powered = a.lift = false
    s.start = t
    a.action.punch = true
    if (a === me) {
      transmit('swing', { slot: a.strikeSlot, combo: s.combo, heading: s.heading, pitch: s.pitch })
      if (!sample(a.model.asset?.fx.sound(s.key || 'atk01_stay01'), 0.15)) beep(660, 0.14, 117)
    }
  }
  // The cartridge buys a finite sequence, never another opener. Keep the
  // reload ticking in the background, even while the next cut is available.
  // Remember the combo separately from the short input buffer. Waiting
  // for the next tap neither freezes the attacker nor extends enemy stun.
  function inChain(a, slot) {
    const last = a.swing
    if (!last || last.cut || last.closed || a.strikeSlot !== slot) return false
    const grace = a.rack[slot].cap ? 0.36 : 1.05
    return t <= last.start + last.duration + grace + 1e-7
  }
  function nextCut(a, slot) {
    return inChain(a, slot) ? (a.swing.combo + 1) % a.rack[slot].sequence.length : 0
  }
  function facingForRush(delta) {
    // With a lock, the pilot can already face the target while the
    // camera is still catching up. Free aim uses the reticle direction.
    delta.setY(0).normalize()
    if (kinds && !assisting) return delta.dot(forward) >= 0.985
    const yaw = me.model.root.rotation.y
    return delta.x * Math.sin(yaw) + delta.z * Math.cos(yaw) >= 0.92
  }
  function directed(g, stroke) {
    return stroke?.kind === '鞭节' || stroke?.kind === '喷口估算' || /鞭|龙爪|伸缩|火焰喷射/.test(g?.name)
  }
  function meleeAim(a, target, g, stroke, remote) {
    const manual = a === me && kinds && !assisting
    const delta = manual ? forward : target.p.clone().sub(a.p)
    if (remote && Number.isFinite(remote.heading) && Number.isFinite(remote.pitch))
      return { heading: remote.heading, pitch: clamp(remote.pitch, -1, 1) }
    if (!directed(g, stroke)) return { heading: Math.atan2(delta.x, delta.z), pitch: 0 }
    const corrected = a === me && (trim?.x || trim?.y)
    const point = manual || corrected ? muzzleTarget.clone() : center(target)
    const ray = point.sub(center(a))
    const span = Math.hypot(ray.x, ray.z)
    return { heading: Math.atan2(ray.x, ray.z), pitch: clamp(Math.atan2(ray.y, span), -1, 1) }
  }
  // The table supplies weapon reach, not root motion. Estimate travel only
  // for a charge opener. A chained clip buys a short step, not another dash.
  function chargeBlade(g) {
    return g?.rounds > 0 && /突进|突击|冲刺|冲撞|撞击|突刺|突袭|飞踢|舍身一击/.test(g.name)
  }
  function bladeTravel(a, g, combo, shape) {
    if (a.rooted || shape.orbit || directed(g) || /放射|威压|浮游|旋转|流星锤/.test(g?.name))
      return null
    const rush = !combo && chargeBlade(g)
    const distance = rush ? clamp((g.range || 300) / 100, 1.6, 8) : 0.44 * shape.scale
    const speed = rush ? clamp(boostSpeed(a) * 1.85, 14, 26) : distance / 0.11
    return { rush, distance, speed, remaining: distance }
  }
  // Only predict a hit along the actual direction of travel. In particular,
  // advancing cannot make a high platform or an off-axis target reachable.
  function alongBlade(a, target, shape, heading, travel) {
    if (meleeContact(a, target, shape, heading)) return true
    if (!travel || a.rooted) return false
    const axis = V(Math.sin(heading), 0, Math.cos(heading))
    const gap = target.p.clone().sub(a.p).dot(axis) - 1.35 * (a.size + target.size)
    const span = Math.min(travel, gap)
    const probe = { p: a.p.clone(), size: a.size }
    for (let d = span; d > 0; d -= 0.3) {
      probe.p.copy(a.p).addScaledVector(axis, d)
      if (meleeContact(probe, target, shape, heading)) return true
    }
    return false
  }
  function cpuBladeReach(slot) {
    const volume = nextVolume(bot, slot)
    return alongBlade(bot, me, volume, volume.heading, volume.travel?.remaining)
  }
  function nextVolume(a, slot) {
    const w = a.rack[slot], plan = w.sequence[nextCut(a, slot)]
    const g = a.u.card?.gear[slot]
    const stroke = a.model.trace?.(g, plan)?.strokes[0]
    const aim = meleeAim(a, a === me ? bot : me, g, stroke)
    const base = meleeShape(g, a.size)
    return { ...contactPose(base, stroke, aim.pitch), heading: aim.heading,
      travel: bladeTravel(a, g, nextCut(a, slot), base) }
  }
  function startSwing(a, target, slot, remoteIndex, remote) {
    const g = a.u.card?.gear[slot]
    const shape = meleeShape(g, a.size)
    const w = a.rack[slot]
    shape.combo = (remoteIndex ?? nextCut(a, slot)) % w.sequence.length
    Object.assign(shape, swingTime(w, shape.combo, a.mods.rate))
    shape.travel = bladeTravel(a, g, shape.combo, shape)
    shape.track = a.model.trace?.(g, shape)
    Object.assign(shape, meleeAim(a, target, g, shape.track?.strokes[0], remote))
    shape.volumes = shape.hits.map((_,i) => contactPose(shape, shape.track?.strokes[i], shape.pitch))
    shape.reach = shape.volumes[0].reach
    const delta = target.p.clone().sub(a.p)
    // Only an infinite-ammo opener has a free approach. A follow-up
    // (including wraparound while held) continues the existing chain.
    const previous = a.swing
    const continuing = inChain(a, slot) && previous.pursuitTarget === target &&
      (shape.combo > 0 || previous.connected)
    const facing = a !== me || facingForRush(delta)
    if (remoteIndex == null && !w.cap && !continuing && facing && !a.rooted &&
        target.hp && !target.protected) {
      shape.lunge = 1
      shape.closing = true
      shape.approach = 0
      a.dash = 0
      a.dir.set(Math.sin(shape.heading), 0, Math.cos(shape.heading))
      if (a === me && !a.powered) sample(a.model.asset?.fx.sound('boost_forward_01'), 0.12)
    }
    shape.pursuitTarget = target
    shape.weapon = w
    if (!shape.combo || !w.cap) onUse(a, w)
    shape.applied = new Set()
    shape.start = t
    shape.parts = shape.hits.length
    shape.nextPart = 0
    a.swing = shape
    a.striking = shape.duration
    a.recoil = a.windup = a.queuedShot = null
    a.heldFire = false

    a.strikeSlot = slot
    if (!shape.closing) playSwing(a)
    return shape
  }
  function strike(a) {
    const shape = a.swing
    if (!a.striking || !shape || shape.closing || shape.cut || a.stun || !a.hp) return
    // Paid blades often open on frame zero. Keep that first sweep active
    // during the step until contact or exhaustion, then resume later cues
    // at their original spacing. No extra hit is awarded for travel.
    while (shape.nextPart < shape.parts && shape.hits[shape.nextPart] <= t - shape.start + 1e-7) {
      const volume = shape.volumes[shape.nextPart++]
      for (const target of a === me ? rivals : [me]) {
        if (target.protected || !target.hp) continue
        const hit = center(target)
        if (!meleeContact(a, target, volume, shape.heading, hit)) continue
        if (!blocked(center(a), center(target))) landCut(a, target, shape, hit)
      }
      if (shape.nextPart === 1 && !shape.connected && shape.travel?.remaining > 0 && !a.rooted) {
        shape.nextPart = 0
        shape.start = t - shape.hits[0]
        a.striking = shape.duration - shape.hits[0]
        return
      }
    }
  }
  function landCut(a, target, shape, point) {
    const power = a.strikePower || a.u.melee
    const dealt = damage(a, target, power, 'melee')
    if (!weaponHit(a, target, dealt, shape.weapon, !shape.applied.has(target))) return
    shape.applied.add(target)
    a.dash = 0
    const blade = a.model.asset?.fx.meleeFor(a.strikeSlot)
    if (blade) {
      const hammer = shape.track?.hammer
      const finish = shape.nextPart === shape.parts && (!hammer || shape.combo+1 === a.rack[a.strikeSlot].sequence.length)
      const profile = hammer ? { ...blade, blunt:true, color:0xffab32 } : blade
      localFx.push(impact(scene, profile, point, (finish ? 0.94 : 0.56) * contact, true))
      sample(blade.impact, 0.16)
    }
    shape.connected = true
    if (shape.travel?.rush && shape.nextPart === shape.parts) shape.travel.remaining = 0
    shape.contactTime = t
    shape.contactPhase = swingPhase(shape, a.striking)
    if (a === me) {
      const hud = $('#field').dataset
      hud.meleeSlot = String(a.strikeSlot + 1)
      hud.meleeCombo = String(shape.combo + 1)
      hud.meleePart = String(shape.nextPart)
      hud.meleeDamage = String(dealt)
    }
    shake = shape.nextPart === shape.parts ? 0.09 : 0.035
  }
  function refreshEffects(a) {
    a.lastHP = null
    refresh(a, true)
  }
  function tickEffects(a, dt) {
    let changed = false
    for (const [key, e] of a.statuses) {
      e.left -= dt
      if (e.left <= 1e-7) {
        a.statuses.delete(key)
        changed = true
      }
    }
    if (changed) refreshEffects(a)
  }
  // The firing peer reports successful hits. Both sides look up the weapon
  // locally, including its original form if it transformed during flight.
  function proc(from, target, e, received = false) {
    if (!e || (!received && net && from !== me)) return
    const a = e.self ? from : target
    if (!a.hp || (!e.self && a.protected)) return
    // A continuous burst must leave a window for a counterattack.
    if (e.key === 'stun' && a.controlWait > 0) return
    if (e.key === 'stun') a.controlWait = e.time + 0.25
    if (from === me && e.self) transmit('proc', { weapon: e.weapon, form: from.u.card?.id })
    if (e.key === 'empty') {
      if (a.swing) a.swing.closed = true
      drainRack(a.rack)
      if (a === me && other) {
        const parked = alt ? original : other
        parked.rack ??= createRack(parked.unit.card, parked.model.asset)
        drainRack(parked.rack)
      }
      a.queuedShot = a.queuedMelee = a.windup = null
      a.heldFire = false
    } else if (e.key === 'drain') {
      a.en = a.dash = 0
      a.depleted = true
      a.charge = e.time
      a.lift = a.powered = false
      a.vy = Math.min(0, a.vy)
    } else if (e.key === 'root') {
      a.speed.set(0, 0, 0)
      a.dash = a.vy = 0
      a.powered = a.lift = false
    } else if (e.key === 'jump') {
      a.vy = 16.5
      a.ground = false
    } else if (e.key === 'repair') {
      a.hp = Math.min(a.u.hp, a.hp + Math.round(a.u.hp * 0.22))
    }
    if (e.stun && !(a === me && casting) && !a.statuses.has(e.key)) {
      a.stun = Math.max(a.stun, e.stun)
      interrupt(a)
    }
    const state = { ...e, left: e.time || 1 }
    if (e.key === 'pull') state.source = from
    if (e.key === 'blink')
      state.axis = from === me ? forward.clone() : me.p.clone().sub(from.p).setY(0).normalize()
    if (!e.self && !a.statuses.has(e.key)) {
      const recent = numbers.slice().reverse().find(n => n.unit === a && t-n.time < 0.04)
      if (recent) {
        const tag = document.createElement('small')
        tag.textContent = e.label
        recent.el.append(tag)
      }
    }
    a.statuses.set(e.key, state)
    refreshEffects(a)
    if (e.self) burst(a)
    else hitFx(center(a), e.key === 'break' ? 0xff4f78 : 0x78deff, 9)
  }
  function onUse(a, w) {
    if (w.effect?.self) proc(a, a, w.effect)
  }
  function useUtility(a, move) {
    const w = a.rack[2]
    if (!w.utility || a.cd || a.striking || a.windup || a.stun || !ready(w)) return
    spend(w, a.mods.rate)
    a.cd = 0.45
    const pose = w.sequence[0]
    if (pose.key) a.recoil = { ...pose, first: 0, slot: 2, start: t, rate: a.mods.rate }
    if (w.effect) onUse(a, w)
    else if (w.utility === '突进') dash(a, move)
    if (a === me) say(w.utility + '已启动')
  }
  function interrupt(a) {
    a.queuedMelee = a.queuedShot = a.recoil = a.swing = null
    a.lockTime = a.stun
    a.speed.set(0, 0, 0)
    a.vy = a.striking = a.dash = 0
    a.windup = null
    a.powered = a.lift = a.heldFire = false
    a.action = { x: 0, z: 0, hit: true }
  }
  // A weapon hit carries a single immutable slot identity across a swap,
  // transformation or network hop. Derive both meters from that same slot.
  function weaponHit(from, target, damage, w, trigger, received = false) {
    const before = target.hp
    hurt(target, damage, true, received, w?.origin, trigger, w?.melee)
    if (target.hp >= before) return false
    if (!w || !target.hp) return true
    if (trigger && w.effect && !w.effect.self) proc(from, target, w.effect, received)
    stagger(target, w.stagger, w.melee, w.origin)
    return true
  }
  function stagger(a, points, melee = false, origin) {
    if (!a.hp || a.protected || (a === me && casting)) return
    if (a === bot && !origin && points === downThreshold) transmit('stop', { ultimate: true })
    const knocked = applyStagger(a, points)
    if (origin && points) {
      a.lastImpact = { ...origin, points, total: knocked ? downThreshold : a.stagger }
      if (melee && a !== me) {
        const n = numbers.at(-1)
        if (n?.unit === a && n.time === t) {
          const tag = document.createElement('small')
          tag.textContent = a.lastImpact.total + ' / ' + downThreshold
          n.el.append(tag)
        }
      }
    }
    if (knocked) {
      a.gettingUp = true
      a.knockedAt = t
      a.down = 1.6
      a.protected = 2.2
      a.stun = a.down
      sample(a.model.asset?.fx.sound('knockdown'), 0.16)
    } else if (melee || points >= 300) a.stun = Math.max(a.stun, hitStop(a, points, melee))
    else return
    interrupt(a)
    const attacker = a !== me ? me : bot
    if (a.down && !(rangeMode && attacker === me && rivals.some(r=>r.hp && !r.protected))) {
      attacker.queuedMelee = attacker.queuedShot = null
      attacker.windup = null
      // A knockdown ends damage, but the attacker still has to recover.
      if (attacker.swing) attacker.swing.closed = true
      if (attacker.striking) attacker.swing.nextPart = attacker.swing.parts
      attacker.heldFire = false
    }
  }
  function hurt(a, n, grantAttacker = true, received = false, origin, trigger, melee) {
    if ((!received && a.protected) || a.hp <= 0 || n <= 0) return
    let actual = Math.min(a.hp, n)
    a.action.hit = true
    a.hp -= actual
    damagePop(a, actual, melee)
    if (a === bot) transmit('hit', { n: actual, sp: grantAttacker, origin, trigger })
    record[a !== me ? 'damage' : 'taken'] += actual

    const attacker = a !== me ? me : bot
    gainSP(a, actual, true, a.hp <= 0)
    gainSP(attacker, actual, false, a.hp <= 0, grantAttacker)
    refresh(a)
    if (grantAttacker) refresh(attacker)
    if (a === me) {
      flash = 0.79
      shake = 0.064
      beep(149, 0.104, 57, 0.055)
    }
    hitFx(center(a), a !== me ? 0xffab26 : 0xff5523)
  }
  function burst(a) {
    let obj = fx(scene, ring, 0x19eaff, center(a))
    obj.rotation.x = Math.PI / 2
    obj.scale.setScalar(a.size)
    fxs.push({ obj, life: 0.44, wave: a.size })
  }
  function jump(a) {
    if (a.rooted || a.striking || a.stun || !a.ground || a.en < 7 || a.depleted) return
    a.vy = 16.5
    a.ground = false
    if (!a.mods.freeLift) a.en -= 7
    a.charge = 0.32
    if (a === me && !sample(a.model.asset?.fx.sound('jump_01'), 0.115)) beep(240, 0.18, 652)
  }
  function dash(a, v) {
    if (a.rooted || a.powered || a.dash > 0 || a.en < 8 || a.depleted) return
    a.dir.copy(v).normalize()
    a.dash = 0.15
    a.action.dashStart = true
    if (!a.mods.free) a.en -= 8
    a.charge = 0.32
    if (a === me) {
      record.dashes++
      if (!sample(a.model.asset?.fx.sound('boost_forward_01'), 0.12)) beep(396, 0.2, 68)
    }
  }
  function shotRange(a, slot) {
    return (weaponDistance(a.u.card?.gear[slot]) || a.u.reach) * a.mods.range
  }
  function boostSpeed(a) {
    return a.u.speed * a.mods.speed * a.mods.boost * (a.u.thrust || 2.36)
  }
  function lungeActive(a, dt) {
    const s = a.swing
    if (!a.striking || !s?.closing || s.cut) return false
    const target = s.pursuitTarget
    const visible = target.hp && !target.protected && !blocked(center(a), center(target))
    // Use the actual opening strike volume, including vertical clearance,
    // target size and the weapon path. Never hit during the approach.
    const close = visible && meleeContact(a, target, s.volumes[0], s.heading)
    // Reaching the time limit commits the cut even if the target
    // dodged or a wall stopped travel. The contact cue still tests cover.
    if ((close && s.approach >= 0.15 - 1e-7) || a.rooted || s.approach >= 1 - 1e-7) {
      s.lunge = 0
      playSwing(a)
      return false
    }
    // The heading stays fixed so that sidestepping an opener is possible.
    s.lunge = Math.min(dt, 1 - s.approach)
    s.approach += s.lunge
    return true
  }
  function bodyOverlap(a,b) {
    const lower = a.p.y <= b.p.y ? a : b
    return Math.abs(a.p.y-b.p.y) < (lower.model.body?.height || lower.size*3.4)
  }
  function step(a, v, dt, boost = false, vertical = 0) {
    const cast = a === me ? casting : null
    if (a.rooted) a.dash = 0
    if (a.rooted || a.stun > 0 || cast) {
      v.set(0, 0, 0)
      boost = false
      vertical = 0
    }
    // A tap buys a short impulse. Holding either control uses one reservoir.
    if (a.depleted && a.en >= 12 && !boost && vertical <= 0) a.depleted = false
    if (a.statuses.has('drain')) {
      a.en = a.dash = 0
      a.depleted = true
    }
    const active = a.en > 0 && !a.depleted
    // A swing pays no horizontal boost cost, even with an empty reservoir.
    // Flight still draws from the reservoir and manual cancels still use dash().
    const lunge = lungeActive(a, dt)
    // Lock stick input during the strike. Only the clip can drive the body.
    const planted = !cast && !lunge && (a.striking > 0 || a.stun > 0)
    if (planted) {
      a.speed.set(0, 0, 0)
      a.dash = 0
      v.set(0, 0, 0)
      boost = false
      vertical = 0
    }
    const sprint = lunge || a.dash > 0 || (boost && active)
    if (sprint && !a.powered) a.action.dashStart = true
    a.powered = sprint
    a.lift = vertical > 0 && active
    if (sprint && !lunge) {
      if (a.striking > 0 && a === me) {
        if (!kinds || assisting) a.dir.subVectors(bot.p, me.p).setY(0).normalize()
        else a.dir.copy(forward)
      } else if (v.lengthSq() > 0.01) a.dir.copy(v).normalize()
      else if (a.dash <= 0) a.dir.copy(forward)
    }
    const burn = Math.max(
      sprint && !lunge && a.dash <= 0 && !a.mods.free ? a.u.card?.burn || 24 : 0,
      a.lift && !a.mods.freeLift ? 18 : 0,
    )
    if (burn > 0 && !a.surge) {
      a.en = Math.max(0, a.en - burn * dt)
      a.charge = 0.32
      if (!a.en) {
        a.depleted = true
        if (a === me) say('推进耗尽 · 松开并落地恢复')
      }
    }
    const move = sprint ? a.dir : v
    const speed = sprint ? boostSpeed(a) : a.u.speed * a.mods.speed
    const desired = move.clone().multiplyScalar(speed)
    a.speed.lerp(desired, 1 - Math.exp(-dt * (sprint ? 26 : 15) * (a.u.response || 1) * a.mods.response))
    if (lunge && dt > 0) a.speed.multiplyScalar(a.swing.lunge / dt)
    const pull = a.statuses.get('pull')?.source,
      blink = a.statuses.get('blink')
    const travel = planted && !a.stun && !a.rooted && !pull?.hp && !a.swing?.cut && a.swing?.travel
    const stride = travel && dt > 0 ? Math.min(travel.remaining, travel.speed * dt) : 0
    if (cast) a.speed.copy(cast.direction).multiplyScalar(cast.stride(dt) / Math.max(dt, 0.00001))
    else if (pull?.hp && !a.down) {
      const delta = pull.p.clone().sub(a.p).setY(0)
      const gap = Math.max(0, delta.length() - 1.35 * (a.size + pull.size))
      a.speed.copy(delta).setLength(Math.min(50, gap / Math.max(dt, 0.001)))
    } else if (stride) {
      travel.remaining = Math.max(0, travel.remaining - stride)
      const heading = a.swing.heading
      a.speed.set(Math.sin(heading), 0, Math.cos(heading)).multiplyScalar(stride / dt)
    } else if (a.rooted || planted) a.speed.set(0, 0, 0)
    else if (blink && !a.stun) a.speed.copy(blink.axis).multiplyScalar(42)
    if (a.speed.lengthSq() < 0.001) a.speed.set(0, 0, 0)
    if (a === me || lunge || stride)
      for (const enemy of a === me ? rivals : [me]) {
        if (!enemy.hp || !bodyOverlap(a,enemy)) continue
        const delta = enemy.p.clone().sub(a.p)
        delta.y = 0
        const range = delta.length()
        delta.normalize()
        const toward = a.speed.dot(delta)
        const allowed = Math.max(0, range - 1.35 * (a.size + enemy.size)) / Math.max(dt, 0.001)
        if (toward > allowed) {
          if (stride) a.speed.multiplyScalar(allowed / toward)
          else a.speed.addScaledVector(delta, allowed - toward)
        }
      }
    const floor = motion.move(a, dt)
    if (stride) {
      // Use the regular terrain substeps, never carry a dash into recovery.
      if (a.speed.lengthSq() < 0.001) travel.remaining = 0
      a.speed.set(0, 0, 0)
    }
    if (cast || (planted && !a.down)) a.vy = 0
    else if (vertical < 0 && !a.ground) a.vy = -14
    else if (a.lift) a.vy = T.MathUtils.lerp(a.vy, vertical * (a.model.asset ? 12.5 : 8.8), 1 - Math.exp(-dt * 17))
    else if (sprint && !a.ground && active) a.vy *= Math.exp(-dt * 15)
    else a.vy -= 31 * dt
    const limit = a.vy > 0 ? Math.min(sky, motion.overhead(a)) : sky
    a.p.y += a.vy * dt
    if (a.p.y > limit) {
      a.p.y = limit
      a.vy = 0
    }
    a.ground = a.p.y <= floor + 0.001
    if (a.ground) {
      a.p.y = floor
      a.vy = 0
      if (!a.statuses.has('drain') && a.charge <= 0 && !burn && !lunge)
        a.en = Math.min(a.cap, a.en + (a.u.card?.recovery || 32) * dt * a.mods.charge)
    }
    tickRack(a, dt)
    for (const k of [
      'surge',
      'evade',
      'cd',
      'phaseLock',
      'controlWait',
      'specialWait',
      'down',
      'dash',
      'charge',
      'stun',
      'recover',
      'protected',
      'jumpCD',
    ])
      a[k] = a[k] - dt < 1e-7 ? 0 : a[k] - dt
    if (!a.recover) a.stagger = 0
    if (a.down > 0 && !a.ground && a.down < 1.18) {
      a.down = a.stun = 1.18
      a.protected = 1.78
    }
    a.shade.position.set(a.p.x, floor + 0.043, a.p.z)
    a.action.x = move.x
    a.action.z = move.z
    a.action.boosting = sprint || !!(stride && travel.rush)
    a.action.lift = a.lift
  }
  function animateUnit(a, target, dt) {
    const ranged = a === me && kinds && !a.action.punch && !a.striking && !a.rack[weapon].melee
    const d = ranged ? muzzleTarget.clone().sub(center(a)) : target.p.clone().sub(a.p)
    const horizontal = Math.hypot(d.x, d.z)
    if (a === me && morph?.key && !a.stun) {
      a.model.change(morph.key, morph.age / morph.duration)
      a.action = { x: 0, z: 0 }
      return
    }
    const input = a.action
    if (input.shot && a.recoil) {
      const g = a.u.card?.gear[a.recoil.slot]
      input.kick = family(g) === 'cannon' ? 0.082 : g?.power < 400 ? 0.018 : 0.046
    }
    if (a.striking && a.swing && !a.swing.closing) {
      // Visual impact pause only. Keep simulation, hit cues and cancels running.
      const age = t - a.swing.contactTime
      const phase = swingPhase(a.swing, a.striking)
      const hold = !quietMotion.matches && age < 0.085 ? clamp((0.085 - age) / 0.045, 0, 1) : 0
      input.pose = { key: a.swing.key, phase: hold ? T.MathUtils.lerp(phase, a.swing.contactPhase, hold) : phase,
        blade: true, track: a.swing.track, slot: a.strikeSlot }
    } else if (a.recoil && !input.pose) {
      const r = a.recoil,
        elapsed = (t - r.start) * r.rate + r.first
      if (elapsed < r.duration) input.pose = {
        key: r.key, burstIndex: r.burstIndex, cue: r.first / r.duration, phase: elapsed / r.duration, blade: false,
      }
      else a.recoil = null
    }
    if (input.punch && a.model.asset && !a.swing?.track) localFx.push(slashArc(scene, a, !!(a.reverse = !a.reverse)))
    const heading =
      a.striking > 0
        ? a.swing.heading
        : target.protected || a.down
          ? a.model.root.rotation.y
          : Math.atan2(d.x, d.z)
    const tilt = a.striking && !a.swing?.closing ? a.swing?.pitch || 0 : 0
    a.model.root.rotation.set(-tilt, a === bot && remotePose && !a.striking ? remotePose.angle : heading, 0, 'YXZ')
    a.model.advance(t, dt, {
      ...input,
      down: a.down,
      stun: a.stun,
      lockTime: a.lockTime,
      ground: a.ground,
      vy: a.vy,
      x: input.x * Math.cos(heading) - input.z * Math.sin(heading),
      z: input.z * Math.cos(heading) + input.x * Math.sin(heading),
      pitch: clamp(Math.atan2(d.y, horizontal), -0.68, 0.68),
    })
    if (input.pose?.blade && a.model.asset) {
      const swing = a.swing
      const { fx } = a.model.asset
      const frame = a.model.root.userData.frame
      const previous = swing.fxFrame ?? -1
      // Consume all crossed MOD light markers, even on a slow frame. Some
      // clips repeat the same bone/path several times at a single cue.
      const seen = new Set()
      for (const event of fx.events.get(swing.key)?.lights || []) {
        if (event.frame <= previous || event.frame > frame || !fx.def(event.path).length) continue
        const key = event.bone + '/' + event.path
        if (seen.has(key) || seen.size >= 4) continue
        seen.add(key)
        const marker = fx.profile(swing.key, event.frame, false, event.bone, a.u.card.gear[a.strikeSlot])
        const muzzle = fx.def(event.path)
        const anchor = a.model.effectAnchor(event.bone) || center(a)
        const color = muzzle[0].color || marker.color
        localFx.push(muzzleFlash(scene, { ...marker, muzzle, color, size: a.size * 1.2 }, anchor))
        swing.lastLight = event.path
      }
      swing.fxFrame = frame
    }
    a.action = { x: 0, z: 0 }
  }
  function barrelBase(a, tip, facing) {
    // Some launch sockets are animated below the soles. Correct only
    // relative to the pilot's feet, never to the top of intervening cover.
    tip.y = Math.max(tip.y, a.p.y + a.size * 0.14)
    const depth = Math.max(0, tip.clone().sub(center(a)).dot(facing))
    return tip.clone().addScaledVector(facing, -depth)
  }
  function covered(a, slot, aim) {
    const gun = a.rack[slot]
    const tips = !gun.melee && !gun.pod && !gun.utility && a.model.sightOrigins?.(slot)
    if (!tips?.length) return blocked(center(a), aim)
    const facing = V(Math.sin(a.model.root.rotation.y), 0, Math.cos(a.model.root.rotation.y))
    return tips.every(tip => blocked(barrelBase(a, tip, facing), tip) || blocked(tip, aim))
  }
  // A free reticle is a camera ray, not a point on the last lock's depth
  // plane. Select depth only. Never rotate the camera or lead a moving unit.
  function manualDepth(axis, reach) {
    const eye = camera.position
    const end = eye.clone().addScaledVector(axis, reach)
    const spec = me.rack[weapon]
    const shape = spec.melee ? {width:0, height:0} : previewShape()
    const scale = spec.melee ? 1 : manualBodyScale
    let closest = Infinity, target = null, missDepth = reach, missAngle = 0.13
    for (const unit of rivals) {
      if (!unit.hp || unit.protected || unit.down || !canTrack(me, unit)) continue
      // For a narrow miss into empty sky, preserve parallax at the depth
      // of the pass. Otherwise the rising shot can hit below the crosshair.
      const delta = center(unit).sub(eye)
      const along = delta.dot(axis)
      if (along > 0 && along < reach) {
        const tangent = delta.addScaledVector(axis, -along).length() / along
        if (tangent < missAngle) {
          missDepth = along
          missAngle = tangent
        }
      }
      const enter = sweep(eye, end, unit, shape, scale)
      if (enter < closest) {
        closest = enter
        target = unit
      }
    }
    if (target) {
      // Converge inside the intersected capsule, even on a high or grazing
      // shot. The reverse intersection gives its far surface on this ray.
      const exit = 1 - sweep(end, eye, target, shape, scale)
      const depth = (closest + exit) * reach / 2
      muzzleTarget.copy(eye).addScaledVector(axis, depth)
    } else {
      // Empty space is independent of enemies. For ground shots, converge
      // on the actual surface under the crosshair instead of a distant plane.
      let depth = missDepth
      if (!spec.melee && blocked(eye, end)) {
        depth = reach
        let low = 0
        for (let i = 0; i < 10; i++) {
          const mid = (low + depth) / 2
          if (blocked(eye.clone().addScaledVector(axis, low), eye.clone().addScaledVector(axis, mid))) depth = mid
          else low = mid
        }
      }
      muzzleTarget.copy(eye).addScaledVector(axis, depth)
    }
    return target
  }
  function previewShape() {
    const gun = me.u.card?.gear[weapon]
    const kind = family(gun)
    if (kind === 'solid') {
      const rapid = gun.type === 2 && !me.rack[weapon].radius && !gun.body && gun.power < 450
      return footprint(gun, rapid ? 'rapid' : 'shell')
    }
    return footprint(gun, kind === 'cannon' ? 'heavy' : kind)
  }
  function shotDirection(source, aim, facing) {
    const dir = aim.clone().sub(source)
    if (dir.dot(facing) <= 0) dir.copy(facing)
    return dir.normalize()
  }
  // Use the same first-contact ordering, immunity and tolerance in the HUD
  // and at impact. The gun may be blocked even if the camera sees the target.
  function unitContact(start, end, units, shape, scale) {
    let unit = null, fraction = Infinity
    for (const candidate of units) {
      if (!candidate.hp || candidate.protected || candidate.down) continue
      const f = sweep(start, end, candidate, shape, scale)
      if (f < fraction) {
        unit = candidate
        fraction = f
      }
    }
    return {unit, fraction}
  }
  function clearShot(tip, facing, spec, shape, range, target) {
    if (blocked(barrelBase(me, tip, facing), tip)) return false
    const dir = shotDirection(tip, muzzleTarget, facing)
    const span = Math.min(range, tip.distanceTo(muzzleTarget))
    const travel = Math.min(range, span + target.size * 2)
    const steps = spec.path.arc ? Math.max(1, Math.ceil(travel)) : 1
    let start = tip
    for (let i = 1; i <= steps; i++) {
      const t = travel * i / steps
      const end = tip.clone().addScaledVector(dir, t)
      if (spec.path.arc) end.y += arcLift(t, span, spec.path.speed)
      const hit = unitContact(start, end, rivals, shape, assisting ? 1 : manualBodyScale)
      if (hit.unit) end.lerpVectors(start, end, hit.fraction)
      if (blocked(start, end)) return false
      if (hit.unit) return hit.unit === target
      start = end
    }
    return false
  }
  function arcLift(t, span, speed) {
    return (4.9 * t * (span - t)) / (speed * speed)
  }
  function inFiringLine(target) {
    const spec = me.rack[weapon]
    if (!spec || spec.utility || !me.hp || !target?.hp || target.protected || target.down || casting || movie || morph) return false
    const from = center(me), to = center(target)
    if (spec.melee) {
      if (blocked(from, to)) return false
      const swing = me.striking && me.strikeSlot === weapon ? me.swing : null
      const shape = swing?.volumes[swing.nextPart] || nextVolume(me, weapon)
      const delta = target.p.clone().sub(me.p).setY(0)
      const heading = swing?.heading ?? shape.heading
      const opener = !spec.cap && (swing ? swing.closing : !nextCut(me, weapon) && facingForRush(delta))
      const travel = (swing ? swing.travel : shape.travel)?.remaining || 0
      const approach = opener ? boostSpeed(me) * (1 - (swing?.approach || 0)) : 0
      return alongBlade(me, target, shape, heading, approach + travel)
    }
    const range = shotRange(me, weapon)
    // Pods may still deploy through cover. Dispatch is not a direct hit.
    if (spec.pod) return canDeploy(me, spec, target) && !blocked(from, to)
    // The facing at the next firing cue can differ from the rendered
    // pose by a full turn immediately after a drag or a lock release.
    const facing = muzzleTarget.clone().sub(from).setY(0).normalize()
    const heading = Math.atan2(facing.x, facing.z)
    const tips = me.model.sightOrigins?.(weapon, heading)
    if (!tips?.length) return false
    const shape = previewShape()
    return tips.some(tip => clearShot(tip, facing, spec, shape, range, target))
  }
  // Each barrel has its own flight path but shares the volley damage budget.
  function launch(
    a,
    target,
    damage,
    big = false,
    slot = big ? 2 : 1,
    remoteAim = null,
    remoteGuided = false,
    remoteSerial = 0,
    remoteManual = false,
  ) {
    const spec = a.rack[slot]
    const index = a.recoil?.burstIndex || 0
    const { profile: baseProfile, points } = a.model.discharge(big, slot, spec.sequence[0].key, index)
    if (!index) onUse(a, spec)
    const profile = { ...baseProfile, size: a.size, radius: spec.radius }
    if (spec.radius) profile.kind = 'shell'
    const gun = a.u.card?.gear[slot]
    profile.family = family(gun, profile.kind)
    if (profile.family === 'solid' && profile.kind !== 'rapid') profile.kind = 'shell'
    if (profile.family === 'cannon') {
      profile.big = true
      profile.kind = 'heavy'
    }
    if (profile.family === 'beam') {
      profile.big = false
      profile.kind = 'beam'
    }
    if (profile.family === 'scatter' || profile.family === 'pods') {
      profile.kind = gun?.type === 2 && !/光束/.test(gun.name) ? 'rapid' : 'beam'
      profile.rapid = profile.kind === 'rapid'
      profile.big = false
      profile.body = null
    }
    profile.shape = footprint(gun, profile.kind)
    profile.edge = gun?.extentB > 0 && gun.extentA > 0 ? gun.extentB / gun.extentA : 0.7
    const enemy = a === bot
    const aim = remoteAim || (enemy ? center(target) : muzzleTarget.clone())
    if (enemy && !net && target.mods.jam && !a.mods.radar && aim.distanceTo(a.p) > 8) {
      aim.addScaledVector(target.speed, -0.6)
    }
    const from = center(a)
    if (enemy && !net && !target.mods.jam) {
      // NPCs react to the previous position. Neither side predicts future movement.
      aim.addScaledVector(target.speed, -0.045)
    }
    // A projecting gun can clear the side of cover while the torso is
    // hidden. Test the barrel along its own axis, not a diagonal from the
    // pilot's chest. A barrel poking through a thin wall strikes that wall.
    const facing = V(Math.sin(a.model.root.rotation.y), 0, Math.cos(a.model.root.rotation.y))
    const sockets = points.map((tip) => {
      const breech = barrelBase(a, tip, facing)
      const surface = obstruction(breech, tip)
      if (surface) {
        let lo = 0, hi = 1
        for (let i = 0; i < 10; i++) {
          const mid = (lo + hi) / 2
          if (blocked(breech, breech.clone().lerp(tip, mid))) hi = mid
          else lo = mid
        }
        return { point: breech.lerp(tip, lo), surface }
      }
      return { point: tip }
    })
    const offsets = spec.pod ? [[0, 0]] : clusterOffsets(profile.family)
    const pod = profile.family === 'pods',
      scatter = profile.family === 'scatter'
    const volley = { counted: false, contacts: 0, affected: new Set() }
    const axis = aim.clone().sub(from).normalize()
    const right = axis
      .clone()
      .cross(V(0, 1, 0))
      .normalize()
    const up = right.clone().cross(axis).normalize()
    const length =
      profile.kind === 'shell'
        ? 6.6
        : profile.rapid
          ? 3.8
          : profile.family === 'cannon'
            ? 24
            : enemy
              ? 6.8
              : 13.5
    const speed = spec.path.speed || 45
    const serial = pod ? (enemy && net ? remoteSerial : ++podIndex) : undefined
    const guided =
      !!spec.pod || (spec.path.guided && canTrack(a, target) && (enemy ? !net || remoteGuided : assisting))
    // Snapshot input mode at the muzzle. Releasing lock mid-flight must
    // not enlarge a shot which was aimed by the tracker.
    const manual = !guided && (enemy ? net && remoteManual : kinds && !assisting)
    if (!enemy) {
      telemetry.lastTrim = telemetry.trim
      transmit('shot', { slot, index, aim: aim.toArray(), guided, serial, manual: !!manual })
      $('#field').dataset.velocity = String(speed)
      $('#field').dataset.path = spec.path.arc ? 'arc' : guided ? 'guided' : 'straight'
    }
    if (!sample(profile.sound, enemy ? 0.074 : big ? 0.21 : 0.155)) beep(enemy ? 414 : 722, 0.07, 135, 0.026)
    if (pod) {
      const bay = sockets[(serial - 1) % sockets.length] || sockets[0]
      const origin = bay.surface || blocked(from, bay.point) ? from : bay.point
      deployPod(a, target, spec, slot, profile, volley, damage, origin, serial)
    } else {
      // Resolve each barrel separately. A blocked left gun must not
      // cancel the right gun, and two clear guns still cost one volley.
      if (!scatter && sockets.length > 1) volley.barrels = new Map()
      const count = scatter ? offsets.length : sockets.length
      for (let j = 0; j < count; j++) {
        const [x, y] = offsets[j] || [0, 0]
        const { point: source, surface } = sockets[j % sockets.length]
        const dir = shotDirection(source, aim, facing)
        if (scatter)
          dir
            .addScaledVector(right, x * 0.086)
            .addScaledVector(up, y * 0.086)
            .normalize()
        if (j < sockets.length) localFx.push(muzzleFlash(scene, profile, source))
        const projectile = {
          source,
          surface,
          current: source.clone(),
          dir,
          points: [source],
          aim,
          profile,
          trails: [bolt(scene, profile, enemy)],
          target,
          damage: damage / offsets.length,
          attacker: a,
          weapon: spec,
          seeker: spec.path.seeker,
          slot,
          speed,
          length,
          big,
          enemy,
          guided,
          bodyScale: manual ? manualBodyScale : 1,
          curved: guided,
          arc: spec.path.arc,
          travel: 0,
          limit: shotRange(a, slot),
          fade: 0,
          first: true,
          volley,
        }
        projectiles.push(projectile)
      }
    }
    const field = $('#field')
    if (!enemy) {
      delete field.dataset.impact
      delete field.dataset.blastContact
      field.dataset.family = profile.family
      field.dataset.pellets = String(offsets.length)
      field.dataset.contacts = '0'
      field.dataset.kind = profile.kind
      field.dataset.diameter = profile.shape.width.toFixed(3)
      field.dataset.body = profile.body?.tex || ''
      field.dataset.fx = profile.path
      field.dataset.emitters = String(points.length)
      field.dataset.muzzles = points.map(p => p.toArray().map(n => n.toFixed(3)).join(',')).join('|')
      field.dataset.obstructed = String(sockets.filter(s => s.surface).length)
      field.dataset.tracer = profile.trace?.tex || ''
      field.dataset.sfx = profile.sound ? 'zsd' : 'tone'
    }
  }
  function resolve(s, pos, contact) {
    s.current.copy(pos)
    s.travel = pos.distanceTo(s.source)
    s.fade = 0.14
    if (!contact) return
    const radius = s.profile.radius
    const direct = contact === 'unit' ? s.target : null
    let total = 0,
      scale = 0
    if (respawn <= 0 && !(net && s.enemy))
      for (const unit of combatants) {
        if (unit === s.attacker) continue
        const factor = damageScale(pos, radius, unit, unit === direct, blocked, s.profile.edge)
        if (!factor) continue
        let dealt = damage(s.attacker, unit, s.damage * factor, s.profile.kind)
        if (s.volley.barrels) {
          const previous = s.volley.barrels.get(unit) || 0
          if (dealt <= previous) continue
          s.volley.barrels.set(unit, dealt)
          dealt -= previous
        }
        if (!s.enemy && !s.volley.counted) record.hits++
        s.volley.counted = true
        s.volley.contacts++
        if (!s.enemy) $('#field').dataset.contacts = String(s.volley.contacts)
        const before = unit.hp
        weaponHit(s.attacker, unit, dealt, s.volley.affected.has(unit) ? null : s.weapon, true)
        const actual = before - unit.hp
        total += actual
        scale = Math.max(scale, factor)
        if (actual > 0) s.volley.affected.add(unit)
        if (actual && s.big) shake = Math.max(shake, 0.17 * factor)
      }
    const intensity = radius
      ? clamp(radius * 0.28, 0.45, 1.5)
      : direct
        ? s.target.size
        : s.attacker.size * 0.83
    if (
      s.profile.family !== 'scatter' ||
      !s.volley.spark ||
      (contact === 'unit' && s.volley.contacts === 1)
    ) {
      localFx.push(impact(scene, s.profile, pos, intensity))
      s.volley.spark = true
    }
    if (!s.enemy) {
      const log = $('#field').dataset
      if (!s.volley.contacts || contact === 'unit') log.impact = contact
      if (radius) {
        s.volley.damage = (s.volley.damage || 0) + total
        log.blastDamage = String(s.volley.damage)
        log.blastRadius = String(radius)
        if (s.volley.scale == null || scale > s.volley.scale) {
          s.volley.scale = scale
          log.blastPoint = pos.toArray().map((v) => v.toFixed(2)).join(',')
          log.blastContact = contact
          log.blastScale = scale.toFixed(3)
        }
      }
    }
    if (!s.volley.sound) sample(s.profile.impact, s.enemy ? 0.065 : s.big ? 0.14 : 0.068)
    s.volley.sound = true
  }
  function flight(dt) {
    updateDrones(dt)
    localFx.update(dt)
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const s = projectiles[i]
      if (s.fade > 0) {
        s.fade -= dt
        if (s.fade <= 0) {
          for (const trail of s.trails) trail.dispose()
          projectiles.splice(i, 1)
          continue
        }
      } else if (s.surface) {
        resolve(s, s.source, s.surface)
      } else {
        // Sweep the complete step, including frames that cross a whole target.
        const to = Math.min(s.limit, s.travel + (s.first ? Math.min(dt, 0.012) : dt) * s.speed)
        s.first = false
        steer(s, Math.max(0, to - s.travel) / s.speed, center)
        const next = s.current.clone().addScaledVector(s.dir, to - s.travel)
        if (s.arc) {
          const span = Math.min(s.limit, s.aim.distanceTo(s.source))
          next.y += arcLift(to, span, s.speed) - arcLift(s.travel, span, s.speed)
        }
        const {unit:firstHit, fraction:hitFraction} = unitContact(
          s.current, next, respawn > 0 ? [] : s.enemy ? [me] : rivals, s.profile.shape, s.bodyScale,
        )
        let fraction = hitFraction
        // A manual shot can intercept an enemy remote weapon before it hits
        // the pilot. The same terrain sweep still gets the final say.
        let intercepted = -1
        if (drones.length && !s.pod && !s.profile.radius && !(net && s.enemy)) {
          for (const [index, drone] of drones.entries()) {
            if (drone.a === s.attacker || drone.phase === 'return') continue
            const f = sweep(
              s.current,
              next,
              { size: 0.195, p: drone.p.clone().add(V(0, -0.32, 0)) },
              s.profile.shape,
            )
            if (f < fraction) {
              fraction = f
              intercepted = index
            }
          }
        }
        const hit = Number.isFinite(fraction)
        if (hit) next.lerpVectors(s.current, next, fraction)
        let surface = obstruction(s.current, next)
        if (surface) {
          let lo = 0,
            hi = 1
          for (let j = 0; j < 9; j++) {
            const mid = (lo + hi) * 0.5
            const hitSurface = obstruction(s.current, s.current.clone().lerp(next, mid))
            if (hitSurface) {
              hi = mid
              surface = hitSurface
            } else lo = mid
          }
          const outside = s.current.clone().lerp(next, lo).addScaledVector(s.dir, -0.006)
          if (surface === 'ground') outside.y = Math.max(outside.y, groundAt(outside.x, outside.z, outside.y) + 0.012)
          resolve(s, outside, surface)
        } else if (intercepted >= 0) {
          if (!s.enemy) transmit('intercept', { serial: drones[intercepted].serial })
          removeDrone(intercepted, true)
          resolve(s, next, null)
        } else if (hit) {
          s.target = firstHit
          resolve(s, next, 'unit')
        } else if (to === s.limit) resolve(s, next, s.profile.radius ? 'range' : null)
        else {
          s.travel = to
          s.current.copy(next)
        }
      }
      const alpha = s.fade ? s.fade / 0.14 : 1
      const tail = Math.max(0, s.travel - s.length * alpha)
      const dist = Math.max(0.01, s.source.distanceTo(s.aim))
      for (let j = 0; j < s.trails.length; j++) {
        const from = s.points[j],
          diff = from.clone().sub(s.source)
        const base = s.source
          .clone()
          .addScaledVector(s.dir, tail)
          .addScaledVector(diff, Math.max(0, 1 - tail / dist))
        if (s.arc || s.curved)
          base.copy(s.current).addScaledVector(s.dir, -Math.min(s.travel, s.length * alpha))
        const tip = s.current.clone().addScaledVector(diff, Math.max(0, 1 - s.travel / dist))
        s.trails[j].draw(base, tip, camera.position, alpha)
      }
    }
    $('#field').dataset.projectiles = String(projectiles.length)
  }
  // Both pilots use the same animation clock. A slow frame may cross
  // multiple muzzle cues. Sample each pose before looking up its sockets.
  function discharge(a, target, slot, sustained) {
    while (true) {
      if (a === me) record.shots++
      spendShot(a, slot, sustained)
      const damage = a.u.card ? shotPower(a, slot) : a.i === 2 ? 175 : 97
      launch(a, target, damage, slot === 2, slot)
      if (!nextShotDue(a, t) || !aimShot(a, slot, t)) break
      animateUnit(a, target, 0)
    }
  }
  function attack(dt) {
    checkHold()
    if (lookDirty) {
      lookDirty = false
      follow(0)
    }
    advanceSwing(me)
    advanceSwing(bot)
    updateForm(dt)
    let x = sx + Number(keys.has('KeyD')) - Number(keys.has('KeyA')),
      z = sy + Number(keys.has('KeyW')) - Number(keys.has('KeyS'))
    let right = V(-forward.z, 0, forward.x)
    let v = forward.clone().multiplyScalar(z).addScaledVector(right, x).clampLength(0, 1)
    if (me.reversed) v.negate()
    let dir = bot.p.clone().sub(me.p)
    dir.y = 0
    let len = dir.length()
    dir.normalize()
    if (len < 2.9 * contact && bodyOverlap(me,bot) && v.dot(dir) > 0) v.addScaledVector(dir, -v.dot(dir))
    const pressed = [...held.values()]
    const boost = outer || keys.has('ShiftLeft') || keys.has('ShiftRight') || pressed.includes('boost')
    const vertical = keys.has('KeyC')
      ? -1
      : keys.has('Space') || pressed.includes('jump')
        ? 1
        : [...tilt.values()][0]?.axis || 0
    let locked = me.stun > 0 || !!morph || !!casting
    if (actions.has('ult') && me.model.asset && !casting && !movie) {
      actions.delete('ult')
      if (!ultimateUnlocked) say('机体 Lv.2 解锁必杀技')
      else if (me.sp < 100) say('必杀能量不足')
      else if (!me.hp || !bot.hp) say('暂时无法施放')
      else {
        startCast()
        locked = true
      }
    }
    if (locked) actions.clear()
    if (!locked && (actions.has('jump') || (vertical > 0 && me.ground))) jump(me)
    if (!locked && (actions.has('boost') || actions.has('evade'))) {
      const move = v.length() > 0.1 ? v : actions.has('evade') ? forward.clone().negate() : forward
      if (me.striking && me.swing?.nextPart && me.en >= 8 && !me.depleted) {
        me.swing.exit = move.clone()
        requestCancel(me)
      } else if (!me.striking) dash(me, move)
    }
    const utility = me.rack[2].utility
    const fireInput =
      !locked && (manualFire || keys.has('KeyJ') || actions.has('fire') || pressed.includes('fire'))
    if (utility && !locked && (actions.has('aux') || (fireInput && weapon === 2))) {
      actions.delete('aux')
      useUtility(me, v.lengthSq() ? v : forward)
    }
    // Free fire does not require a living lock. The projectile sweep still
    // ignores protected units, and deployment weapons still need a lock.
    const freeShot = kinds && !assistOn() && !me.rack[weapon].melee && !me.rack[weapon].pod
    const denyTarget = !freeShot && (bot.protected || !bot.hp)
    if (denyTarget) for (const key of ['strike', 'fire', 'aux', 'ult']) actions.delete(key)
    const trigger = !denyTarget && fireInput
    const bladeSlot = me.rack[weapon].melee
    if (trigger && !me.striking && !me.windup && me.rack[weapon].cap && !me.rack[weapon].ammo &&
        !(bladeSlot && nextCut(me, weapon)) && !me.mods.jammed) dryUntil = t + 0.42
    const quickBlade = actions.has('aux') && me.rack[2].melee
    if (quickBlade) actions.delete('aux')
    if (!me.rack[0].melee) actions.delete('strike')
    if (!kinds?.[2]) actions.delete('aux')
    const requested = quickBlade ? 2 : actions.has('strike') ? 0 : weapon
    if (quickBlade && me.striking && me.strikeSlot !== 2) requestCancel(me)
    if (actions.has('strike') && me.striking && me.strikeSlot !== 0) requestCancel(me)
    if (locked || denyTarget) me.queuedMelee = me.queuedShot = null
    else if (
      (quickBlade || actions.has('strike') || (actions.has('fire') && bladeSlot)) &&
      me.rack[requested].melee &&
      !(me.striking && me.strikeSlot === requested && me.rack[requested].continuousSpin)
    ) {
      const remaining = me.striking && requested === me.strikeSlot
        ? me.striking + (me.swing.closing ? 1 - me.swing.approach : 0) : 0
      const queued = me.queuedMelee?.slot === requested ? me.queuedMelee.count : 0
      const available = nextCut(me, requested)
      const limit = me.rack[requested].cap && available ? me.rack[requested].sequence.length - available : 1
      me.queuedMelee = { slot: requested, count: Math.min(queued + 1, limit), expires: t + remaining + 0.36 }
    }
    if (me.queuedMelee?.expires < t && !me.striking) me.queuedMelee = null
    const slot = me.queuedMelee?.slot ?? weapon
    if (
      (me.queuedMelee || (trigger && bladeSlot)) &&
      !locked &&
      !bot.protected &&
      me.cd <= 0 &&
      me.striking <= 0 &&
      me.rack[slot].melee &&
      !me.rack[slot].utility &&
      (ready(me.rack[slot]) || nextCut(me, slot)) &&
      !me.windup
    ) {
      const swing = startSwing(me, bot, slot)
      if (me.queuedMelee && --me.queuedMelee.count > 0) me.queuedMelee.expires = t + swing.duration + 0.36
      else me.queuedMelee = null
      if (!swing.combo || !me.rack[slot].cap) spend(me.rack[slot], me.mods.rate, swing.lock)
      me.strikePower = [me.u.melee, me.u.damage, me.u.aux][slot]
      me.windup = null
    }
    if (rangeMode) {
      step(me, v, dt, !casting && boost, casting ? 0 : vertical)
      for (const [i, a] of rivals.entries()) {
        if (!a.hp) continue
        const x = a.homeX + Math.sin(t * 1.4 + i * Math.PI) * 1.25
        step(a, V(clamp((x - a.p.x) * 0.65, -0.3, 0.3), 0, 0), dt)
        animateUnit(a, me, dt)
      }
    } else if (!net) {
      let wasBlocked = blocked(center(me), center(bot)),
        side = Math.sin(t * 1.34) > 0.1 ? -1 : 1
      let ai = dir
        .clone()
        .multiplyScalar(
          len > (bot.rack[1].melee ? 3.5 * contact : 15) || wasBlocked ? -0.56 : len < 8 ? 0.48 : 0,
        )
        .addScaledVector(right, 0.39 * side)
      if (!bot.stun && (wasBlocked || (bot.hp < bot.u.hp * 0.48 && len < 12)) && bot.jumpCD <= 0) {
        jump(bot)
        bot.jumpCD = 3.6
      }
      if (
        bot.model.asset &&
        !bot.stun &&
        !bot.striking &&
        !me.protected &&
        !wasBlocked &&
        len > 9 &&
        bot.ground &&
        t > 2.5 &&
        bot.evade <= 0
      ) {
        dash(bot, right.clone().multiplyScalar(side))
        bot.evade = 3.4
      }
      if (
        bot.rack[2].utility &&
        t > 2.2 &&
        !bot.protected &&
        bot.hp > 0 &&
        (bot.rack[2].utility !== '修理' || bot.hp < bot.u.hp * 0.72)
      )
        useUtility(bot, dir.clone().negate())
      if (bot.reversed) ai.negate()
      if (bot.dash > 0) ai.copy(bot.dir)
      if (bot.stun > 0 || bot.striking > 0) ai.set(0, 0, 0)
      step(me, v, dt, !casting && boost, casting ? 0 : vertical)
      // Cross the long opening stretch on the normal boost budget.
      const approach = pair && len > Math.max(38, bot.u.reach) && !bot.striking && !bot.stun
      step(bot, ai, dt, !!approach)
    } else {
      step(me, v, dt, !casting && boost, casting ? 0 : vertical)
      moveRival(dt)
    }
    if (me.hp <= 0) return
    let p = center(me),
      q = center(bot),
      dist = p.distanceTo(q),
      wall = blocked(p, q)
    const specialSlot =
      !net &&
      !rangeMode &&
      !bot.specialWait &&
      bot.model.asset &&
      [2, 0, 1].find((i) => {
        const w = bot.rack[i],
          g = bot.u.card?.gear[i]
        if (!g || w.utility || (bot.mods.jammed && !w.melee) ||
            !(w.effect || w.path.guided || w.pod || (w.melee && chargeBlade(g))) ||
            !canDeploy(bot, w, me) || !ready(w))
          return false
        if (w.effect?.self && bot.statuses.has(w.effect.key)) return false
        if (w.melee)
          return !wall && cpuBladeReach(i)
        return i !== 1 && dist <= shotRange(bot, i)
      })
    const useSpecial = Number.isInteger(specialSlot)
    const cpuBlade = nextCut(bot, bot.strikeSlot)
      ? bot.strikeSlot
      : useSpecial && bot.rack[specialSlot].melee ? specialSlot : 0
    const cpuShot = bot.windup?.slot ?? (useSpecial && !bot.rack[specialSlot].melee ? specialSlot : 1)
    const botGun = bot.rack[cpuShot]
    const botBlade = botGun.melee
    const cpuPower = (i) => [bot.u.first, bot.u.damage, Math.round(bot.u.aux * bot.mods.aux)][i]
    if (
      !net &&
      !rangeMode &&
      bot.model.asset &&
      bot.rack[cpuBlade].melee &&
      (!me.stealth || canTrack(bot, me)) &&
      !bot.stun &&
      !me.protected &&
      (ready(bot.rack[cpuBlade]) || nextCut(bot, cpuBlade)) &&
      !wall &&
      bot.cd <= 0 &&
      !bot.striking &&
      !bot.windup &&
      (bot.rack[cpuBlade].cap
        ? cpuBladeReach(cpuBlade)
        : dist < 4.8 * contact)
    ) {
      const swing = startSwing(bot, me, cpuBlade)
      bot.strikePower = cpuPower(cpuBlade)
      if (!swing.combo || !bot.rack[cpuBlade].cap) spend(bot.rack[cpuBlade], bot.mods.rate, swing.lock)
      if (cpuBlade !== 0) bot.specialWait = 3.6
    }
    strike(me)
    if (!net && !rangeMode) strike(bot)
    if (me.stun) actions.clear()
    if (actions.has('ult') && !bot.protected && bot.hp > 0) {
      if (!ultimateUnlocked) say('机体 Lv.2 解锁必杀技')
      else if (me.sp < 100) say(finisher?.duration ? '必杀能量不足' : '爆发能量不足')
      else if (wall) say('掩体遮挡')
      else {
        me.action.special = true
        beam(p, q, 0x59ffff, 0.61)
        burst(me)
        burst(bot)
        const hit = damage(me, bot, me.u.skill, 'special')
        spendSP(100)
        hurt(bot, hit, false)
        shake = 0.17
        beep(820, 0.5, 57, 0.14)
      }
    }
    const quickShot = actions.has('aux') && kinds?.[2] && !utility && !me.rack[2].melee
    const selectedGun = !bladeSlot && !me.rack[weapon].utility
    const holding = trigger && selectedGun
    if (me.stun || locked || denyTarget) {
      me.windup = me.queuedShot = null
      me.heldFire = false
    } else if (!me.mods.jammed && (quickShot || (actions.has('fire') && selectedGun))) {
      me.queuedShot = {
        slot: quickShot ? 2 : weapon,
        expires:
          t + Math.max(0.2, me.striking && me.swing.cut ? me.swing.cancel - (t - me.swing.start) + 0.05 : 0),
      }
      if (quickShot && me.striking) requestCancel(me)
    }
    if (me.queuedShot?.expires < t) me.queuedShot = null
    const gunSlot = me.windup?.slot ?? me.queuedShot?.slot ?? weapon
    const gun = me.rack[gunSlot]
    const firing =
      (holding || me.queuedShot || me.windup) &&
      !me.stun &&
      !locked &&
      !denyTarget &&
      !me.striking &&
      !me.action.punch &&
      !gun.melee &&
      !gun.utility &&
      canDeploy(me, gun, bot) &&
      canAim(gun, me.mods.rate, me.windup, me.mods.jammed) &&
      !me.cd
    if (gun.pod && !canDeploy(me, gun, bot)) {
      if (actions.has('fire') || quickShot) say(!assisting ? '先锁定目标' : '超出射程或浮游已放出', 0.75)
      me.windup = me.queuedShot = null
    }
    const sustained = me.heldFire && holding && me.lastSlot === gunSlot
    let fireNow = false
    if (firing) {
      me.queuedShot = null
      fireNow = me.model.asset ? aimShot(me, gunSlot, t) : true
    }
    me.heldFire = holding && !me.stun && !me.striking
    me.action.trigger = !!(firing || me.windup)
    me.action.shot = fireNow
    if (!casting) animateUnit(me, bot, dt)
    if (fireNow) {
      if (me.model.asset) discharge(me, bot, gunSlot, sustained)
      else {
        record.shots++
        spend(gun, me.mods.rate, gun.delay, sustained)
        let from = me.model.origin()
        let end = q.clone(),
          ok = !wall && dist <= me.u.reach
        if (wall) {
          let lo = 0,
            hi = 1
          for (let j = 0; j < 8; j++) {
            let mid = (lo + hi) / 2
            if (blocked(p, p.clone().lerp(q, mid))) hi = mid
            else lo = mid
          }
          end = p.clone().lerp(q, lo)
        } else if (!ok) end = p.clone().lerp(q, me.u.reach / dist)
        beam(from, end, me.u.light, selected === 2 ? 0.17 : 0.069)
        beep(722, 0.1, 138, 0.042)
        if (ok) {
          record.hits++
          hurt(bot, me.u.damage)
        } else hitFx(end, 0xeafcff, 3)
      }
    }
    if (rangeMode) {
      actions.clear()
      return
    }
    const gunBlocked = !net && !rangeMode && !botGun.pod && covered(bot, cpuShot, p)
    const botCanFire =
      !net &&
      (!me.stealth || canTrack(bot, me)) &&
      canAim(botGun, bot.mods.rate, bot.windup, bot.mods.jammed) &&
      canDeploy(bot, botGun, me) &&
      !me.protected &&
      !botBlade &&
      !bot.striking &&
      !botGun.utility &&
      bot.cd <= 0 &&
      !gunBlocked &&
      bot.stun <= 0 &&
      bot.hp > 0 &&
      dist <=
        shotRange(bot, cpuShot)
    const botFires = botCanFire && (!bot.model.asset || aimShot(bot, cpuShot, t))
    if (!net) {
      bot.action.shot = botFires
      bot.heldFire = !me.protected && !botBlade && !bot.stun && !gunBlocked && !bot.striking
      if (!botCanFire) bot.windup = null
    }
    animateUnit(bot, me, dt)
    sendPose()
    if (botFires) {
      if (cpuShot !== 1) bot.specialWait = 3.6
      if (bot.model.asset) discharge(bot, me, cpuShot, true)
      else {
        spend(botGun, bot.mods.rate, botGun.delay, true)
        bot.cd = (bot.i === 2 ? 1.06 : 0.62) / bot.mods.rate
        const source = bot.model.origin()
        let obj = fx(scene, ball, 0xff4219, source)
        obj.scale.setScalar(0.32)
        shots.push({
          obj,
          v: p.clone().sub(source).normalize().multiplyScalar(23),
          life: 2.5,
          damage: bot.i === 2 ? 175 : 97,
        })
      }
    }
    actions.clear()
  }
  function effects(dt) {
    flight(dt)
    for (let e of fxs) {
      e.life -= dt
      if (e.v) {
        e.obj.position.addScaledVector(e.v, dt)
        e.v.y -= 15 * dt
      }
      if (e.beam) e.obj.scale.x = e.obj.scale.z *= Math.exp(-dt * 14)
      if (e.wave) e.obj.scale.addScalar(dt * 12 * e.wave)
      if (e.life <= 0) e.obj.removeFromParent()
    }
    fxs = fxs.filter((e) => e.life > 0)
    for (let s of shots) {
      let old = s.obj.position.clone()
      s.obj.position.addScaledVector(s.v, dt)
      s.life -= dt
      if (blocked(old, s.obj.position)) s.life = 0
      else if (s.obj.position.distanceTo(center(me)) < 1.33 * me.size && respawn <= 0) {
        hurt(me, s.damage)
        s.life = 0
      }
      if (s.life <= 0) s.obj.removeFromParent()
    }
    shots = shots.filter((s) => s.life > 0)
  }
  // Share the shoulder offset with targeting so a closer view keeps the reticle aligned.
  function cameraBack(narrow, near) {
    return 1.9 * zoom + (me.model.asset ? -1.95 : 0) + (narrow ? 10.64 : 8.22) + near * 0.75
  }
  function seek(dt) {
    const from = center(me)
    const candidates = []
    const previous = tracker.current()
    for (const unit of rivals) {
      if (!unit.hp || unit.protected || !canTrack(me, unit)) continue
      const to = center(unit),
        delta = to.clone().sub(from)
      // Use the actual shoulder camera, including wall retraction. This keeps
      // close or airborne targets aligned with the reticle, not screen center.
      const flat = Math.hypot(delta.x, delta.z),
        near = clamp((10 - flat) / 7, 0, 1)
      const narrow = camera.aspect < 1,
        arm = boom.fraction
      const back = cameraBack(narrow, near) * arm
      const side = ((narrow ? 0.75 : 1.23 + 0.55 * zoom) + near * 0.43) * arm
      const h = T.MathUtils.lerp(2.1 * me.size, 5.24 - (1 - me.size) * 3.9 + zoom * 0.78 + near * 2.83, arm)
      const fwd = V(Math.sin(yaw), 0, -Math.cos(yaw))
      const eye = me.p
        .clone()
        .addScaledVector(fwd, -back)
        .addScaledVector(V(-fwd.z, 0, fwd.x), side)
      eye.y += h
      const cross = from.clone().addScaledVector(fwd, 20)
      cross.y += Math.tan(pitch) * 20
      const error = cross.sub(eye).angleTo(to.clone().sub(eye))
      candidates.push({ unit, error })
    }
    telemetry.candidates = String(candidates.length)
    const enabled = assistOn() && respawn <= 0
    // Keep the selection through a cast or temporary immunity. A downed
    // opponent is still untargetable, even when the sight remembers it.
    const suspended = enabled && previous?.hp > 0 && previous.protected && canTrack(me, previous)
    const result = suspended
      ? { locked: null, nearest: previous }
      : tracker.update(candidates, dt, enabled)
    if (!casting && !me.striking && !movie) {
      const choice =
        result.locked ||
        result.nearest ||
        (rivals.includes(bot) && bot.hp && !bot.protected ? bot : null) ||
        rivals.find((a) => a.hp && !a.protected) ||
        rivals.find((a) => a.hp)
      if (choice && choice !== bot) {
        bot = choice
        contact = (me.size + bot.size) * 0.5
      }
    }
    assisting = !!result.locked && bot === result.locked
    // Discard the old lead on target changes. The same held finger can
    // start a fresh correction on the new target without interrupting fire.
    if (trim && (!assisting || trim.unit !== bot || me.stun || morph)) {
      if (trim.id === null || casting || morph) trim = null
      else {
        trim.unit = null
        trim.x = trim.y = 0
      }
    }
    if (assistant.getAttribute('aria-pressed') !== String(autoAim)) {
      assistant.setAttribute('aria-pressed', String(autoAim))
      assistant.querySelector('span').textContent = autoAim ? '脱锁' : '索敌'
      assistant.setAttribute('aria-label', autoAim ? (touchLock ? '脱锁，长按切换目标' : '脱锁') : '重新索敌')
      assistant.title = touchLock
        ? autoAim
          ? label
          : '点按恢复锁定'
        : autoAim
          ? '关闭自动索敌 · F'
          : '开启自动索敌 · F'
    }
    telemetry.autoAim = autoAim ? 'on' : 'off'
    telemetry.targetIndex = String(rivals.indexOf(bot) + 1)
    telemetry.tracking = assisting ? 'locked' : result.dragging ? 'drag' : assistOn() ? 'seek' : 'free'
    telemetry.yaw = yaw.toFixed(3)
    telemetry.pitch = pitch.toFixed(3)
    return result.dragging
  }
  function follow(dt) {
    const freeAim = !!kinds
    const dragging = freeAim && seek(dt)
    if (!freeAim) assisting = false
    let d = bot.p.clone().sub(me.p)
    d.y = 0
    let angle = Math.atan2(d.x, -d.z) - yaw

    if (!freeAim && !bot.protected && !casting) {
      yaw += spanAngle(angle) * (1 - Math.exp(-15 * dt))
      pitch *= Math.exp(-dt * 8)
    }
    forward.set(Math.sin(yaw), 0, -Math.cos(yaw))
    const flightView = me.model.asset ? (me.powered ? 1 : !me.ground ? 0.65 : 0) : 0
    zoom += (flightView - zoom) * (1 - Math.exp(-dt * 7))
    // At altitude look over the backpack towards the opponent; otherwise
    // the two silhouettes overlap when the line of sight slopes down.
    const drop = me.model.asset && !freeAim ? clamp(me.p.y - bot.p.y, 0, 14) : 0
    let narrow = camera.aspect < 1,
      near = clamp((10 - d.length()) / 7, 0, 1),
      back = cameraBack(narrow, near),
      side = (me.model.asset && !narrow ? -0.85 + zoom * 0.55 : 0) + (narrow ? 0.75 : 2.08) + near * 0.43
    if (assisting && !casting && !dragging) {
      const adjust = (error) => turnAssist(error, dt)
      const retract = boom.fraction
      const ratio = (d.length() + back * retract) / (20 + back * retract)
      const offset = Math.asin(clamp((side * retract * (1 - ratio)) / Math.max(0.1, d.length()), -0.8, 0.8))
      yaw += adjust(spanAngle(angle - offset))
      const camY = T.MathUtils.lerp(
        2.1 * me.size,
        5.24 - (1 - me.size) * 3.9 + zoom * 0.78 + near * 2.83,
        retract,
      )
      const y = camY + (center(bot).y - me.p.y - camY) / ratio - 1.56 * me.size
      pitch = clamp(pitch + adjust(Math.atan2(y, 20) - pitch), -1.05, 0.93)
      forward.set(Math.sin(yaw), 0, -Math.cos(yaw))
    }
    const right = V(-forward.z, 0, forward.x)
    camera.position.copy(me.p).addScaledVector(forward, -back).addScaledVector(right, side)
    if (world.corridor)
      camera.position.x = clamp(camera.position.x, -17.5 * terrainScale, 17.5 * terrainScale)
    camera.position.y +=
      5.24 - (1 - me.size) * 3.9 + drop * 0.55 + zoom * 0.78 + near * 2.83 + shake * (Math.random() - 0.5)
    const pivot = center(me)
    pivot.y += 0.54 * me.size
    const arm = boom.move(camera, pivot, dt)
    const opacity = 0.045 + 0.955 * T.MathUtils.smoothstep(arm, 0.13, 0.72)
    showProtection(me, opacity * (me.stealth ? 0.36 : 1))
    for (const enemy of rivals)
      showProtection(enemy, enemy.stealth ? (canTrack(me, enemy) ? 0.48 : 0.065) : 1)
    telemetry.boom = arm.toFixed(3)
    telemetry.opacity = opacity.toFixed(3)
    telemetry.cameraY = (camera.position.y - me.p.y).toFixed(3)
    const aim = me.p
      .clone()
      .addScaledVector(forward, 7)
      .addScaledVector(right, side * 0.39)
    aim.y = 1.43 * me.size + drop * 0.29 + me.p.y * 0.64 + bot.p.y * 0.26 - near * 1.05
    let sightUnit = bot
    if (freeAim) {
      sightPoint.copy(center(me)).addScaledVector(forward, 20)
      sightPoint.y += Math.tan(pitch) * 20
      const axis = sightPoint.clone().sub(camera.position).normalize()
      if (assisting) {
        const depth = Math.max(back * arm + 1, center(bot).sub(camera.position).dot(axis))
        muzzleTarget.copy(camera.position).addScaledVector(axis, depth)
      } else {
        const reach = camera.position.distanceTo(center(me)) + Math.max(20, shotRange(me, weapon)) + 6
        sightUnit = manualDepth(axis, reach)
      }
      camera.lookAt(sightPoint)
      camera.rotateX(me.model.asset && !narrow ? -0.125 : -0.089)
    } else {
      muzzleTarget.copy(center(bot))
      camera.lookAt(aim)
    }
    camera.updateMatrixWorld()
    // Move the real aim point on the plane through the target. The same
    // point drives the sight, projectile direction and peer shot packet.
    const shifted = !!(trim && (trim.x || trim.y))
    if (assisting && directed(me.u.card?.gear[weapon])) muzzleTarget.copy(center(bot))
    if (shifted) {
      const depth = -muzzleTarget.clone().applyMatrix4(camera.matrixWorldInverse).z
      const height = (2 * depth) / camera.projectionMatrix.elements[5]
      muzzleTarget.addScaledVector(V(1, 0, 0).applyQuaternion(camera.quaternion), trim.x * height)
      muzzleTarget.addScaledVector(V(0, 1, 0).applyQuaternion(camera.quaternion), -trim.y * height)
    }
    sight.classList.toggle('adjusted', shifted)
    telemetry.trim = shifted ? [trim.x.toFixed(4), trim.y.toFixed(4)].join(',') : '0,0'
    sight.hidden = !freeAim || respawn > 0
    if (freeAim) {
      const cross = muzzleTarget.clone().project(camera)
      sight.style.top = 50 - cross.y * 50 + '%'
      sight.style.left = 50 + cross.x * 50 + '%'
      const aimError = muzzleTarget.distanceTo(center(sightUnit || bot))
      const radius = bot.model.body?.radius ?? bot.size * 1.13
      const aligned = !!sightUnit && (!assisting || aimError <= radius) && inFiringLine(sightUnit)
      sight.classList.toggle('guided', aligned)
      telemetry.aligned = String(aligned)
      sight.querySelector('span').textContent = shifted ? '修正' : ''
      sight.setAttribute('aria-label', shifted ? '修正' : aligned ? (assisting ? '锁定' : '手动瞄准可命中') : assisting ? '跟踪' : assistOn() ? '索敌' : '手动')
      assistant.classList.toggle('active', assisting)
      $('#field').dataset.aim = assisting ? 'assist' : 'manual'
      $('#field').dataset.aimError = aimError.toFixed(3)
    } else {
      assistant.classList.remove('active')
      $('#field').dataset.aim = 'melee'
    }
    assistant.hidden = !freeAim

    if (rangeMode) {
      rivals.forEach((unit, i) => {
        const projected = unit.p.clone().add(V(0, 3.8 * unit.size, 0)).project(camera)
        const tag = markers[i]
        tag.hidden =
          unit === bot ||
          unit.hp <= 0 ||
          !!unit.protected ||
          (unit.stealth && !canTrack(me, unit)) ||
          projected.z > 1 ||
          Math.abs(projected.x) > 0.98 ||
          Math.abs(projected.y) > 0.95 ||
          blocked(center(me), center(unit))
        if (!tag.hidden) {
          tag.style.left = 50 + projected.x * 50 + '%'
          tag.style.top = 50 - projected.y * 50 + '%'
        }
      })
    }
    let screen = center(bot).project(camera)
    if (bot.model.asset) {
      const depth = center(bot).applyMatrix4(camera.matrixWorldInverse).z
      const size =
        (3.77 * bot.size * camera.projectionMatrix.elements[5] * window.innerHeight) / Math.max(2, -2 * depth)
      ui.target.style.setProperty('--bracket', clamp(size + 12, 40, 112).toFixed(1) + 'px')
      ui.target.style.setProperty('--mark', clamp(size / 2 + 6, 12, 58).toFixed(1) + 'px')
    }
    const outside = screen.z > 1 || Math.abs(screen.x) > 1 || Math.abs(screen.y) > 1
    const guide = $('#bearing')
    guide.hidden =
      !freeAim || (!!bot.stealth && !canTrack(me, bot)) || !outside || !!bot.protected || respawn > 0
    guide.textContent = spanAngle(angle) > 0 ? '敌机　›' : '‹　敌机'
    guide.style.left = spanAngle(angle) > 0 ? '91%' : '9%'
    ui.target.hidden =
      !bot.hp || !!bot.protected || (!!bot.stealth && !canTrack(me, bot)) || respawn > 0 || outside
    ui.target.classList.toggle('unlocked', freeAim && !assisting)
    ui.target.dataset.number = rangeMode ? String(rivals.indexOf(bot) + 1).padStart(2,'0') : ''
    ui.target.style.left = clamp(50 + screen.x * 50, 12, 88) + '%'
    ui.target.style.top = clamp(50 - screen.y * 50, 16, 82) + '%'
  }
  function hud() {
    let p = center(me),
      q = center(bot),
      dist = p.distanceTo(q)
    ui.time.textContent = time(Math.ceil(remaining))
    const score = modeRules.score(blue, red)
    ui.blue.textContent = score[0]
    ui.red.textContent = score[1]
    $('#field').dataset.mode = modeRules.mode
    ui.hp.textContent = me.u.name + '　' + me.hp + ' / ' + me.u.hp
    ui.health.style.width = (me.hp / me.u.hp) * 100 + '%'
    const ratio = me.en / me.cap
    const rushing = me.powered && me.striking && me.swing?.lunge > 0 && !me.lift
    gauge.querySelector('i').style.width = ratio * 100 + '%'
    gauge.dataset.state = me.depleted
      ? 'empty'
      : ratio < 0.25
        ? 'low'
        : me.lift || me.powered
          ? 'burn'
          : 'ready'
    gauge.querySelector('b').textContent =
      (rushing ? '近战冲刺  ' : me.depleted ? '耗尽  ' : me.lift ? '上升  ' : me.powered ? '推进中  ' : '') +
      Math.floor(me.en) +
      ' / ' +
      me.cap
    drawDamage()
    notification.hidden = notifyTime <= 0
    if (ultimateUnlocked && !charged && me.sp >= 100 && me.hp > 0 && !casting && !movie) {
      readyTime = 1.65
      beep(880, 0.34, 1760, 0.048)
    }
    charged = ultimateUnlocked && me.sp >= 100 && !casting
    readyBanner.hidden = !charged || readyTime <= 0 || me.hp <= 0
    speedFX.hidden = !me.model.asset || (!me.powered && !me.lift && !(me.striking && me.swing?.travel?.rush && me.swing.travel.remaining))
    ui.fuel.style.width = (me.en / me.cap) * 100 + '%'
    ui.energy.textContent = '推进　' + Math.floor(me.en) + ' / ' + me.cap
    const altitude = Math.max(0, me.p.y - groundAt(me.p.x, me.p.z, me.p.y + me.size*3.4))
    $('#flight').textContent =
      (rushing ? '近战冲刺' : me.depleted
        ? me.en >= 12
          ? '松开重启'
          : '恢复'
        : me.lift
          ? '上升'
          : me.powered
            ? '推进中'
            : !me.ground
              ? '滑翔'
              : '') + (!me.ground ? '  ' + altitude.toFixed(1) + ' m' : '')
    ui.fuel.style.background = me.depleted ? '#ff7d46' : me.powered || me.lift ? '#50edff' : ''
    $('#boost').classList.toggle('active', me.powered)
    $('#jump').classList.toggle('active', me.lift)
    const field = $('#field')
    field.dataset.ultimate = $('#ult').dataset.mode
    field.dataset.cast = movie ? 'movie' : casting?.mode || castResult
    field.dataset.pulses = String(pulseHits)
    field.dataset.map = String(mapIndex)
    field.dataset.form = me.u.card?.code || me.model.asset?.id || ''
    field.dataset.changing = morph?.key || (morph ? 'switch' : '')
    field.dataset.exhaust = String(me.model.root.userData.exhaust || 0)
    field.dataset.motion = me.model.root.userData.motion || ''
    field.dataset.size = me.size.toFixed(3)
    field.dataset.enemySize = bot.size.toFixed(3)
    field.dataset.bodyWidth = (me.model.body?.width ?? 2.26 * me.size).toFixed(3)
    field.dataset.enemyWidth = (bot.model.body?.width ?? 2.26 * bot.size).toFixed(3)
    field.dataset.meleeReach = String(me.swing?.reach || 0)
    field.dataset.stun = me.stun.toFixed(3)
    field.dataset.enemyStun = bot.stun.toFixed(3)
    field.dataset.sp = String(me.sp)
    field.dataset.enemySP = String(bot.sp)
    const mine = statusLine(me),
      theirs = statusLine(bot)
    if (mine !== field.dataset.status) {
      field.dataset.status = mine
      const cause = me.statuses.get('empty') || me.statuses.get('reverse') || me.statuses.get('drain')
      $('#myStatus').textContent = mine ? (cause?.weaponName ? cause.weaponName + ' → ' : '我方  ') + mine : ''
    }
    if (theirs !== field.dataset.enemyStatus) {
      field.dataset.enemyStatus = theirs
      $('#theirStatus').textContent = theirs ? '敌方  ' + theirs : ''
    }
    field.dataset.enemyPassives = bot.mods.active.map((s) => s.id).join(',')
    field.dataset.skillEffects = me.litSkills.map((s) => s.effect || 'generic').join(',')
    field.dataset.particles = String(me.model.emitters?.().length || 0)
    field.dataset.passives = me.mods.active.map((s) => s.id).join(',')
    field.dataset.enemyMotion = bot.model.root.userData.motion || ''
    field.dataset.distance = dist.toFixed(2)
    field.dataset.location = me.p
      .toArray()
      .map((x) => x.toFixed(2))
      .join(',')
    field.dataset.foe = bot.p
      .toArray()
      .map((x) => x.toFixed(2))
      .join(',')
    field.dataset.down = me.down.toFixed(3)
    field.dataset.enemyDown = bot.down.toFixed(3)
    field.dataset.protection = me.protected.toFixed(3)
    field.dataset.enemyProtection = bot.protected.toFixed(3)
    field.dataset.stagger = bot.stagger
    field.dataset.knockTotal = bot.down ? downThreshold : bot.stagger
    field.dataset.hitWeapon = bot.lastImpact?.id ?? 0
    field.dataset.enemyBoost = bot.en.toFixed(1)
    field.dataset.enemyAmmo = bot.rack.map(w => w.ammo).join(',')
    field.dataset.enemyLastShot = String(bot.lastShot)
    field.dataset.meleePhase = !me.striking ? '' : me.swing.closing ? 'approach' : me.swing.nextPart ? 'strike' : 'windup'
    field.dataset.ammo = me.rack.map((w) => w.ammo).join(',')
    const channeling = casting?.mode === 'area'
    $('#lockout').classList.toggle('channeling', channeling)
    $('#lockout').style.setProperty(
      '--remaining',
      channeling ? Math.max(0, 100 * (1 - casting.time / casting.duration)) + '%' : '0%',
    )
    $('#lockout').hidden = !channeling
    $('#lockout').textContent = channeling
      ? '范围必杀 · ' + Math.max(0, casting.duration - casting.time).toFixed(1) + ' s'
      : ''
    plotRadar()
    $('#emptyAmmo').hidden = dryUntil <= t || !me.hp || !!me.rack[weapon].ammo || !me.rack[weapon].cap
    field.dataset.sky = sky.toFixed(2)
    field.dataset.height = altitude.toFixed(2)
    field.dataset.en = me.en.toFixed(2)
    field.dataset.ground = String(me.ground)
    ui.target.classList.toggle('hasStagger', bot.stagger > 0)
    ui.target.style.setProperty('--knock', (100 * bot.stagger) / downThreshold + '%')
    ui.enemy.textContent =
      (rangeMode ? '0' + (rivals.indexOf(bot) + 1) + ' · ' : '') + bot.u.name + '　' + bot.hp
    ui.bar.style.width = (100 * bot.hp) / bot.u.hp + '%'
    const distant = dist > shotRange(me, weapon)
    ui.target.classList.toggle('distant', distant)
    ui.dist.textContent = bot.mods.jam && !canTrack(me, bot)
      ? '锁定干扰'
      : Math.round(dist) + ' m' + (covered(me, weapon, q) ? ' · 掩体' : '')
    if (kinds) {
      slots.forEach((b, i) => {
        const w = me.rack[i],
          refilling = w.cap && !w.ammo
        const swing = me.striking && me.strikeSlot === i ? me.swing : null
        const remain = swing
          ? Math.max(0, (swing.cut ? swing.cancel : swing.duration) - (t - swing.start))
          : 0
        const followUp = w.melee && nextCut(me, i)
        const left = followUp ? remain : Math.max(refilling ? w.timer / me.mods.reload[i] : 0, w.cd, remain)
        const fraction = Math.max(
          refilling && !followUp ? w.timer / w.refill : 0,
          followUp ? 0 : w.cd / (w.cycle || 1),
          swing ? remain / swing.duration : 0,
        )
        b.classList.toggle('canCancel', !!followUp || (!!swing && !swing.cut && t - swing.start >= swing.cancel))
        const stock = w.cap ? w.ammo + '/' + w.cap : '∞'
        if (b.dataset.stock !== stock) {
          b.dataset.stock = stock
          b.dataset.ammo = ammoBand(w.ammo, w.cap)
          b.style.setProperty('--stock', w.cap ? (100 * w.ammo) / w.cap + '%' : '100%')
        }
        b.style.setProperty('--ready', 100 * (1 - fraction) + '%')
        b.classList.toggle('waiting', !!left)
        if (i === weapon) triggerButton.style.setProperty('--wait', clamp(fraction, 0, 1) * 360 + 'deg')
        const counter = b.querySelector('small')
        const jam = !w.melee && !w.utility && me.statuses.get('empty')
        const next = jam ? '禁射 ' + (Math.ceil(jam.left * 10) / 10).toFixed(1) + 's'
          : swing && w.continuousSpin
          ? '旋回 ' + (swing.combo + 1) + '/' + w.sequence.length
          : followUp
          ? '连击 ' + (followUp + 1) + '/' + w.sequence.length
          : (w.cap ? w.ammo + '/' + w.cap : '') +
            (left ? (w.cap ? ' ' : '') + Math.max(0.1, left).toFixed(1) + 's' : !w.cap ? '∞' : '')
        if (counter.textContent !== next) {
          counter.textContent = next
          counter.dataset.infinite = String(next === '∞')
          counter.dataset.compact = String(next.length > 9)
          b.setAttribute('aria-label', i + 1 + '号 ' + b.title + ' ' + (next === '∞' ? '就绪' : next))
        }
        b.dataset.cooldown = left.toFixed(3)
      })
    }
    const waiting = respawn > 0 || casting || !me.hp || !bot.hp || !!movie
    ui.sp.textContent = !ultimateUnlocked ? 'Lv.2' : waiting && me.sp >= 100 ? '—' : Math.floor(me.sp) + '%'
    const meter = $('#spMeter')
    if (meter.dataset.level !== String(level) || meter.dataset.value !== String(me.sp)) {
      meter.dataset.level = level
      meter.dataset.value = String(me.sp)
      meter.querySelector('strong').textContent = 'SP ' + Math.floor(me.sp) + '%'
      meter.querySelectorAll('i').forEach((cell, i) => {
        const pct = clamp(me.sp * 3 - i * 100, 0, 100)
        cell.style.setProperty('--fill', pct + '%')
        const available = i === 2 ? ultimateUnlocked : level >= passiveLevel(i)
        cell.classList.toggle('full', available && pct >= 100)
        cell.classList.toggle('levelLocked', !available)
      })
    }
    $('#ult').classList.toggle('ready', ultimateUnlocked && !waiting && me.sp >= 100)
    ui.flash.style.opacity = flash
    if (noticeTime <= 0) ui.notice.textContent = ''
  }
  function update(dt) {
    if (done) return
    if (!movie) {
      remaining = Math.max(0, remaining - dt)
      t += dt
      noticeTime -= dt
      notifyTime -= dt
      readyTime -= dt
      flash = Math.max(0, flash - dt * 3)
      shake = Math.max(0, shake - dt * 0.68)
      if (respawn > 0) {
        if (!remoteHome) respawn = Math.max(0, respawn - dt)
        actions.clear()
        if (respawn <= 0) {
          reset()
          transmit('respawn', { blue, red, mine: me.hp, rival: bot.hp })
          round++
        }
      } else {
        for (const a of combatants) tickEffects(a, dt)
        attack(dt)
        if (trim && trim.id === null && me.windup === null) trim = null
        updateCast(dt)
      }
    }
    if (movie) {
      direct(dt)
      if (movie) {
        hud()
        return
      }
    }
    effects(dt)
    if (rangeMode) {
      for (const unit of rivals) {
        if (unit.hp || unit.eliminated) continue
        unit.eliminated = true
        unit.model.root.visible = unit.shade.visible = false
        hitFx(center(unit), 0xff6916, 40)
        blue++
        say('击破 ' + blue + ' / 3', 1.1)
        if (unit === bot) {
          stopCast('cancel')
          if (!rivals.some(r=>r.hp && !r.protected)) {
            me.striking = 0
            me.queuedMelee = null
          }
        }
      }
    } else if (!remoteHome && respawn <= 0 && (!me.hp || !bot.hp)) {
      let a = !bot.hp ? bot : me
      if (!bot.hp) blue += modeRules.kill
      if (!me.hp) red += modeRules.loss
      transmit('ko', { blue, red })
      a.model.root.visible = a.shade.visible = false
      hitFx(center(a), 0xff6916, 40)
      if (a.model.asset) {
        localFx.push(impact(scene, a.model.asset.fx.melee, center(a), 2.65 * a.size))
        sample(a.model.asset.fx.sound('knockdown'), 0.16)
      }
      beep(220, 0.43, 34, 0.2)
      say(!bot.hp ? '击破  +' + modeRules.kill : '机体受损  ·  重新出击', 1.4)
      stopCast('cancel')
      respawn = 1.4
    }
    activeFX.forEach((effect, i) => effect.update(t, dt, respawn > 0 || !!combatants[i].eliminated))
    follow(dt)
    hud()
    if (!remoteHome && (modeRules.end(blue, red) || (remaining <= 0 && !casting))) {
      const result = modeRules.outcome(blue, red, me.hp / me.u.hp, bot.hp / bot.u.hp)
      transmit('result', { blue, red, result })
      conclude(result)
    }
  }
  function conclude(result) {
    if (done) return
    if (net && $('#modal').open) $('#modal').close()
    const [us, them] = modeRules.score(blue, red)
    done = state.paused = true
    clean()
    finish({
      ...record,
      date: new Date().toLocaleString('sv-SE'),
      score: us + ' : ' + them,
      mode: modeRules.mode,
      // Points are weighted and stock scores count lives left. The raw
      // counters are local to each player, also on the receiving peer.
      kills: Math.floor(blue / modeRules.kill),
      deaths: Math.floor(red / modeRules.loss),
      result: Math.abs(result) < 0.00001 ? '平局' : result > 0 ? '胜利' : '战败',
      seconds: Math.ceil(modeRules.seconds - remaining),
    })
  }
  follow(0.1)
  hud()
  return state
}
