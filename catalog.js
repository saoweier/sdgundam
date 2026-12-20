import { maxLevel, passiveLevel } from './progression.js'
import { podSpec } from './pod-rules.js'
import { effectFor } from './weapon-effects.js'
import { timing } from './timing.js'
import { family, rangedDistance, weaponDistance } from './collision.js'
import { blastRadius, trajectory } from './ordnance.js'
// The custom catalog stores records in 256-byte tiles. Recover the blank
// tile from padding in the unit table, then validate all three schemas.
const decoder = new TextDecoder('utf-16le')
const clip = (v, a, b) => (Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : a)
const text = (r, i, n = 100) =>
  decoder
    .decode(r.subarray(i, i + n))
    .split('\0')[0]
    .replace(/[\r\n]+/g, ' ')
    .trim()
const u = (r, i) => r[i] + 256 * r[i + 1]
const id = (r, i) => u(r, i) + 65536 * u(r, i + 2)
const signed = (r, i) => (u(r, i) << 16) >> 16
const float = (r, i) => new DataView(r.buffer, r.byteOffset, r.length).getFloat32(i, true)
function padding(raw) {
  const bins = new Uint32Array(65536),
    mask = new Uint8Array(256)
  for (let i = 270; i < raw.length; i++) {
    const p = ((i - 270) & 255) * 256
    if (++bins[p + raw[i]] > bins[p + mask[p / 256]]) mask[p / 256] = raw[i]
  }
  return mask
}
function records(b, width, mask, parse) {
  const stride = Math.ceil(width / 256) * 256,
    count = id(b, 6)
  if (
    b[0] !== 249 ||
    b[1] !== 248 ||
    id(b, 2) !== width ||
    b.length !== 270 + count * stride ||
    b[14] !== 165
  )
    throw Error('数据表版本不匹配')
  const records = new Map(),
    r = new Uint8Array(width)
  for (let j = 270; j < b.length; j += stride) {
    for (let i = 0; i < width; i++) r[i] = b[j + (i ^ 165)] ^ mask[(i ^ 165) & 255]
    const key = id(r, 0)
    const entry = parse(r)
    if (entry) records.set(key, { id: key, ...entry })
  }
  return records
}
function weapon(r) {
  const file = (i) => text(r, i, 60).toLowerCase()
  return {
    name: text(r, 5),
    type: r[107],
    power: id(r, 108),
    range: id(r, 114),
    flightHint: u(r, 112),
    axisX: float(r, 148),
    axisY: float(r, 152),
    extentA: float(r, 156),
    extentB: float(r, 160),
    factor: float(r, 118),
    magazine: r[123] === 1,
    rounds: u(r, 124),
    refillFrames: u(r, 126),
    intervalFrames: u(r, 130),
    stagger: u(r, 137),
    lastStagger: u(r, 139),
    iconPath: file(1233),
    trace: file(164),
    hit: file(224),
    sound: file(288),
    body: file(348),
    action: file(613),
  }
}
function passive(r) {
  const name = text(r, 5),
    desc = text(r, 481, 300),
    n = (i) => clip(signed(r, i), -100, 400),
    f = (i) => clip(float(r, i), 0, 3)
  const hp = r[105] === 2 ? clip(u(r, 106), 1, 100) : Number(desc.match(/(\d+)%\s*以下/)?.[1] || 100)
  return {
    name,
    desc,
    effect: text(r, 308, 60).toLowerCase(),
    badge: u(r, 376),
    spRate: /SP/i.test(desc) ? clip(u(r, 228) / 100, 0, 2) : 0,
    hp,
    move: n(208),
    boost: n(210),
    agility: n(214),
    fuel: n(220),
    attack: n(222),
    defense: n(224),
    lock: clip(u(r, 226), 0, 5000),
    beam: f(258),
    solid: f(262),
    resist: f(278),
    recovery: f(216),
    reload: [f(238), f(242), f(246)],
    flags: u(r, 302),
  }
}
export async function readWeapons(pack, mask) {
  mask ??= padding(await pack.read('gdrs\\0237.gdt'))
  return records(await pack.read('gdrs\\0238.gdt'), 1871, mask, weapon)
}
export async function readSkills(pack, mask) {
  mask ??= padding(await pack.read('gdrs\\0237.gdt'))
  return records(await pack.read('gdrs\\0253.gdt'), 882, mask, passive)
}
export async function readCatalog(pack, inspect) {
  const raw = await pack.read('gdrs\\0237.gdt'),
    mask = padding(raw)
  const guns = await readWeapons(pack, mask)
  const skills = await readSkills(pack, mask)
  const models = new Set(pack.names)
  const units = records(raw, 4976, mask, (r) => {
    const code = text(r, 612, 60)
      .toLowerCase()
      .match(/^mdrs\\([\w.-]+)\.mod$/)?.[1]
    const hp = id(r, 321)
    if (!models.has(code) || hp < 3000 || hp > 100000) return
    inspect?.(id(r, 0), [575,579,585,589,593,597].map(p => id(r,p)))
    return {
      code,
      title: text(r, 5),
      // 0237, little-endian float immediately before dominance and the MOD path.
      bodySize: Number(float(r, 603).toFixed(2)),
      nextId: id(r, 316),
      rank: ['', 'C', 'B', 'A', 'S'][r[308]],
      hp,
      attack: u(r, 556),
      defense: u(r, 558),
      walk: r[540],
      mobility: r[542],
      boostStat: r[543],
      response: r[545],
      recovery: u(r, 546),
      burn: u(r, 548),
      capacity: u(r, 550),
      lockRange: u(r, 573),
      passives: [575, 579].map((p) => skills.get(id(r, p))).filter(Boolean),
      gear: [585, 589, 593, 597].map((p) => guns.get(id(r, p))),
    }
  })
  const byModel = new Map()
  for (const m of units.values()) if (!byModel.has(m.code)) byModel.set(m.code, m)
  for (const u of units.values()) {
    const dest = units.get(u.nextId)
    if (dest && dest.code !== u.code) {
      u.other = dest.code
      u.reversible = dest.nextId === u.id
    }
  }
  byModel.byId = units
  if (!byModel.size) throw Error('未找到匹配的数据')
  return byModel
}
// Explicit normal -> awakened pairs present in the web roster. Both records
// point to one another, just like a manual transform, even for passive changes.
const awakenings = new Map([
  [17068, 70077], [17063, 70077], [18025, 70201], [24992, 70482],
])
export function awakening(card) {
  const skill = awakenings.get(card?.id)
  return card?.other && skill && card.passives.some(s => s.id === skill) ? skill : null
}
export function startingCard(catalog, id) {
  const picked = catalog?.get(id)
  const prior = catalog?.byId?.get(picked?.nextId)
  return prior?.nextId === picked?.id && awakening(prior) ? prior : picked
}
export function tune(card, defaults) {
  const [blade, main, aux, special] = card.gear
  // 0237 stores two independent speed stats. These scales are arena tuning.
  const speed = (card.walk || 12) * 0.28
  const mobility = card.mobility || 74
  // Raw power is per event. Combat factors, burst sizes and timing below
  // translate the data to a short, single-opponent arcade round.
  const power = (slot, defaultValue) => (slot?.power > 1 && slot.power <= 30000 ? slot.power : defaultValue)
  const burst = (w) => (w?.power < 150 ? 8 : w?.power < 400 ? 4 : w?.power < 800 ? 2 : 1)
  const ratio = clip(card.attack / 130, 0.76, 1.3)
  // The float at 118 describes attack tempo, not a damage multiplier.
  const shot = (g, d) =>
    Math.round(
      clip(
        power(g, d) * (family(g) === 'melee' ? 1 : burst(g)) * ratio,
        family(g) === 'melee' ? 1 : 240,
        3400,
      ),
    )
  return {
    ...defaults,
    card,
    hp: card.hp,
    role: (card.rank || 'MS') + ' 级',
    desc: card.title,
    speed,
    boost: card.capacity || 100,
    mobility,
    // Low-mobility artillery forms carry 1 in the thrust field. Never
    // accelerate them to the old universal minimum of 40.
    thrust: Math.max(1, (mobility * 0.125) / speed),
    response: (card.response || 55) / 60,
    lockRange: rangedDistance(card.lockRange || 3800),
    first: shot(blade, 1100),
    damage: shot(main, 1100),
    aux: shot(aux, 1450),
    melee: shot(blade, 1100),
    skill: Math.round(clip(power(special, 5500), 3000, 7800)),
    rate: clip((main?.power || 1050) / 3400, 0.21, 0.64),
    reach: weaponDistance(main) || rangedDistance(2800),
  }
}
// Slot thresholds are an approximation. The passive table provides HP and last-life conditions.
export function skillRequirement(s, index, hpPercent = 101, sp = 0, lastLife = false, level = maxLevel) {
  if (level < passiveLevel(index)) return 'Lv.' + passiveLevel(index) + ' 解锁'
  const missing = []
  if (s.id !== 70020 && sp < ((index + 1) * 100) / 3) missing.push('SP ' + (index + 1) + '格')
  if ((s.id === 70020 || s.id === 70324) && !lastLife) missing.push('最后出击')
  if (s.hp < 100 && hpPercent > s.hp) missing.push('HP≤' + s.hp + '%')
  return missing.join(' · ')
}
export function modifiers(card, hp, sp = 0, lastLife = false, level = maxLevel) {
  const m = {
    speed: 1,
    boost: 1,
    charge: 1,
    spGain: 1,
    fuel: 1,
    damage: 1,
    melee: 1,
    special: 1,
    aux: 1,
    armor: 1,
    beam: 1,
    solid: 1,
    short: 1,
    long: 1,
    mid: 1,
    rate: 1,
    range: 1,
    reload: [1, 1, 1],
    active: [],
  }
  if (!card) return m
  m.armor = clip(130 / card.defense, 0.84, 1.17)
  for (const [index, s] of card.passives.entries()) {
    if (hp <= 0 || hp > card.hp || skillRequirement(s, index, (hp * 100) / card.hp, sp, lastLife, level)) continue
    m.active.push(s)
    const d = s.desc
    if (/SP/i.test(d) && /积蓄|蓄积|储蓄|积累|蓄能/.test(d)) m.spGain *= s.spRate || 1.3
    m.speed += (s.move + s.agility * 0.45) / 100
    m.boost += s.boost / 100
    m.damage += s.attack / 100
    m.armor *= 1 - clip(s.defense / 100 + s.resist, -0.35, 0.6)
    m.beam *= 1 - clip(s.beam, 0, 0.85)
    m.solid *= 1 - clip(s.solid, 0, 0.85)
    m.range += s.lock / 10000
    if (/机动|移动速度/.test(d) && !s.agility && !s.move) m.speed += 0.11
    if (/弹药|装填|回弹/.test(d)) {
      for (let i = 0; i < 3; i++)
        if (!/[123]号/.test(d) || d.includes(i + 1 + '号'))
          m.reload[i] *= 1 + clip(s.reload[i] || 0.22, 0, 0.75)
    }
    if (s.fuel) m.fuel += clip(s.fuel / 100, -0.35, 1)
    else if (/推进槽|气槽容量|推进燃料增加|气槽提升|附加燃料/.test(d + s.name)) m.fuel += 0.2
    if (/回气|气槽恢|气槽回|推进恢复|推进力恢复|推进器恢复/.test(d)) m.charge += clip(s.recovery || 0.35, 0.25, 1)
    if (/不消耗|无限推进|无限气槽|燃料消耗为[0零]/.test(d)) {
      m.free = true
      m.freeLift = !/平推/.test(d)
    }
    if (/攻击速度|攻速/.test(d)) m.rate += /大幅/.test(d) ? 0.28 : 0.14
    if (/最大化|会心/.test(d)) m.damage += 0.15
    if (/雷达|显示所有敌军位置/.test(d)) m.radar = true
    if (/追加伤害|附加.*伤害|近距离攻击.*伤害/.test(d)) m.melee += 0.27
    if (/必杀.*(上升|提升|增加)/.test(d)) m.special += 0.18
    if (/近距离.*防御/.test(d)) m.short *= 0.76
    if (/中距离.*(防御|伤害减少)/.test(d)) m.mid *= 0.76
    if (/远距离.*防御/.test(d)) m.long *= 0.76
    if (/受到.*伤害.*(降低|减少)/.test(d) && !s.resist) m.armor *= 0.85
    if (/浮游炮|武器强化|性能提升|无限弹药/.test(d)) m.aux += 0.18
    if (/射程/.test(d)) m.range += 0.12
    if (s.id === 70031) m.jam = true
    if (s.id === 70138) {
      m.phase = true
      m.range += 0.15
    }
    if (s.id === 70019) m.cleanse = true
    if (s.id === 70020) m.lastStand = true
    if (/无限弹药/.test(s.name)) {
      const idx = s.name.includes('3号') ? 2 : 1
      m.reload[idx] *= 1.6
    }
  }
  return m
}

