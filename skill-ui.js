import { showSkillImage } from './skill-images.js'
import { modifiers } from './catalog.js'

// Same glyphs in the hangar and in combat. Only the fixed artwork is SVG markup.
const marks = {
  shield: 'M12 2 21 6V12Q20 18 12 22Q4 18 3 12V6ZM12 6V18',
  armor: 'M3 5 12 2 21 5V13L12 22 3 13ZM7 9 12 7 17 9M7 13 12 16 17 13',
  boost: 'M4 12 12 4 20 12M4 19 12 11 20 19',
  energy: 'M14 2 4 14H11L10 22 20 9H13Z',
  radar: 'M12 12 20 4M12 7A5 5 0 1 0 17 12M14 3A9 9 0 1 0 21 10',
  scope: 'M20 12A8 8 0 1 0 4 12A8 8 0 1 0 20 12M12 2V7M12 17V22M2 12H7M17 12H22',
  reload: 'M20 9A8.5 8.5 0 1 0 20 16M20 3V9H14M11 9V15M14 12H8',
  blade: 'M8 13 17 4 21 3 20 7 11 16M5 11 13 19M4 20 9 15',
  power: 'M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9ZM19 3V7M17 5H21',
  wing: 'M11 11 2 5 5 13 11 16M13 11 22 5 19 13 13 16M12 12V21',
  jam: 'M4 20 20 4M3 12Q12 1 21 12Q12 23 3 12ZM10 12A2 2 0 1 0 14 12A2 2 0 1 0 10 12',
}
const cache = new WeakMap()
export function skillInfo(s) {
  if (cache.has(s)) return cache.get(s)
  const m = s.chip ? { [s.mod]: s.rate } : modifiers({ hp: 100, defense: 130, passives: [s] }, 1, 100, true)
  const details = []
  let icon
  function add(mark, text) {
    icon ||= mark
    details.push(text)
  }
  function stat(mark, title, n) {
    if (!Number.isFinite(n) || n === 1) return
    const pct = Math.round((n - 1) * 1000) / 10
    if (pct) add(mark, title + (pct > 0 ? ' +' : ' −') + Math.abs(pct) + '%')
  }
  if (m.phase) add('shield', '每 4 秒抵消一次非必杀伤害')
  if (m.cleanse) add('armor', '硬直时间 −50%')
  if (m.radar) add('radar', '显示敌机位置')
  if (m.jam) add('jam', '干扰敌方索敌')
  if (m.free) add('energy', m.freeLift ? '推进与升空无消耗' : '平推无消耗')
  stat('shield', '光束受伤', m.beam)
  stat('shield', '实弹受伤', m.solid)
  stat('armor', '受到伤害', m.armor)
  stat('armor', '近距受伤', m.short)
  stat('armor', '中距受伤', m.mid)
  stat('armor', '远距受伤', m.long)
  stat('blade', '近战伤害', m.melee)
  stat('power', '必杀伤害', m.special)
  stat('blade', '伤害', m.damage)
  stat('wing', '三号武器伤害', m.aux)
  stat('blade', '攻速', m.rate)
  stat('energy', '受击 SP', m.spGain)
  stat('energy', '推进恢复', m.charge)
  stat('energy', '推进容量', m.fuel)
  stat('boost', '移速', m.speed)
  stat('boost', '推进速度', m.boost)
  stat('scope', '射程', m.range)
  if (m.reload?.every((v) => v === m.reload[0])) stat('reload', '装填速度', m.reload[0])
  else m.reload?.forEach((v, i) => stat('reload', i + 1 + '号装填', v))
  const info = {
    icon: icon || 'power',
    text: details.join(' · ') || s.desc?.replace(/\\n|\s+/g, ' ').trim() || s.name,
  }
  cache.set(s, info)
  return info
}
export function drawSkill(el, s) {
  const { icon } = skillInfo(s)
  el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + marks[icon] + '"/></svg>'
  showSkillImage(el, s)
}
