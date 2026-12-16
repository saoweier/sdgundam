const fs = require('fs'),
  es = require('esbuild')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      contents:
        "export {model,openPack,animation} from './pack.js';export {readCatalog,tune,weaponSpec} from './catalog.js';export {compatible} from './roster.js'",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
  }).outputFiles[0].text,
)(mod)
const { model, animation, openPack, readCatalog, tune, weaponSpec, compatible } = mod.exports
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
  const roster = compatible(pack)
    .map((id) => pack.catalog.get(id))
    .filter(Boolean)

  const refs = new Map(),
    ids = new Set(),
    paths = new Set()
  const add = (category, path) => {
    if (!path) return
    if (!refs.has(path)) refs.set(path, new Set())
    refs.get(path).add(category)
  }
  for (const c of roster) {
    for (const g of c.gear) {
      add('trace', g?.trace)
      add('impact', g?.hit)
    }
    for (const p of c.passives) {
      ids.add(p.id)
      if (p.effect) paths.add(p.effect)
      add('skill', p.effect)
    }
    const obj = model(await pack.read('mdrs\\' + c.code + '.mod'))
    for (const [key, e] of obj.events) {
      const name = /^boost/.test(key)
        ? 'boost'
        : /^(atk0_|atk00)/.test(key)
          ? 'finisher'
          : /^(atk|btk|ctk)/.test(key)
            ? 'shot'
            : key.split('_')[0]
      for (const l of [...e.lights, ...e.jets]) add(name, l.path)
    }
    obj.geometry.dispose()
  }
  const report = ['ZFX,用途,TXR,MOD'],
    textures = new Set(),
    unavailable = []
  for (const [path, tags] of refs) {
    try {
      const b = await pack.read(path)
      const str = Buffer.from(b).toString('latin1')
      const files = (ext) => [
        ...new Set(
          [...str.matchAll(/([a-zA-Z0-9_-]{1,25}\.(txr|mod))\x00/gi)]
            .map((match) => match[1].toLowerCase())
            .filter((n) => n.endsWith(ext)),
        ),
      ]
      const imgs = files('txr')
      imgs.forEach((i) => textures.add(i))
      report.push([path, [...tags].join('|'), imgs.join('|'), files('mod').join('|')].join(','))
    } catch {
      unavailable.push(path)
      report.push([path, '无法读取', '', ''].join(','))
    }
  }
  console.log({
    total: roster.length,
    skills: ids.size,
    paths: paths.size,
    refs: refs.size,
    textures: textures.size,
    unavailable: unavailable.length,
  })
  fs.writeFileSync('Effect-References.csv', '\ufeff' + report.join('\r\n'))
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