// V5.3 timing is interpreted in 60 Hz animation ticks. One multi-muzzle
// volley counts as one trigger event. Melee without ammo uses its combo rhythm.
export function weaponSpec(g, i, asset) {
  const melee = g ? family(g) === 'melee' : i === 0
  const cap = clip(g?.rounds || 0, 0, 300)
  const sequence = timing(g, i, asset)
  const delay = sequence[0].interval
  const effect = i === 3 ? null : effectFor(g)
  const utility =
    effect?.self && g.power <= 1 ? effect.label : g?.power === 0 && /突进/.test(g.name) ? '突进' : null
  const radius = i === 3 || ['scatter', 'pods'].includes(family(g)) ? 0 : blastRadius(g)
  return {
    radius,
    pod: i < 3 ? podSpec(g) : null,
    path: trajectory(g, family(g)),
    shellSpeed: radius ? trajectory(g, family(g)).speed : 0,
    utility,
    effect,
    melee: melee && !utility,
    // The chain spin repeats the same two contact frames before its release.
    // Other one-cartridge melee weapons still require separate inputs.
    continuousSpin: melee && g?.id === 42126 && sequence.length === 5,
    cap,
    delay,
    sequence,
    // A single charge can represent a full salvo. Ordinary magazines
    // spend one round per distinct muzzle cue, even on a partial last burst.
    grouped: !!(sequence[0].shots && cap && cap < sequence[0].shots.length),
    full: !!g?.magazine,
    refill: cap ? clip((g.refillFrames || 180) / 60, 0.2, 45) : 0,
    stagger: clip(g?.stagger ?? (melee ? 200 : 0), 0, 1000),
  }
}
export function createRack(card, asset) {
  return [0, 1, 2].map((i) => {
    const spec = weaponSpec(card?.gear[i], i, asset)
    return { ...spec, origin: { form: card?.id, slot: i, id: card?.gear[i]?.id ?? 0 }, ammo: spec.cap, cd: 0, timer: 0, cycle: 0 }
  })
}
export function ready(w) {
  return w.cd <= 0 && (!w.cap || w.ammo > 0)
}
export function spend(w, rate = 1, delay = w.delay, continuous = false) {
  w.cycle = delay / rate
  w.cd = Math.max(0, w.cycle - (continuous ? Math.min(w.late || 0, w.cycle * 0.75) : 0))
  w.late = 0
  consumeRound(w)
}
function consumeRound(w) {
  if (w.cap && w.ammo > 0 && --w.ammo < w.cap && !w.timer && (!w.full || !w.ammo)) w.timer = w.refill
}
export function spendShot(a, slot, continuous) {
  const w = a.rack[slot]
  if (!a.recoil?.burstIndex) spend(w, a.mods.rate, w.delay, continuous)
  else if (!w.grouped) consumeRound(w)
}

