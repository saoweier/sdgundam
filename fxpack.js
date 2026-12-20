import { blastRadius } from './ordnance.js'
import * as T from 'three'

// MOD stores the resources and a list of frame events after each ANI reference.
// Op 6 attaches an effect to a named node, 11 plays a clip and 12 marks the action window.
export function readEvents(b, start, reader) {
  const { u, name, v } = reader
  let p = start + 256
  const events = { lights: [], jets: [], audio: [], fire: [], follow: [], recovery: [] }
  if (b[p] !== 1) return events
  try {
    const count = u(p + 1)
    if (count > 256) return events
    p += 5
    const deps = []
    for (let i = 0; i < count; i++, p += 68) deps.push(name(p + 4, 64))
    const groups = u(p)
    if (groups > 1024) return events
    p += 4
    for (let i = 0; i < groups; i++) {
      const frame = v.getInt32(p, true),
        n = u(p + 4)
      p += 8
      if (n > 2048 || p + n * 172 > b.length) break
      for (let j = 0; j < n; j++, p += 172) {
        if (frame < 0 || frame > 24000) continue
        const op = u(p + 4),
          id = v.getFloat32(p + 8, true),
          path = deps[id]
        if (op === 12 && id === 1) events.fire.push(frame)
        if (op === 12 && id === 2) events.follow.push(frame)
        if (op === 12 && id === 3) events.recovery.push(frame)
        if (op === 11 && /^sdrs\\[\w.-]+\.zsd$/.test(path)) events.audio.push({ frame, path })
        if (op === 6 && /^fxrs\\[\w.-]+\.zfx$/.test(path)) {
          const bone = name(p + 44, 128)
          if (/^(booster|boost|jet)/.test(bone)) events.jets.push({ frame, bone, path })
          else events.lights.push({ frame, bone, path })
        }
      }
    }
  } catch {
    /* An unsupported event section may still have a playable ANI. */
  }
  return events
}
const fxid = (id) => 'fxrs\\' + String(id).padStart(4, '0') + '.zfx'
const txid = (id) => 'txrs\\' + String(id).padStart(4, '0') + '.txr'
const soundid = (id) => 'sdrs\\' + String(id).padStart(4, '0') + '.zsd'
const clamp = T.MathUtils.clamp
// ZOAEFFECT v5 has variable-length layers. Only use known texture records and
// bounded parameters. No client scripts are evaluated.
function layers(b) {
  if (String.fromCharCode(...b.slice(0, 9)) !== 'ZOAEFFECT' || b.length < 117 || b.length > 512 * 1024)
    return []
  const text = new TextDecoder('latin1').decode(b),
    view = new DataView(b.buffer, b.byteOffset, b.length)
  const result = []
  for (const m of text.matchAll(/([a-z0-9_-]{1,25}\.txr)\x00/gi)) {
    const p = m.index
    if (p < 117 || p + 298 > b.length) continue
    const num = (i, lo, hi, fallback) => {
      const n = view.getFloat32(p + i, true)
      return Number.isFinite(n) && n >= lo && n <= hi ? n : fallback
    }
    const color = new T.Color(...[266, 274, 282].map((i) => num(i, 0, 1, 1)))
    result.push({
      tex: 'txrs\\' + m[1].toLowerCase(),
      size: num(226, 0.01, 4, 0.4),
      life: num(102, 20, 4000, 230) * 0.001,
      color,
    })
    if (result.length >= 16) break
  }
  return result
}
async function templates(pack) {
  // The pack's shared GDT catalog has generic visual presets. They are selected
  // by effect family, not by claiming a one-to-one match to a custom model.
  const rows = []
  try {
    const b = await pack.read('gdrs\\0035.gdt'),
      v = new DataView(b.buffer)
    if (v.getUint32(0, true) !== 1857) return rows
    const str = (i) =>
      new TextDecoder('utf-16le')
        .decode(b.subarray(i, i + 60))
        .split('\0')[0]
        .toLowerCase()
    for (let p = 12; p + 1857 <= b.length; p += 1857) {
      const trace = str(p + 256),
        hit = str(p + 316),
        impact = str(p + 380),
        spark = str(p + 1447),
        body = str(p + 440)
      if (/^fxrs\\\d+\.zfx$/.test(hit)) rows.push({ trace, hit, impact, spark, body })
    }
  } catch {}
  return rows
}
export async function loadFX(pack, events, texture, model, card) {
  const maps = new Map(),
    sounds = new Map(),
    defs = new Map()
  const table = await (pack.fxTable ??= templates(pack))
  function preset(trace, hit, sound, spark) {
    const r = table.find((r) => r.trace === fxid(trace) && r.hit === fxid(hit))
    return {
      trace: fxid(trace),
      hit: fxid(hit),
      impact: r?.impact || soundid(sound),
      spark: r?.spark || txid(spark),
    }
  }
  const beam = preset(44, 27, 126, 803),
    heavy = preset(47, 248, 126, 803),
    rapid = preset(40, 26, 161, 804)
  // Pick a compact solid projectile from the shared visual catalog.
  const shellRow = table.find((r) => r.body === 'mdrs\\1312.mod' && r.hit === fxid(45))
  const shell = { trace: fxid(45), hit: fxid(45), impact: shellRow?.impact || soundid(160), spark: txid(803) }
  const slots = card?.gear.slice(1, 4) || []
  const bodyPath =
    slots.find((g) => g?.type === 2 && /^mdrs\\[\w.-]+\.mod$/.test(g.body))?.body || shellRow?.body
  let body
  if (bodyPath) {
    try {
      const { geometry, materials } = model(await pack.read(bodyPath), true)
      geometry.center()
      geometry.computeBoundingBox()
      const size = geometry.boundingBox.getSize(new T.Vector3()).length()
      geometry.scale(1.24 / size, 1.24 / size, 1.24 / size)
      const colors = new Float32Array(geometry.attributes.position.count * 3)
      for (const group of geometry.groups) {
        const color = materials[group.materialIndex].color
        for (let i = group.start; i < group.start + group.count; i++)
          color.toArray(colors, geometry.index.getX(i) * 3)
      }
      geometry.setAttribute('color', new T.BufferAttribute(colors, 3))
      body = { geometry, path: bodyPath, tex: materials.find((m) => m.path)?.path }
    } catch {}
  }
  const required = new Set([
    shell.hit,
    fxid(24),
    beam.trace,
    beam.hit,
    heavy.trace,
    heavy.hit,
    rapid.trace,
    rapid.hit,
    fxid(33),
    fxid(152),
    fxid(144),
    fxid(340),
    fxid(195),
  ])
  for (const skill of card?.passives || [])
    if (/^fxrs\\[\w.-]+\.zfx$/.test(skill.effect)) required.add(skill.effect)
  const locomotion = /^(boost_|jump_|run_|wait_01|change_)/
  for (const [key, e] of events)
    if (locomotion.test(key))
      for (const l of [...e.jets, ...e.lights]) if (required.size < 64) required.add(l.path)
  if (card?.gear[0]?.hit) required.add(card.gear[0].hit)
  const wav = new Set([beam.impact, shell.impact, heavy.impact, rapid.impact, soundid(20)])
  for (const g of [card?.gear[0], ...slots]) {
    if (!g) continue
    for (const file of [g.trace, g.hit]) if (/^fxrs\\[\w.-]+\.zfx$/.test(file)) required.add(file)
    if (/^sdrs\\[\w.-]+\.zsd$/.test(g.sound)) wav.add(g.sound)
  }
  for (const [key, e] of events) {
    if (!/^(atk|btk|ctk|change_|boost_forward_01|jump_01|hurt_melee|knockdown)/.test(key)) continue
    for (const l of e.lights) if (required.size < 96) required.add(l.path)
    for (const a of e.audio.slice(0, 6)) if (wav.size < 32) wav.add(a.path)
  }
  const imgs = new Set([
    txid(1467),
    txid(371),
    txid(384),
    txid(382),
    txid(666),
    txid(1637),
    txid(1641),
    txid(768),
    txid(776),
    txid(101),
    txid(331),
    txid(334),
    txid(767),
    txid(22),
    txid(27),
    txid(1468),
    txid(1466),
    txid(1454),
    txid(576),
    txid(636),
    txid(377),
    txid(1442),
    txid(803),
    txid(804),
  ])
  if (body?.tex) imgs.add(body.tex)
  async function batch(items, fn) {
    const all = Array.from(items)
    for (let j = 0; j < all.length; j += 6) await Promise.allSettled(all.slice(j, j + 6).map(fn))
  }
  await batch(required, async (path) => {
    const b = await pack.read(path)
    const list = layers(b)
    if (path === fxid(24) || path === fxid(340) || path === fxid(89)) {
      const name = String.fromCharCode(...b.slice(-33))
        .split('\0')[0]
        .toLowerCase()
      if (/^\d{4}\.mod$/.test(name)) list.shape = 'mdrs\\' + name
    }
    defs.set(path, list)
  })
  for (const path of required) {
    for (const l of (defs.get(path) || []).slice(0, 6)) if (imgs.size < 108) imgs.add(l.tex)
  }
  await batch(wav, async (path) => {
    const b = await pack.read(path)
    if (b.length < 2000000 && (pack.online || String.fromCharCode(...b.subarray(0, 4)) === 'RIFF')) sounds.set(path, b)
  })
  await batch(imgs, async (path) => {
    const b = await pack.read(path)
    if (b.length > 750000) return
    const t = await texture(b)
    t.wrapT = t.wrapS = T.ClampToEdgeWrapping
    t.colorSpace = T.SRGBColorSpace
    if (path === txid(1467)) {
      // Eight vertical strips. The first cell is the bright, full-length segment.
      t.repeat.set(0.121, 1)
      t.offset.set(0.002, 0)
    }
    maps.set(path, t)
  })
  const image = (id) => maps.get(typeof id === 'string' ? id : txid(id)) || maps.get(txid(22))
  const def = (path) => defs.get(path) || []
  function sound(key) {
    return sounds.get(events.get(key)?.audio[0]?.path)
  }
  function profile(key, frame, big = false, anchor = '', override) {
    const e = events.get(key)
    const close = e?.lights.filter((l) => Math.abs(l.frame - frame) < 0.5) || []
    const layer =
      (anchor && close.find((l) => l.bone === anchor)) ||
      close.find((l) => l.bone && l.bone !== 'null') ||
      close[0]
    const path = layer?.path || fxid(big ? 144 : 152)
    // Attachment names distinguish shared flashes (0144 also occurs on beam rifles).
    const gun = override || (key.startsWith('atk02') ? slots[0] : /^atk0[345]/.test(key) ? slots[1] : null)
    const layers = close.filter((l) => !anchor || l.bone === anchor).flatMap((l) => def(l.path))
    const special = key.startsWith('atk0_') ? slots[2] : null
    const radius = blastRadius(gun)
    const spray = gun
      ? gun.type === 2 && !radius && !gun.body && gun.power < 450
      : path === fxid(67) || /gatling/.test(layer?.bone)
    const solid = gun
      ? radius > 0 || (gun.type === 2 && !spray)
      : !key.startsWith('atk0_') && (/bazooka|missile/.test(layer?.bone) || path === fxid(51))
    const family = solid ? shell : spray ? rapid : big ? heavy : beam
    const muzzle = def(path),
      traceLayers = [special?.trace, gun?.trace, family.trace].map(def).find(l => l.length) || [],
      trace = traceLayers[0],
      hit = def(special?.hit).length
        ? def(special.hit)
        : def(gun?.hit).length
          ? def(gun.hit)
          : def(family.hit)
    return {
      muzzle,
      layers,
      trace,
      traceLayers,
      hit,
      path,
      flash: family.spark,
      impact: sounds.get(gun?.sound) || sounds.get(family.impact),
      sound: sounds.get(e?.audio.find((a) => a.frame === frame)?.path) || sound(key),
      kind: solid ? 'shell' : spray ? 'rapid' : big ? 'heavy' : 'beam',
      radius,
      body: solid ? body : null,
      rapid: family === rapid,
      image,
      big,
      color: solid
        ? new T.Color(0xffa334)
        : (muzzle[0]?.color || trace?.color || new T.Color(0x85eaff)).clone(),
    }
  }
  const nozzles = new Map(),
    shapes = new Map()
  for (const { bone, path } of events.get('boost_forward_02')?.jets || []) {
    const file = def(path).shape
    if (!file) continue
    if (!shapes.has(file)) {
      try {
        const { geometry, materials } = model(await pack.read(file), true)
        const tex = materials.find((m) => m.path)?.path
        shapes.set(file, { geometry, tex })
      } catch {
        continue
      }
    }
    if (!nozzles.has(bone)) nozzles.set(bone, shapes.get(file))
  }
  const drive = events.get('boost_forward_02')?.jets || []
  const jetColor = drive
    .flatMap((e) => def(e.path))
    .map((l) => l.color)
    .find((c) => c.r + c.g + c.b > 0.35 && Math.min(c.r, c.g, c.b) < 0.7)
  const meleeSlots = new Map()
  function meleeFor(slot = 0) {
    if (meleeSlots.has(slot)) return meleeSlots.get(slot)
    const gun = card?.gear[slot]
    const hit = def(gun?.hit).length ? def(gun.hit) : def(fxid(33))
    const trail = def(gun?.trace)
    const tint = [...trail, ...hit].find(({color: c}) => Math.max(c.r,c.g,c.b) - Math.min(c.r,c.g,c.b) > 0.28)
    const fx = {
      ...profile(gun?.action || 'atk01_stay01', 0, false, '', gun),
      kind: 'melee',
      hit,
      color: tint?.color.clone() || new T.Color(/爪|拳|格斗|脚/.test(gun?.name) ? 0xff9d29 : 0xff428f),
      impact: sounds.get(soundid(20)),
      flash: txid(803),
    }
    meleeSlots.set(slot, fx)
    return fx
  }
  const melee = meleeFor()
  return {
    image,
    events,
    sound,
    profile,
    melee,
    meleeFor,
    nozzles,
    jetColor,
    def,
    maps,
    sounds,
    defs,
    dispose() {
      body?.geometry.dispose()
      shapes.forEach((s) => s.geometry.dispose())
      maps.forEach((t) => t.dispose())
    },
  }
}
