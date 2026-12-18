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
  let data = {}
  async function atlas(id, rects, prepare) {
    const raw = Buffer.from(await pack.read('txrs\\' + id + '.txr'))
    const end = raw.indexOf(Buffer.from('0000000049454e44ae426082','hex'))
    const image = PNG.sync.read(raw.subarray(0, end+12))
    if (image.width !== 1024 || image.height !== (id === '1983' ? 512 : 1024)) throw Error('Unexpected atlas ' + id)
    prepare?.(image)
    for (const [label, [x,y,width,height]] of Object.entries(rects)) {
      const sprite = new PNG({width,height})
      if (label === 'digits') {
        for (let n = 0; n < 10; n++)
          PNG.bitblt(image, sprite, x + 70*n, y, 40, height, 40*n, 0)
      } else PNG.bitblt(image,sprite,x,y,width,height,0,0)
      if (prepare) {
        // Do not carry the atlas's color key into the transparent margin.
        for (let i = 0; i < sprite.data.length; i += 4)
          if (!sprite.data[i + 3]) sprite.data.fill(0, i, i + 3)
      }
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
  data = {}
  // Keep the source borders, translucent fills and dividers. Replace baked
  // labels and number wells with adjacent blank strips for localized text.
  await atlas('1275', {
    win: [40, 654, 346, 134],
    loss: [40, 812, 346, 134],
    draw: [39, 492, 475, 141],
    level: [553, 744, 443, 125],
    platform: [604, 890, 359, 95],
    digits: [25, 22, 400, 54],
    fill: [43, 180, 213, 14],
    statsFrame: [559, 245, 433, 206],
    pilotFrame: [35, 211, 462, 159],
  }, image => {
    function strip(x, end, y, bottom, src) {
      for (let row = y; row < bottom; row++) {
        for (let col = x; col < end; col++) {
          const offset = (row * image.width + src) * 4
          image.data.copy(image.data, (row * image.width + col) * 4, offset, offset + 4)
        }
      }
    }
    strip(591, 660, 255, 279, 666)
    for (const [a,b] of [[287,402],[406,430]]) {
      for (let row = a; row < b; row++) PNG.bitblt(image, image, 575, 284, 402, 1, 575, row)
    }
    strip(188, 477, 264, 290, 170)
    strip(90, 476, 301, 363, 80)
  })
  fs.writeFileSync('result-art.json', JSON.stringify(data, null, 2) + '\n')
}
run().catch(err=>{ console.error(err); process.exitCode=1 })