// Never multiply low-power rounds by the estimated volley size when the
// actual individual volleys are already being emitted by the animation.
export function shotPower(a, slot) {
  const u = a.u
  let value = [u.first, u.damage, u.aux || u.skill * 0.54][slot]
  if (a.rack[slot].sequence[0].shots)
    value = u.card.gear[slot].power * clip(u.card.attack / 130, 0.76, 1.3)
  return Math.round(value * (slot === 2 ? a.mods.aux : 1))
}
export function tickRack(a, dt) {
  a.rack.forEach((w, i) => {
    w.late = w.cd > 0 ? Math.max(0, dt - w.cd) : 0
    w.cd = w.cd - dt < 1e-7 ? 0 : w.cd - dt
    if (w.timer <= 0 || (a.mods.jammed && !w.melee && !w.utility)) return
    w.timer = Math.max(0, w.timer - dt * a.mods.reload[i])
    if (w.timer <= 0) {
      w.ammo = w.full ? w.cap : Math.min(w.cap, w.ammo + 1)
      if (w.ammo < w.cap) w.timer = w.refill
    }
  })
}

// Events use actual post-mitigation damage. Carry SP across lives within a match.
export function gainSP(unit, amount, taken, destroyed, award = true) {
  if (!award || amount <= 0) return
  const pool = unit.u.card?.hp ? unit.u.hp : unit.u.hp || 1200
  const points = Math.min(1, amount / pool) * (taken ? 94 : 80)
  unit.sp = Math.min(
    100,
    unit.sp + points * (taken ? unit.mods.spGain : 1) + (destroyed ? (taken ? 20 : 12) : 0),
  )
}

