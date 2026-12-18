// Extract just the combat sprites from the supplied client pack.
const fs = require('node:fs')
const path = require('node:path')
const { PNG } = require('pngjs')
const es = require('esbuild')
const mod = {}
new Function('module', es.buildSync({
  entryPoints: ['pack.js'], bundle: true, format: 'cjs', platform: 'node', write: false,
}).outputFiles[0].text)(mod)

async function run() {
  const files = await Promise.all(['GPackData.zdx', 'GPackData.zpk'].map(async name => {
    const file = await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM', name))
    return Object.assign(file, { name })
  }))
  const pack = await mod.exports.openPack(files)
  const data = {}
  async function atlas(id, rects) {
    const raw = Buffer.from(await pack.read('txrs\\' + id + '.txr'))
    const end = raw.indexOf(Buffer.from('0000000049454e44ae426082','hex'))
    const image = PNG.sync.read(raw.subarray(0, end+12))
    if (image.width !== 1024 || image.height !== (id === '1983' ? 512 : 1024)) throw Error('Unexpected atlas ' + id)
    for (const [label, [x,y,width,height]] of Object.entries(rects)) {
      const sprite = new PNG({width,height})
      PNG.bitblt(image,sprite,x,y,width,height,0,0)
      const bytes = PNG.sync.write(sprite)
      data[label] = 'data:image/png;base64,' + bytes.toString('base64')
    }
  }
  await atlas('1983', {
    sight: [2,0,260,260],
    aiming: [264,6,208,208],
  })
  await atlas('1536', {
    flag: [409,26,277,172],
  })
  await atlas('1296', { health: [17,761,191,50] })
  fs.writeFileSync('reticles.json',JSON.stringify(data,null,2)+'\n')
}
run().catch(err=>{ console.error(err); process.exitCode=1 })
