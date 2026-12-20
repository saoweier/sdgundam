const fs = require('node:fs'),
  assert = require('node:assert/strict'),
  es = require('esbuild'),
  path = require('node:path')
const dir = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      resolveDir: process.cwd(),
      contents:
        "export {weaponSockets} from './sockets.js';export {model,animation} from './pack.js';export {openOnline} from './web-parts.js';export {applyReference} from './reference.js';export {createRack,spend,tickRack} from './catalog.js';export {swingTime,aimShot,canAim} from './timing.js'",
    },
    platform: 'node',
    format: 'cjs',
    bundle: true,
    write: false,
  }).outputFiles[0].text,
)(mod)
const {
  model,
  animation,
  openOnline,
  applyReference,
  createRack,
  swingTime,
  aimShot,
  canAim,
  spend,
  tickRack,
} = mod.exports
global.fetch = async (name) => new Response(fs.readFileSync(path.resolve(dir, name)))
;(async () => {
  const pack = await openOnline()
  applyReference(pack.catalog)
  const rows = [],
    samples = {}
  // Two unit IDs use the same model code with different loadouts.
  const all = [...pack.catalog.byId.values()]
  let markers = 0,
    swings = 0,
    ranged = 0,
    single = 0
  const rifles = []
  const emitters = { event: 0, fallback: 0, estimated: 0 }
  let chained = 0, paid = 0, contacts = 0, moving = 0, airborne = 0
  for (const c of all) {
    const code = c.code
    const raw = await pack.read('mdrs\\' + code + '.mod')
    const { geometry, nodes, refs, events } = model(raw)
    geometry.dispose()
    const clips = new Map()
    for (const [key, file] of refs) {
      if (!/tk\d+_/.test(key) || (!key.includes('stay') && !key.includes('dash03'))) continue
      try {
        const { end } = animation(await pack.read(file), nodes)
        clips.set(key, { end })
      } catch {}
    }
    const sockets = mod.exports.weaponSockets(new Set(nodes.map(n => n.name)))
    const rack = createRack(c, { card: c, clips, fx: { events } })
    for (const [slot, w] of rack.entries()) {
      const g = c.gear[slot]
      if (!g || w.utility) continue
      if (!w.melee) {
        ranged++
        const key = w.sequence[0].key
        const event = events.get(key)
        const frame = event?.fire[0] ?? event?.lights[0]?.frame ?? 0
        if (sockets.find(event, frame).length) emitters.event++
        else if (sockets.fallback(g)) emitters.fallback++
        else emitters.estimated++
        if (key?.endsWith('_stay')) {
          if (refs.has(key.replace(/_stay$/, '_run_forward'))) moving++
          if (refs.has(key.replace(/_stay$/, '_jump'))) airborne++
        }
      } else if (w.sequence.length > 1) {
        chained++
        if (w.cap === 1) paid++
        assert.equal(new Set(w.sequence.map(p => p.key)).size, w.sequence.length)
      }
      for (const [n, p] of w.sequence.entries()) {
        const label = [code, slot + 1, n + 1]
        const immediate = w.melee && w.cap > 0 && !(w.continuousSpin && n > 0)
        assert.ok((immediate ? p.first === 0 : p.first > 0) && p.first < p.duration && p.cancel > 0 && p.interval > 0, label.toString())
        if (w.melee) {
          swings++
          contacts += p.hits.length
          if (p.marker) markers++
          assert.ok(p.cancel >= p.first && p.cancel <= p.duration && p.duration <= p.interval)
          const fast = swingTime(w, n, 1.25)
          assert.ok(fast.duration < p.duration && fast.cancel < p.cancel)
          assert.ok(
            p.hits.every((v, j) => (j === 0 && immediate ? v === 0 : v > 0) && v <= p.duration && (!j || v > p.hits[j - 1])),
            label.toString(),
          )
        } else if (p.shots) {
          assert.ok(p.shots.every((t,j) => t > 0 && t < p.duration && (!j || t > p.shots[j-1])), label.join())
          assert.ok(Math.abs(p.interval-p.duration-g.intervalFrames/60)<1e-7)
        } else if (p.single) {
          single++
          assert.ok(p.first + p.cancel <= p.duration + 1e-7)
          const ticks = g.intervalFrames > 600 ? 0 : g.intervalFrames
          assert.ok(Math.abs(p.interval - p.duration - ticks / 60) < 1e-7)
          if (g.type === 3 && g.name.includes('光束步枪') && g.rounds > 1 && g.stagger < 1000)
            rifles.push(p.interval)
        } else if (g.intervalFrames >= 3 && g.intervalFrames <= 600)
          assert.equal(p.interval, g.intervalFrames / 60)
        rows.push([
          ...label,
          g.id,
          w.melee ? 'melee' : 'ranged',
          'local',
          +g.factor.toFixed(3),
          g.intervalFrames,
          p.key || 'fallback',
          p.marker ?? '',
          ...[p.first, p.cancel, p.interval].map((v) => Math.round(1000 * v)),
          p.shots?.map(t => Math.round(60*t)).join('/') || '',
          c.id,
        ])
      }
    }
    if (['fszy1', 'fengling1', 'kexi1', 'baixue1', 'fszy2', 'meisa1'].includes(code)) samples[code] = rack
  }
  const csv =
    'code,slot,step,weapon_id,kind,stats,attack_speed,interval_ticks,clip,recovery_marker,first_ms,cancel_ms_from_start_melee_or_after_shot_ranged,interval_ms,burst_ticks,unit_id\n' +
    rows.map((row) => row.join(',')).join('\n') +
    '\n'
  fs.writeFileSync('Timing-Validation.csv', csv)
  assert.equal(pack.names.length, 473)
  rifles.sort((a,b) => a - b)
  const middle = Math.floor(rifles.length / 2)
  console.log({
    models: pack.catalog.size, cards: all.length, emitters, moving, airborne, chained, paid, contacts,
    swings,
    markers,
    ranged,
    single,
    rifles: rifles.length,
    rifleMedian: (rifles[middle] + rifles[rifles.length - 1 - middle]) / 2,
    missing: rows.filter((x) => x[8] === 'fallback').length,
  })
  console.log(
    rows
      .filter((x) => x[2] === 1 && samples[x[0]])
      .map((r) => r.join(' '))
      .join('\n'),
  )
  assert.notEqual(samples.fszy1[0].delay, samples.kexi1[0].delay)
  assert.ok(rifles.length > 100)
  assert.equal(samples.fszy1[1].sequence[0].first, 13 / 60)
  assert.equal(Math.round(samples.kexi1[1].delay * 60), 55)
  assert.equal(Math.round(samples.fszy2[0].delay * 60), 61)
  assert.deepEqual(samples.meisa1[2].sequence[0].shots.map(t => Math.round(t*60)), [4,7,11,14,18])
  for (const [slot, ticks] of [
    [1, 60],
    [2, 76],
  ]) {
    const a = { rack: samples.fszy1, mods: { rate: 1, reload: [1, 1, 1] }, action: {}, cd: 0, windup: null }
    const w = a.rack[slot]
    const fires = []
    for (let f = 0; f < 240 && fires.length < 3; f++) {
      const dt = 1 / 60
      tickRack(a, dt)
      a.cd = Math.max(0, a.cd - dt)
      if (canAim(w, a.mods.rate) && a.cd <= 1e-7 && aimShot(a, slot, f * dt)) {
        spend(w, 1, w.delay, true)
        fires.push(f)
      }
      a.heldFire = true
    }
    assert.equal(fires.length, 3)
    assert.equal(fires[1] - fires[0], ticks)
    assert.equal(fires[2] - fires[1], ticks)
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
