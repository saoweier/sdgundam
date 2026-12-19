const fs = require('fs'),
  es = require('esbuild')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      contents:
        "export {applyReference} from './reference.js';export {ultimateSpec,ultNames} from './ultimate.js';export {family,footprint,weaponDistance} from './collision.js';export {model,openPack,animation} from './pack.js';export {readCatalog,tune,weaponSpec,skillRequirement} from './catalog.js';export {compatible} from './roster.js'",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
  }).outputFiles[0].text,
)(mod)
const {
  model,
  animation,
  openPack,
  readCatalog,
  tune,
  weaponSpec,
  skillRequirement,
  compatible,
  family,
  weaponDistance,
  footprint,
  ultimateSpec,
  ultNames,
} = mod.exports
async function run() {
  const files = await Promise.all(
    ['GPackData.zdx', 'GPackData.zpk'].map(async (name) => {
      const b = await fs.openAsBlob((process.env.ORBIT_PACK || 'D:/CEM') + '/' + name)
      b.name = name
      return b
    }),
  )
  const pack = await openPack(files)

  pack.catalog = await readCatalog(pack)
  mod.exports.applyReference(pack.catalog)
  const roster = compatible(pack)
    .map((id) => pack.catalog.get(id))
    .filter(Boolean)
  const results = new Map()
  for (const c of roster.filter((c) => c.other)) {
    const alt = pack.catalog.byId.get(c.nextId)
    let mesh
    try {
      mesh = model(await pack.read('mdrs\\' + c.other + '.mod'))
      for (const f of new Set(mesh.materials.map((m) => m.path).filter(Boolean))) {
        const b = await pack.read(f)
        if (![137, 255, 66, 68].includes(b[0])) throw Error('贴图格式')
      }
      const shot = [
        'atk02_stay',
        alt.gear[1]?.action,
        alt.gear[0]?.action,
        'atk02_stay01',
        'atk01_stay',
        'atk01_stay01',
      ].find((k) => mesh.refs.has(k))
      for (const k of ['wait_01', 'run_forward', shot]) {
        if (!mesh.refs.has(k)) throw Error('缺少基础动作')
        animation(await pack.read(mesh.refs.get(k)), mesh.nodes)
      }
      const names = []
      for (const k of ['change_ma', 'change_ms'])
        if (mesh.refs.has(k)) {
          animation(await pack.read(mesh.refs.get(k)), mesh.nodes)
          names.push(k)
        }
      results.set(c.code, names.join('/') || '通用过渡')
    } catch (e) {
      results.set(c.code, '待适配 ' + e.message)
    } finally {
      mesh?.geometry.dispose()
    }
  }
  const bad = [...results].filter(([k, v]) => v.startsWith('待适配'))
  console.log('linked', results.size, 'problems', bad.length, bad.slice(0, 12))
  const fields = [
    '名称',
    '类别',
    '类型（试玩）',
    '横向原值',
    '纵向原值',
    '判定宽（试玩）',
    '判定高（试玩）',
    '段数（试玩）',
    '威力',
    '射程原值',
    '射程米（近战为追击距离，试玩）',
    '攻速原值推断',
    '弹量',
    '间隔帧',
    '装填帧',
    '装填模式推断',
    '倒地值',
    '间隔秒（试玩）',
    '装填秒（试玩）',
    '爆风半径米（试玩）',
    '弹速米每秒（爆炸弹试玩）',
    '命中光效',
    '轨迹光效',
    '动作',
  ]
  const headings = [
    '代号',
    '记录号',
    '名称',
    '级别',
    '变形目标',
    '切换方向',
    '目标形态动作检查',
    '耐久',
    '攻',
    '防',
    '步行原值',
    '推进速度原值',
    '近战推进原值（未启用）',
    '响应原值',
    '回气原值',
    '耗气原值',
    '步行米每秒（试玩）',
    '持续推进米每秒（试玩）',
    '索敌原值推断',
    '推进槽（试玩）',
    '推进倍率（试玩）',
    '响应（试玩）',
    '技能一',
    '技能二',
    '技能一条件（试玩）',
    '技能二条件（试玩）',
    '技能一特效',
    '技能二特效',
    ...[1, 2, 3, 4].flatMap((n) => fields.map((f) => (n === 4 ? '必杀' : n + '号') + f)),
    '空项与适配说明',
  ]
  const rows = [headings]
  let intervals = 0,
    knock = 0,
    utility = 0,
    first = 0
  for (const c of roster) {
    const t = tune(c, {})
    // Read the same animation markers used for the in-game weapon detail panel.
    const { geometry, nodes, refs, events } = model(await pack.read('mdrs\\' + c.code + '.mod'))
    geometry.dispose()
    const clips = new Map()
    for (const [key, file] of refs) {
      if (!/tk\d+_/.test(key) || (!key.includes('stay') && !key.includes('dash03'))) continue
      try {
        const { end } = animation(await pack.read(file), nodes)
        clips.set(key, { end })
      } catch {}
    }
    let flags = []
    const gear = c.gear.flatMap((g, i) => {
      const name = i === 3 ? '必杀' : i + 1 + '号'
      if (!g) {
        flags.push(name + '无关联记录')
        return Array(fields.length).fill('')
      }
      const w = weaponSpec(g, i, { card: c, clips, fx: { events } })
      if (i !== 3) {
        if (!i && !w.melee) first++
        if (!g.intervalFrames && !w.melee && !w.utility) {
          intervals++
          flags.push(name + '间隔为零，按动作估算')
        }
        if (w.stagger >= 1000) knock++
        if (w.utility) {
          utility++
          flags.push(name + '按' + w.utility + '模拟')
        }
        if (![1, 2, 3].includes(g.type)) flags.push(name + '特殊类型，按通用效果模拟')
      }
      const cls = family(g)
      const kind = cls === 'cannon' ? 'heavy' : cls === 'solid' ? 'shell' : 'beam'
      const ult = i === 3 ? ultimateSpec(g) : null
      const shape = ult?.shape || footprint(g, kind)
      const show = ult ? ult.mode !== 'melee' : !w.utility && !w.melee
      return [
        g.name,
        g.type,
        i === 3
          ? ultNames[ult.mode]
          : {
              beam: '光束',
              solid: '实弹',
              cannon: '光炮',
              scatter: '散弹',
              pods: '浮游',
              melee: '近战',
              utility: '辅助',
            }[cls],
        g.axisX,
        g.axisY,
        show ? +shape.width.toFixed(3) : '',
        show ? +shape.height.toFixed(3) : '',
        i === 3 ? ult.count : w.melee ? w.sequence.reduce((n, p) => n + p.hits.length, 0) : cls === 'scatter' ? 7 : w.pod?.rounds || w.sequence[0].shots?.length || 1,
        g.power,
        g.range,
        ult ? ult.range : w.utility ? '': weaponDistance(g),
        Number(g.factor.toFixed(4)),
        g.rounds,
        g.intervalFrames,
        g.refillFrames,
        i === 3 || !g.rounds ? '' : g.magazine ? '整仓' : '单发',
        g.stagger,
        i === 3 ? '' : +w.delay.toFixed(3),
        i === 3 ? '' : +w.refill.toFixed(3),
        w.radius || '',
        w.shellSpeed || '',
        g.hit,
        g.trace,
        g.action,
      ]
    })
    rows.push([
      c.code.toUpperCase(),
      c.id,
      c.title,
      c.rank,
      c.other?.toUpperCase() || '',
      c.other ? (c.reversible ? '双向' : '单向') : '',
      results.get(c.code) || '',
      c.hp,
      c.attack,
      c.defense,
      c.walk,
      c.mobility,
      c.boostStat,
      c.response,
      c.recovery,
      c.burn,
      +t.speed.toFixed(2),
      +(t.speed * t.thrust).toFixed(2),
      c.lockRange,
      t.boost,
      +t.thrust.toFixed(2),
      +t.response.toFixed(2),
      c.passives[0]?.name,
      c.passives[1]?.name,
      ...[0, 1].map((i) => (c.passives[i] ? skillRequirement(c.passives[i], i) : '')),
      ...[0, 1].map((i) => c.passives[i]?.effect || ''),
      ...gear,
      flags.join('；'),
    ])
  }
  const quote = (n) =>
    '"' +
    String(n ?? '')
      .replace(/^[=+@-]/, "'$&")
      .replace(/"/g, '""') +
    '"'
  if (!rows.every((row) => row.length === headings.length)) throw Error('字段不一致')
  fs.writeFileSync(process.env.ORBIT_UNIT_CSV || 'Unit-Parameters.csv', '\ufeff' + rows.map((row) => row.map(quote).join(',')).join('\r\n'))
  console.log({
    total: roster.length,
    linked: roster.filter((c) => c.other).length,
    reversible: roster.filter((c) => c.reversible).length,
    first,
    utility,
    knock,
    intervals,
    skills: roster.filter((c) => c.passives.length === 2).length,
    missing: roster.filter((c) => c.gear.some((g) => !g)).map((c) => c.code),
  })
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
