const fs = require('fs'),
  es = require('esbuild')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      contents: "export {model,openPack,animation} from './pack.js';export {readCatalog} from './catalog.js'",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
  }).outputFiles[0].text,
)(mod)
const { model, openPack, animation, readCatalog } = mod.exports
async function run() {
  const files = await Promise.all(
    ['GPackData.zdx', 'GPackData.zpk'].map(async (name) => {
      const b = await fs.openAsBlob((process.env.ORBIT_PACK || 'D:/CEM') + '/' + name)
      b.name = name
      return b
    }),
  )
  const pack = await openPack(files)
  const cards = await readCatalog(pack),
    ok = []
  console.log('cards', cards.size, cards.get('fszy1'))
  for (const [name, c] of [...cards].reverse()) {
    if (c.passives.length !== 2 || !c.gear.every(Boolean)) continue
    let obj
    try {
      obj = model(await pack.read('mdrs\\' + name + '.mod'))
      if (
        !['wait_01', 'run_forward', 'atk02_stay', 'atk03_stay', 'atk01_stay01', 'atk0_stay01'].every((k) =>
          obj.refs.has(k),
        )
      )
        continue
      for (const f of new Set(obj.materials.map((m) => m.path).filter(Boolean))) {
        const b = await pack.read(f)
        if (![137, 255, 66, 68].includes(b[0])) throw Error('texture')
      }
      for (const [k, f] of obj.refs) {
        if (['wait_01', 'run_forward', 'atk02_stay', 'atk03_stay', 'atk01_stay01', 'atk0_stay01'].includes(k))
          animation(await pack.read(f), obj.nodes)
      }
      ok.push(name)
    } catch {
    } finally {
      obj?.geometry.dispose()
    }
  }
  fs.mkdirSync('test-visual', { recursive: true })
  fs.writeFileSync('test-visual/roster-check.json', JSON.stringify(ok))
  console.log('compatible', ok.length)
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
