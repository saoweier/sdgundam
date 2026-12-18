const fs = require('fs'),
  es = require('esbuild')
const mod = {}
new Function(
  'module',
  es.buildSync({
    stdin: {
      contents:
        "export {skillInfo} from './skill-ui.js';export {openPack} from './pack.js';export {checked} from './compatible.js'; export {readCatalog,modifiers} from './catalog.js'",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
  }).outputFiles[0].text,
)(mod)
const assert = require('node:assert/strict')
const { checked, openPack, readCatalog, modifiers } = mod.exports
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
  const pilots = new Set([
    ...checked,
    ...'fszy1 fengling1 kexi1 mina1 del1 pyzaku1 byl2 wmntd1 bbts1 vidar1 gutie1 meisa1 baixue1 shandian1 ij21'.split(
      ' ',
    ),
  ])
  const perks = new Map()
  const numeric = (m) => JSON.stringify({ ...m, active: [] })
  for (const code of pilots) {
    const card = cards.get(code)
    assert.equal(card.passives.length, 2, code)
    for (const p of card.passives) perks.set(p.id, p)
    assert.equal(modifiers(card, 1, 0).active.length, 0, code)
    assert.equal(modifiers(card, 1, 100, true, 2).active.length, 0, code)
    assert.deepEqual(modifiers(card, 1, 100, true, 3).active, card.passives.slice(0, 1), code)
    assert.deepEqual(modifiers(card, 1, 100, true, 4).active, card.passives, code)
    for (const [i, p] of card.passives.entries()) {
      if (p.id === 70020) {
        assert.ok(modifiers(card, 1, 0, true).active.includes(p))
        continue
      }
      const gate = ((i + 1) * 100) / 3
      assert.ok(!modifiers(card, 1, gate - 0.001, true).active.includes(p), code)
      assert.ok(modifiers(card, 1, gate, true).active.includes(p), code)
      if (p.hp < 100) assert.ok(!modifiers(card, card.hp, 100, true).active.includes(p), code)
    }
  }
  console.log(pilots.size, perks.size)
  const icons = new Set()
  for (const s of perks.values()) {
    const info = mod.exports.skillInfo(s)
    assert.ok(info.text && !/NaN|undefined/.test(info.text), s.name)
    icons.add(info.icon)
    const get = (hp) => modifiers({ hp: 100, defense: 130, passives: [s] }, hp, 100, true)
    assert.notEqual(numeric(get(s.hp)), numeric(modifiers()), s.name)
    assert.equal(get(s.hp + 1).active.length, 0, s.name)
  }
  console.log('skill glyphs', icons.size)
  assert.ok(icons.size >= 8)
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