// Optional offline validation against the supplied pack. Only classify the
// initializer name. Never evaluate the contents of a record.
export async function readEffects(pack) {
  const mask = padding(await pack.read('gdrs\\0237.gdt'))
  const guns = records(await pack.read('gdrs\\0238.gdt'), 1871, mask, (r) => {
    const tag = text(r, 1771)
    const seeker = !/Homin|ChainArm|FangInit|GadelazaMissile/i.test(tag)
      ? 0
      : Number(tag.match(/Class([1-4])/)?.[1]) || (/Boomerang/.test(tag) ? 5 : /ChainArm/.test(tag) ? 6 : 7)
    return { effect: u(r, 132), stagger: u(r, 137), seeker, behavior: r[106] }
  })
  const effects = records(await pack.read('gdrs\\0265.gdt'), 1559, mask, (r) => ({
    name: text(r, 5),
    desc: text(r, 852, 400).replace(/[.。¨]+$/, ''),
    frames: u(r, 111),
    agility: signed(r, 121),
    move: signed(r, 115),
    boost: signed(r, 117),
    attack: signed(r, 129),
    defense: signed(r, 131),
    charge: float(r, 123),
  }))
  return { guns, effects }
}

// 0254 combines mission and versus records. Restrict to the mode-enabled
// block and a reviewed allow-list, never choose by TRN filename alone.
export async function readVersus(pack, recordsToUse) {
  const mask = padding(await pack.read('gdrs\\0237.gdt'))
  const stages = records(await pack.read('gdrs\\0254.gdt'), 844, mask, r => {
    const key = id(r,0)
    const path = text(r,209).toLowerCase()
    if (key < 100145 || key > 100202 || !r[509] || !r[520] || !r[521] ||
        !/^trns\\\d{4}\.trn$/.test(path)) return
    return {record:key, name:text(r,9), trn:path.slice(5,9), modes:[...r.slice(509,522)].join('')}
  })
  return recordsToUse.map(id=>{
    const stage = stages.get(id)
    if (!stage) throw Error('缺少有效对战场地 '+id)
    return stage
  })
}
