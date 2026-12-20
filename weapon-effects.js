import { podLabel } from './pod-rules.js'
import data from './effect-data.json'

import records from './effect-records.json'

// 0238 chooses a 0265 record. Preserve the actual client labels and keep
// colloquial terms as search aliases, independent of the runtime status keys.
const behavior = {
  59001: 'slow',
  59002: 'drain',
  59005: 'empty',
  59006: 'reload',
  59007: 'slow',
  59008: 'stun',
  59010: 'cloak',
  59012: 'disable',
  59014: 'cloak',
  59016: 'slow',
  59017: 'slow',
  59018: 'cloak',
  59019: 'root',
  59020: 'pull',
  59022: 'shield',
  59023: 'cloak',
  59027: 'reverse',
  59029: 'mark',
  59032: 'slow',
  59036: 'overdrive',
  59038: 'blink',
  59039: 'jump',
  59040: 'repair',
  59041: 'break',
  59046: 'mark',
  59049: 'psy',
  59050: 'shield',
}
const self = new Set(['cloak', 'shield', 'overdrive', 'blink', 'jump', 'repair', 'psy'])
const aliases = {
  slow: '减速 缓慢',
  drain: '抽气 清气 boost清空 推进槽清空 禁推',
  empty: '抽弹 清弹 弹药清空 清空弹药',
  reload: '装填减速',
  stun: '硬直 定身 眩晕',
  root: '禁锢 定身',
  disable: '硬直 减速',
  reverse: '反向 反转',
  break: '破甲',
  mark: '标记',
  cloak: '隐身',
  pull: '牵引 拉拽',
  blink: '量子突进',
}
export function effectFor(g) {
  const id = g?.statusID ?? data.local[g?.id]
  if (!id) return null
  const row = records[id],
    key = behavior[id]
  if (!row || !key) throw Error('未适配的武器效果 ' + id)
  const e = {
    ...row,
    key,
    weapon: g.id,
    self: self.has(key),
    label: row.name.replace(/^特殊(功能|技能|效果)_/, '').replace(/-$/, ''),
    time: row.frames / 60,
    source: g.statusID == null ? '客户端' : '资料站',
    weaponName: g.name?.replace(/\s+/g, ' '),
  }
  // Instant effects, scripted movement and shields have no usable duration
  // or reduction coefficient in these fields. Keep their adaptations explicit.
  // 59005 has a one-frame drain event. The lockout is an arena rule.
  if (key === 'empty') e.time = 3
  if (key === 'repair') e.time = 0
  if (key === 'blink') e.time = 0.15
  if (key === 'stun') e.stun = e.time
  if (key === 'disable') e.stun = 0.62
  if (key === 'pull') e.stun = e.time = 0.5
  if (key === 'shield') e.reduction = id === 59022 ? 0.7 : 0.4
  return e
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
    empty: '清空有限弹仓，封锁射击并暂停枪械装填，解除后重新装填',
    drain: '推进槽清空，期间无法推进或回气',
    reload: '装填速度减半',
    root: '不能移动或推进，仍可射击',
    stun: '硬直，打断动作并暂停操作',
    disable: '打断动作并降低移动和推进速度',
    mark: '允许锁定隐身目标',
    pull: '拉向施放者，受地形阻挡',
    reverse: '移动输入反向',
    overdrive: '推进容量和恢复速度翻倍',
    repair: '恢复最大生命的 22%',
    blink: '朝前方快速位移',
    jump: '自身立即跃起，不消耗推进槽',
    slow: '减速',
  }[e?.key]
  const changes = e
    ? [
        e.move ? '移动 ' + (e.move > 0 ? '+' : '') + e.move + '%' : '',
        e.boost ? '推进 ' + (e.boost > 0 ? '+' : '') + e.boost + '%' : '',
        e.agility ? '响应 ' + (e.agility > 0 ? '+' : '') + e.agility + '%' : '',
        e.attack ? '攻击 ' + (e.attack > 0 ? '+' : '') + e.attack + '%' : '',
        e.defense ? '受伤 ' + (e.defense < 0 ? '+' : '') + -e.defense + '%' : '',
        e.reduction ? '减伤 ' + e.reduction * 100 + '%' : '',
        e.charge && e.charge !== 1 ? '回气 ×' + e.charge : '',
      ]
    : []
  return [describe(g), extra, ...changes, e && '【' + e.source + '】' + e.desc].filter(Boolean).join('　')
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
          (' ' + (aliases[effectFor(g)?.key] || ''))
        : '',
    )
    .join(' ')
}
export function applyModifiers(a, m) {
  const active = a.statuses
  m.response = 1
  m.jammed = active.has('empty')
  a.stealth = active.has('cloak')
  a.marked = active.has('mark')
  a.rooted = active.has('root')
  a.reversed = active.has('reverse')
  for (const e of active.values()) {
    m.response *= Math.max(0.1, 1 + (e.agility || 0) / 100)
    m.speed *= Math.max(0, 1 + (e.move || 0) / 100)
    m.boost *= Math.max(0, 1 + (e.boost || 0) / 100)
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
    (e) =>
      e.label +
      ({ cloak: '·隐身', drain: '·清气', empty: '·禁射', stun: '·硬直', slow: '·减速', root: '·定身' }[
        e.key
      ] || '') +
      (e.time ? ' ' + (Math.ceil(e.left * 10) / 10).toFixed(1) + 's' : ''),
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
