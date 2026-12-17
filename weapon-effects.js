import { podLabel } from './pod-rules.js'
import data from './effect-data.json'

// 0238 weapon IDs -> 0265 effect IDs. Times in seconds. Attribute deltas are
// translated to multipliers here, independently of the innate SP skill table.
const hit = (key, label, time, stats = {}) => ({ key, label, time, ...stats })
const self = (...args) => ({ ...hit(...args), self: true })
const slow = (time, loss) => hit('slow', '减速', time, { move: -loss, boost: -loss, charge: 0.7 })
const cloak = (strong = false) =>
  self(
    'cloak',
    '隐身',
    strong ? 7 : 6,
    strong
      ? { move: 5, boost: 5, attack: 15, defense: -30 }
      : { move: 4, boost: 4, attack: 10, defense: -20 },
  )
const table = {
  59001: slow(4, 7),
  59002: hit('drain', '抽气', 100 / 60),
  59005: hit('empty', '清空弹药', 0),
  59006: hit('reload', '装填减速', 3),
  59007: slow(3, 10),
  59008: hit('stun', '定身', 0.48, { stun: 0.48 }),
  59010: cloak(),
  59012: hit('disable', '机能瘫痪', 3, { move: -20, boost: -20, stun: 0.62 }),
  59014: cloak(true),
  59016: slow(3, 10),
  59017: slow(3, 10),
  59018: cloak(),
  59019: hit('root', '禁锢', 2, { charge: 0.1 }),
  59020: hit('pull', '牵引', 0.5, { stun: 0.5 }),
  59022: self('shield', '苍光壁', 7, { reduction: 0.7 }),
  59023: cloak(true),
  59027: hit('reverse', '方向反转', 3, { move: -4, boost: -4 }),
  59029: hit('mark', '标记', 15),
  59032: slow(2, 7),
  59036: self('overdrive', '推进增幅', 7, { move: 10, boost: 10, charge: 2 }),
  59038: self('blink', '量子突进', 0.15),
  // Only weapon 29176 uses this ID here. The older table assigns it to a jump.
  59039: self('cloak', '隐身', 7),
  59040: self('repair', '修理', 0),
  59041: hit('break', '破甲', 3, { defense: -10 }),
  59046: hit('mark', '标记', 5),
  59049: self('psy', '精神感应全开', 8, { move: 2, boost: 25 }),
  59050: self('shield', '浮游护盾', 8, { defense: 10, reduction: 0.4 }),
}
export function effectFor(g) {
  const id = data.local[g?.id] || data.reference[g?.id]
  if (!id) return null
  return {
    id,
    weapon: g.id,
    ...table[id],
    source: data.reference[g.id] || id === 59039 ? '资料站' : '客户端',
  }
}
export const isFang = (g) => g?.type === 1 && data.guidance[g.id] === 7
export function guidance(g) {
  if (!g?.power) return 0
  return data.guidance[g.id] || (/追踪|追蹤|跟踪|诱导|制导/.test(g.name) ? 7 : 0)
}
export function describe(g) {
  const e = effectFor(g)
  return [
    podLabel(g) || (guidance(g) ? '锁定追踪' : ''),
    e
      ? (e.self ? '自身' : '命中') + ' · ' + e.label + (e.time ? ' ' + Number(e.time.toFixed(2)) + '秒' : '')
      : '',
  ]
    .filter(Boolean)
    .join('　')
}
export function effectDetail(g) {
  const e = effectFor(g)
  const extra = {
    cloak: '解除普通锁定，雷达或标记可看穿',
    empty: '清空有限弹仓，立即重新装填',
    drain: '耗尽推进槽并暂停恢复',
    reload: '装填速度减半',
    root: '不能移动或推进，仍可射击',
    stun: '打断当前动作，短暂无法操作',
    disable: '打断动作并降低移动和推进速度',
    mark: '允许锁定隐身目标',
    pull: '拉向施放者，受地形阻挡',
    reverse: '移动输入反向',
    overdrive: '推进容量和恢复速度翻倍',
    repair: '恢复最大生命的 22%',
    blink: '朝前方快速位移',
  }[e?.key]
  const changes = e
    ? [
        e.move ? '移动 ' + (e.move > 0 ? '+' : '') + e.move + '%' : '',
        e.boost ? '推进 ' + (e.boost > 0 ? '+' : '') + e.boost + '%' : '',
        e.attack ? '攻击 +' + e.attack + '%' : '',
        e.defense ? '受伤 ' + (e.defense < 0 ? '+' : '') + -e.defense + '%' : '',
        e.reduction ? '减伤 ' + e.reduction * 100 + '%' : '',
        e.charge < 1 ? '回气 ×' + e.charge : '',
      ]
    : []
  return [describe(g), extra, ...changes].filter(Boolean).join('　')
}
export function searchable(c) {
  return (c?.gear || [])
    .slice(0, 3)
    .map((g) =>
      g
        ? g.name +
          ' ' +
          describe(g) +
          (guidance(g) ? ' 跟踪 制导 诱导' : '') +
          (effectFor(g)?.key === 'empty' ? ' 抽弹 清弹 弹药清空' : '')
        : '',
    )
    .join(' ')
}
export function applyModifiers(a, m) {
  const active = a.statuses
  a.stealth = active.has('cloak')
  a.marked = active.has('mark')
  a.rooted = active.has('root')
  a.reversed = active.has('reverse')
  for (const e of active.values()) {
    m.speed *= 1 + (e.move || 0) / 100
    m.boost *= 1 + (e.boost || 0) / 100
    m.charge *= e.charge || 1
    m.damage *= 1 + (e.attack || 0) / 100
    m.armor *= (1 - (e.defense || 0) / 100) * (1 - (e.reduction || 0))
    if (e.key === 'overdrive') m.fuel *= 2
    if (e.key === 'reload') m.reload = m.reload.map((n) => n * 0.5)
  }
}
export function drainRack(rack) {
  for (const w of rack || [])
    if (w.cap) {
      w.ammo = 0
      w.timer = w.refill
    }
}
export function statusLine(a) {
  return Array.from(
    a.statuses.values(),
    (e) => e.label + (e.time ? ' ' + (Math.ceil(e.left * 10) / 10).toFixed(1) + 's' : ''),
  ).join('  ')
}
export function canTrack(a, b) {
  return !!(a.mods.radar || b.marked || (!b.stealth && !b.mods.jam))
}
// Turn speed and launch clearance are playtest values. A lost seeker
// coasts along its last tangent even if the pilot switches locks.
const rates = [0, 1.85, 2.5, 3.35, 4.1, 4.8, 3.7, 3.1]
export function steer(s, dt, center) {
  if (!s.guided) return
  if (!s.target.hp || s.target.protected || !canTrack(s.attacker, s.target)) {
    s.guided = false
    return
  }
  if (s.travel < 0.6) return
  const wanted = center(s.target).sub(s.current).normalize()
  const angle = s.dir.angleTo(wanted)
  if (angle > 1.45) {
    s.guided = false
    return
  }
  if (angle > 1e-6)
    s.dir.applyAxisAngle(s.dir.clone().cross(wanted).normalize(), Math.min(angle, rates[s.seeker] * dt))
}
