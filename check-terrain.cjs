const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const path = require('node:path')
const es = require('esbuild')
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')

async function run() {
  const code = es.buildSync({
    stdin: {
      contents:
        "export {openOnline} from './web-parts.js'; export {stages,extraStages,loadStage} from './terrain.js'; export {arena} from './world.js'; export {arenaMotion,stageSurfaces} from './cover.js'; export {Vector3} from 'three'",
      resolveDir: process.cwd(),
    },
    globalName: 'maps',
    bundle: true,
    write: false,
  }).outputFiles[0].text
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage()
    await page.route('https://map.test/**', (r) => {
      const name = new URL(r.request().url()).pathname.slice(1)
      return r.fulfill(
        name ? { path: path.join(dist, name) } : { body: '<body></body>', contentType: 'text/html' },
      )
    })
    await page.goto('https://map.test/')
    await page.addScriptTag({ content: code })
    const results = await page.evaluate(async () => {
      const { openOnline, stages, extraStages, loadStage, arena, arenaMotion, stageSurfaces, Vector3 } = maps
      const pack = await openOnline()
      const rows = []
      for (const map of [0, 1, ...stages, ...extraStages]) {
        if (map.id) await pack.preload('map_' + map.id)
        const world = map.id ? await loadStage(pack, map) : arena(map)
        const bounds = (world.bounds || [22.93, 22.93]).map((n) => n * 2.5)
        const { floor: ground, ceiling, sky } = stageSurfaces(world, 2.5)
        const blocks = world.blocks.map(({ x, z, w, d, h }) => ({
          x: x * 2.5,
          z: z * 2.5,
          w: w * 2.5,
          d: d * 2.5,
          h: h * 2.5,
        }))
        const motion = arenaMotion(blocks, bounds, ground, ceiling)

        const floors = [],
          row = {
            id: map.id || String(map),
            name: map.name || '',
            boxes: blocks.length,
            open: 0,
            test: 0,
            stuck: 0,
            clearance: 0,
          }
        for (let ix = -20; ix <= 20; ix++)
          for (let iz = -20; iz <= 20; iz++) {
            const u = (ix * (bounds[0] - 5)) / 20,
              v = (iz * (bounds[1] - 5)) / 20,
              y = ground(u, v)
            floors.push(y)
            if (y - ground(u, v, y - 0.5) > 2.5) row.clearance++
            if (!motion.clear(u, v, y, 0.541, 1.768)) continue
            row.open++
            const sign = ix > 0 ? -1 : 1
            const h = Array.from({ length: 13 }, (_, i) => ground(u + sign * i * 0.25, v))
            if (h.some((k, i) => i && Math.abs(k - h[i - 1]) > 0.35)) continue
            if (h.some((k, i) => !motion.clear(u + sign * i * 0.25, v, k, 0.541, 1.768))) continue
            row.test++
            const a = { p: new Vector3(u, y, v), size: 0.52, ground: true, speed: new Vector3() }
            for (let j = 0; j < 15; j++) {
              a.speed.set(sign * 6, 0, 0)
              a.p.y = motion.move(a, 1 / 30)
            }
            if (Math.abs(a.p.x - u) < 2.9) {
              row.stuck++
              ;(row.failures ??= []).push({ u, v, y, x: a.p.x, px: a.p.y, h })
            }
          }
        // Walk the actual previously blocked seams without prefiltering
        // the route through the collision routines under test.
        const lanes = {
          '0027': [
            [-87.125, -102.5],
            [-30.75, 10.25],
          ],
          '0280': [[-102.5, -71.75]],
        }
        for (const [u, v] of lanes[map.id] || [])
          for (const fps of [15, 30, 60, 120]) {
            const a = {
              p: new Vector3(u, ground(u, v), v),
              size: 0.52,
              ground: true,
              speed: new Vector3(3, 0, 0),
            }
            for (let i = 0; i < fps; i++) a.p.y = motion.move(a, 1 / fps)
            if (Math.abs(a.p.x - u - 3) > 0.01) throw Error('blocked slope ' + [map.id, u, v, fps, a.p.x])
          }
        floors.sort((a, b) => a - b)
        const max = Math.max(...floors, ...blocks.map((b) => b.h))
        Object.assign(row, { min: floors[0], median: floors[840], high: floors[1650], max, ceiling: sky })
        rows.push(row)
        world.scene.clear()
      }
      return rows
    })
    console.table(
      results.map((r) =>
        Object.fromEntries(
          Object.entries(r)
            .filter(([k]) => k !== 'failures')
            .map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(2) : v]),
        ),
      ),
    )
    assert.equal(results.length, 19)
    for (const r of results) {
      assert.ok(r.ceiling >= r.max + 10, r.id + ' height')
      assert.ok(r.test > 900 && r.stuck === 0, r.id + ' walkable lanes')
    }
    require('node:fs').writeFileSync('test-visual/map-traversal.json', JSON.stringify(results, null, 2))
  } finally {
    await browser.close()
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
