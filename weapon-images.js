// The HUD texture at offset 1233 is a transparent 128 × 64 mask.
// The second texture at 1293 includes team-colored backgrounds.
const sources = new WeakMap()

// 24451.txr uses an uncompressed 32-bit TGA, unlike the PNGs in the same table.
export function tgaPixels(b) {
  const view = new DataView(b.buffer, b.byteOffset, b.length)
  const start = 18 + b[0]
  if (b[1] || b[2] !== 2 || b[16] !== 32 || view.getUint16(12, true) !== 128 ||
      view.getUint16(14, true) !== 64 || b.length < start + 128 * 64 * 4)
    throw Error('不支持的武器图标格式')
  const rgba = new Uint8ClampedArray(128 * 64 * 4)
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 128; x++) {
      const p = start + ((b[17] & 32 ? y : 63 - y) * 128 + (b[17] & 16 ? 127 - x : x)) * 4
      const out = (y * 128 + x) * 4
      rgba[out] = b[p + 2]
      rgba[out + 1] = b[p + 1]
      rgba[out + 2] = b[p]
      rgba[out + 3] = b[p + 3]
    }
  }
  return rgba
}

async function decode(b) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (b[0] === 137) {
    const image = await createImageBitmap(new Blob([b], { type: 'image/png' }))
    ctx.drawImage(image, 0, 0)
    image.close()
  } else ctx.putImageData(new ImageData(tgaPixels(b), 128, 64), 0, 0)
  // Trim only empty pixels. The original padding varies considerably by weapon.
  const { data } = ctx.getImageData(0, 0, 128, 64)
  let left = 128, top = 64, right = 0, bottom = 0
  for (let i = 0; i < 128 * 64; i++) {
    if (!data[i * 4 + 3]) continue
    const x = i % 128, y = i >> 7
    left = Math.min(left, x)
    top = Math.min(top, y)
    right = Math.max(right, x + 1)
    bottom = Math.max(bottom, y + 1)
  }
  if (left >= right || top >= bottom) throw Error('空白武器图标')
  return createImageBitmap(canvas, left, top, right - left, bottom - top)
}

export function bindWeaponImages(pack) {
  const cache = new Map()
  function load(path) {
    if (!cache.has(path)) {
      const pending = pack.read(path).then(decode)
      cache.set(path, pending)
      pending.catch(() => cache.delete(path))
    }
    return cache.get(path)
  }
  for (const card of pack.catalog.byId.values())
    for (const g of card.gear)
      if (/^txrs\\[\w-]+\.txr$/.test(g?.iconPath)) sources.set(g, load)
}

export async function showWeaponImage(el, g) {
  const load = sources.get(g)
  if (!load) return
  const placeholder = el.firstChild
  try {
    const image = await load(g.iconPath)
    // A swap can reuse a slot (even the same weapon category) during decoding.
    if (el.firstChild !== placeholder) return
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    canvas.dataset.texture = g.iconPath.slice(5, -4)
    canvas.dataset.weaponId = g.id
    canvas.setAttribute('aria-hidden', 'true')
    canvas.getContext('2d').drawImage(image, 0, 0)
    el.replaceChildren(canvas)
  } catch {
    // Keep the category symbol for incomplete or older packs.
  }
}
