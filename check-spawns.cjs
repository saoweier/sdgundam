const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const path = require('node:path')
const es = require('esbuild')
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')

async function run() {
  const code = es.buildSync({
    stdin: {
      contents: "export {openOnline} from './web-parts.js'; export {stages,extraStages,loadStage} from './terrain.js'; export {arena} from './world.js'; export {arenaMotion,edgeSpawn} from './cover.js'; export {chaseCamera} from './follow.js'; export {Vector3} from 'three'",
      resolveDir: process.cwd(),
    },
    globalName: 'maps', bundle: true, write: false,
  }).outputFiles[0].text
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const page = await browser.newPage()
    await page.route('https://map.test/**', r => {
      const name = new URL(r.request().url()).pathname.slice(1)
      return r.fulfill(name ? {path:path.join(dist, name)} : {body:'<body></body>',contentType:'text/html'})
    })
    await page.goto('https://map.test/')
    await page.addScriptTag({content:code})
    const results = await page.evaluate(async () => {
      const {openOnline, stages, extraStages, loadStage, arena, arenaMotion, edgeSpawn, chaseCamera, Vector3} = maps
      const pack = await openOnline()
      const rows = []
      for (const map of [0,1,...stages,...extraStages]) {
        if (map.id) await pack.preload('map_' + map.id)
        const world = map.id ? await loadStage(pack,map) : arena(map)
        const bounds = (world.bounds || [22.93,22.93]).map(n => n * 2.5)
        const ground = (x,z) => (world.groundAt?.(x/2.5,z/2.5) ?? 0) * 2.5
        const blocks = world.blocks.map(({x,z,w,d,h}) => ({x:x*2.5,z:z*2.5,w:w*2.5,d:d*2.5,h:h*2.5}))
        const motion = arenaMotion(blocks,bounds,ground)
        const {x,z} = edgeSpawn(bounds, ground, motion.clear)
        const row = {id:map.id || String(map), depth:bounds[1], x,z, gap:2*Math.hypot(x,z), camera:1, walk:8}
        for (const sign of [1,-1]) {
          const p = new Vector3(sign*x,ground(sign*x,sign*z),sign*z)
          const front = p.clone().setY(0).normalize().negate()
          const camera = {position:p.clone().addScaledVector(front,-6.27).add(new Vector3(-1.23*front.z,3,1.23*front.x))}
          row.camera = Math.min(row.camera,chaseCamera(blocks,ground).move(camera,p.clone().add(new Vector3(0,1,0)),1/60))
          for (const radius of [0.42,0.99]) {
            const actor = {p:p.clone(),ground:true,speed:front.clone().multiplyScalar(6),model:{body:{radius}}}
            motion.recover(actor)
            if (actor.p.distanceTo(p)>0.001) throw Error('Spawn intersects cover '+row.id)
            for (let n=0;n<80;n++) actor.p.y = motion.move(actor,1/60)
            row.walk = Math.min(row.walk,actor.p.sub(p).dot(front))
          }
        }
        rows.push(row)
        world.scene.clear()
      }
      return rows
    })
    console.table(results.map(r => Object.fromEntries(Object.entries(r).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(2):v]))))
    assert.equal(results.length,19)
    for (const r of results) {
      assert.ok(r.z >= 0.75*r.depth && r.camera>0.9 && r.walk>7.8,JSON.stringify(r))
    }
  } finally { await browser.close() }
}
run().catch(e=>{console.error(e);process.exitCode=1})
