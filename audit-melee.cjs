const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const lib = {}
new Function(
  'module',
  require('esbuild').buildSync({
    stdin: {
      resolveDir: __dirname,
      contents: [
        "export { openPack, model, animation } from './pack.js'",
        "export { openOnline } from './web-parts.js'",
        "export { compatible } from './roster.js'",
        "export { applyReference } from './reference.js'",
        "export { readCatalog, createRack } from './catalog.js'",
        "export { bodyFor } from './body.js'",
        "export { meleeMotions, contactPose } from './melee-motion.js'",
        "export { sample } from './imported.js'",
        "export { meleeShape, meleeContact } from './collision.js'",
      ].join('\n'),
    },
    format: 'cjs',
    platform: 'node',
    bundle: true,
    write: false,
  }).outputFiles[0].text,
)(lib)
const { openPack, model, animation, openOnline, compatible, applyReference, readCatalog, createRack } =
  lib.exports
const dir = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
global.fetch = async (name) => new Response(fs.readFileSync(path.resolve(dir, name)))
;(async () => {
  const client = await openPack(
    await Promise.all(
      ['GPackData.zdx', 'GPackData.zpk'].map(async (name) =>
        Object.assign(await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name)), { name }),
      ),
    ),
  )
  client.catalog = await readCatalog(client)
  const web = await openOnline()
  const base = compatible(client).map((code) => client.catalog.get(code))
  const all = new Set(base)
  for (const c of base) if (c.other) all.add(client.catalog.byId.get(c.nextId))
  assert.equal(base.length, 473)
  assert.equal(all.size, web.catalog.byId.size)
  applyReference(client.catalog)
  applyReference(web.catalog)
  const rows = [
    [
      '机体编号',
      '模型',
      '机体',
      '武器槽',
      '武器编号',
      '武器名称',
      '动作',
      'ANI',
      '结束帧',
      '源命中帧',
      '采样骨骼',
      '触及半径(m)',
      '水平角度',
      '判定依据',
      '正前方命中测试上限(m，标准靶)',
      '客户端与网页触及半径最大差(m)',
      '异常效果ID',
      '效果名称',
      '效果出处',
      '正前未触及时另测',
      '威力原值',
      '射程原值',
      '攻速系数',
      '弹量',
      '倒地值',
      '动作间隔秒(试玩)',
      '推进原值',
      '推进槽',
      '每秒消耗',
      '满槽推进秒数(试玩)',
    ],
  ]
  let missing = 0,
    cues = 0,
    weapons = 0,
    fallback = 0,
    maxError = 0,
    steps = 0
  for (const c of all) {
    const file = 'mdrs\\' + c.code + '.mod'
    const src = model(await client.read(file)),
      online = model(await web.read(file))
    const row = web.catalog.byId.get(c.id)
    assert.deepEqual(JSON.parse(JSON.stringify(c.gear)), row.gear)
    assert.deepEqual(src.events, online.events)
    const clips = new Map()
    const asset = { ...online, card: row, clips, fx: { events: online.events } }
    for (const [k, v] of src.refs) {
      if (!/tk\d+/.test(k) || !(/stay|dash03/.test(k) || c.gear.some((g) => g?.action === k))) continue
      assert.equal(online.refs.get(k), v)
      try {
        clips.set(k, animation(await web.read(v), online.nodes))
      } catch {}
    }
    const trace = lib.exports.meleeMotions(asset, lib.exports.sample)
    const raw = new Map(),
      localTrace = lib.exports.meleeMotions({ ...src, card: c, clips: raw }, lib.exports.sample)
    const size = lib.exports.bodyFor(row).height / 3.77
    const attacker = {size,p:{x:0,y:0,z:0}}
    const target = {size:0.5,p:{x:0,y:0,z:0},model:{body:{radius:0.6}}}
    for (const [i, w] of createRack(row, asset).entries()) {
      const g = row.gear[i]
      if (!g || !w.melee) continue
      weapons++
      const shape = lib.exports.meleeShape(g, size)
      for (const p of w.sequence) {
        const k = p.key,
          v = src.refs.get(k)
        assert.ok(v, [c.code, i, k].join())
        const clip = animation(await client.read(v), src.nodes)
        assert.equal(clip.end, clips.get(k).end)
        raw.set(k, clip)
        const contact = src.events.get(k)?.fire || []
        if (!contact.length) missing++
        const motion = trace(g, p)
        const original = localTrace(g, p)
        const strokes = motion?.strokes || []
        if (!motion) fallback++
        const volumes = p.hits.map((_, j) => lib.exports.contactPose(shape, strokes[j]))
        let delta = 0
        const fronts = [], flags = new Set()
        for (const [j, volume] of volumes.entries()) {
          assert.ok(
            Number.isFinite(volume.reach) &&
              volume.reach > 0 &&
              Number.isFinite(volume.angle) &&
              volume.height >= -5,
            c.code,
          )
          const local = lib.exports.contactPose(shape, original?.strokes[j])
          delta = Math.max(delta, Math.abs(local.reach - volume.reach))
          maxError = Math.max(maxError, delta)
          let d = Math.ceil((volume.reach+0.6)*10)
          for (; d >= 10; d--) {
            target.p.z = d/10
            if (lib.exports.meleeContact(attacker,target,volume,0)) break
          }
          fronts.push(d>=10 ? (d/10).toFixed(1) : '未触及')
          if (d<10) {
            let found = false
            for (const h of [0,1,-1,2,-2]) {
              for (let angle=-90;angle<=90 && !found;angle+=10) {
                for (let r=1;r<=volume.reach+0.6;r+=0.1) {
                  const theta=angle*Math.PI/180
                  const probe={...target,p:{x:r*Math.sin(theta),y:h,z:r*Math.cos(theta)}}
                  if (lib.exports.meleeContact(attacker,probe,volume,0)) {
                    flags.add(h?'高度差可命中':'侧面可命中')
                    found = true
                    break
                  }
                }
              }
              if (found) break
            }
            if (!found) flags.add('前半区未命中')
          }
          if (/鞭/.test(g.name)) assert.equal(volume.kind, '鞭节', c.code)
          if ([45235,45425].includes(g.id)) assert.ok(d>=10 && /_sld/.test(strokes[j].bone), [c.code,d,strokes[j].bone])
          if (g.id===42152) assert.ok(d>=100 && d<=130, [c.code,d])
        }
        if (c.code === '2015')
          console.log(
            i + 1,
            k,
            v,
            contact,
            strokes.map((s) => s.bone),
            volumes.map((v) => v.reach.toFixed(2)),
          )
        cues += p.hits.length
        steps++
        rows.push([
          c.id,
          c.code,
          c.title,
          i + 1,
          g.id,
          g.name,
          k,
          v,
          clip.end,
          contact.join('/'),
          strokes.map((s) => s.bone).join('/'),
          volumes.map((v) => v.reach.toFixed(2)).join('/'),
          volumes.map((v) => Math.round((v.angle * 360) / Math.PI)).join('/'),
          [...new Set(volumes.map(v => v.pieces ? v.kind + '轨迹' : v.kind ? '锤链环扫' : '表内范围'))].join('/'),
          fronts.join('/'),delta.toFixed(4),w.effect?.id??'',w.effect?.label??'',w.effect?.source??'',
          [...flags].join('/'),g.power,g.range,g.factor,g.rounds,w.stagger,p.interval.toFixed(3),
          row.mobility,row.capacity,row.burn,
          (row.capacity/row.burn).toFixed(2),
        ])
      }
    }
    src.geometry.dispose()
    online.geometry.dispose()
  }
  fs.writeFileSync(
    'Melee-Review.csv',
    '\ufeff' +
      rows
        .map((row) => row.map((x) => '"' + String(x ?? '').replaceAll('"', '""') + '"').join(','))
        .join('\r\n'),
  )
  console.log({ forms: all.size, weapons, steps, cues, missing, fallback, maxError })
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
