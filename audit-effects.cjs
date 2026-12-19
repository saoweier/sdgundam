const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const es = require('esbuild')
const dir = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      resolveDir: process.cwd(),
      contents:
        "export {openPack} from './pack.js';export {applyReference} from './reference.js';export {weaponSpec,readEffects} from './catalog.js';export {describe,guidance} from './weapon-effects.js'",
    },
    platform: 'node',
    format: 'cjs',
    bundle: true,
    write: false,
  }).outputFiles[0].text,
)(mod)
const { openPack, applyReference, weaponSpec, readEffects, describe, guidance } = mod.exports
const { names, rows } = JSON.parse(
  require('node:zlib').gunzipSync(fs.readFileSync(path.join(dir, 'hangar.bin'))),
)
const catalog = new Map(rows.map((c) => [c.code, c]))
catalog.byId = new Map(rows.map((c) => [c.id, c]))
applyReference(catalog)
const data = require('./effect-data.json'),
  pods = require('./pod-types.json')
const clean = (s) =>
  '"' +
  String(s)
    .replaceAll('\\n', ' ')
    .replace(/[\r\n\x00-\x1f\x7f-\x9f]+/g, ' ')
    .replaceAll('"', '""')
    .trim() +
  '"'
async function audit() {
  let raw
  if (process.argv.includes('--pack')) {
    const files = await Promise.all(
      ['GPackData.zdx', 'GPackData.zpk'].map(async (name) => {
        const b = await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name))
        b.name = name
        return b
      }),
    )
    raw = await readEffects(await openPack(files))
    const records = {}
    for (const id of new Set([...Object.values(data.local), ...Object.values(data.reference)])) {
      const e = raw.effects.get(id)
      assert.ok(e && e.name && e.desc, 'missing effect ' + id)
      records[id] = { ...e, charge: +e.charge.toFixed(3) }
    }
    if (process.argv.includes('--write-records'))
      fs.writeFileSync('effect-records.json', JSON.stringify(records, null, 2) + '\n')
    else assert.deepEqual(records,require('./effect-records.json'))
  }
  const summary = {},
    output = [],
    special = new Set()
  let deployed = 0,
    guided = 0,
    effects = 0,
    total = 0,
    slots = 0
  for (const c of rows) {
    for (const [i, g] of c.gear.slice(0, 3).entries()) {
      if (!g) continue
      slots++
      const w = weaponSpec(g, i)
      const e = w.effect
      if (raw) {
        const row = raw.guns.get(g.id)
        assert.ok(row, g.id + ' missing')
        assert.equal(w.stagger, Math.min(1000, row.stagger), g.id + ' stagger')
        assert.equal(row.effect, data.local[g.id] || 0, g.id + ' mapping')
        assert.equal(row.seeker, data.guidance[g.id] || 0, g.id + ' seeker')
        if ([4, 5, 6].includes(row.behavior) || pods[g.id])
          assert.equal(row.behavior, pods[g.id], g.id + ' pod class')
        if (row.effect) assert.ok(raw.effects.has(row.effect))
      }
      if (e) {
        assert.ok(e.label && Number.isFinite(e.time), g.id + ' unhandled')
        summary[e.label] = (summary[e.label] || 0) + 1
        effects++
      }
      if (guidance(g)) {
        assert.ok(!w.melee && w.path.guided && w.path.speed > 0)
        guided++
      }
      if (w.pod) deployed++
      if (e || w.path.guided || w.pod) {
        total++
        special.add(c.code)
      }
      output.push([
        c.code,
        c.title,
        c.id,
        i + 1,
        g.id,
        g.name,
        e?.id || '',
        e?.source || '',
        e?.name || '',
        e?.desc || '',
        e?.frames ?? '',
        w.pod
          ? pods[g.id]
            ? '客户端 · ' + pods[g.id]
            : '适配'
          : w.path.guided
            ? data.guidance[g.id]
              ? '客户端'
              : '武器名称'
            : '',
        describe(g),
        w.stagger,
      ])
    }
  }
  assert.equal(slots, 1701)
  assert.equal(names.length, 473)
  assert.ok(effects > 350 && guided > 100)
  const header = [
    '机体代号',
    '机体',
    '形态编号',
    '槽位',
    '武器编号',
    '武器',
    '效果编号',
    '效果依据',
    '客户端名称',
    '客户端说明',
    '效果表帧数',
    '追踪依据',
    '实战效果（时间为适配值）',
    '倒地值',
  ]
  fs.writeFileSync(
    'Effect-Validation.csv',
    '\ufeff' + [header, ...output].map((r) => r.map(clean).join(',')).join('\n') + '\n',
  )
  console.log({
    models: names.length,
    records: rows.length,
    slots,
    deployed,
    guided,
    effects,
    total,
    forms: special.size,
    summary,
  })
}
audit().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
