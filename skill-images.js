// 0253.gdt's badge is a zero-based frame, including frame 0 (boost).
// The sprite supplies the UVs. Never sample gutters or derive a tile from skill ID.
export async function skillFrames(pack) {
  const bytes = await pack.read('sprs\\0594.spr')
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const uint = (i) => view.getUint32(i, true)
  const count = uint(4)
  if (uint(0) !== 11000 || count > 4096 || 8 + count * 172 > bytes.length)
    throw Error('不支持的技能图标索引')
  const decoder = new TextDecoder('utf-16le')
  return Array.from({ length: count }, (_, i) => {
    const p = 8 + i * 172
    const texture = decoder.decode(bytes.subarray(p + 44, p + 108)).split('\0')[0].toLowerCase()
    const uv = [12, 16, 20, 24].map((k) => view.getFloat32(p + k, true))
    if (uint(p + 4) !== 48 || uint(p + 8) !== 48 || !/^txrs\\[\w-]+\.txr$/.test(texture)) return null
    return { texture, uv }
  })
}

export function skillRect(frame, image) {
  const { width, height } = image
  const [x, y, right, bottom] = frame.uv.map((n, i) => Math.round(n * (i % 2 ? height : width)))
  if (!(x >= 0 && y >= 0 && right <= width && bottom <= height && right - x === 48 && bottom - y === 48))
    throw Error('技能图标帧超出贴图范围')
  return [x, y, 48, 48]
}

const sources = new WeakMap()
export function bindSkillImages(pack) {
  // Share decoded atlases only within this pack, even after a local re-import.
  const bitmaps = new Map()
  let frames
  async function image(badge) {
    const frame = pack.online ? null : (await (frames ??= skillFrames(pack)))[badge]
    if (!pack.online && !frame) throw Error('未找到技能图标帧')
    const path = frame ? frame.texture : 'skills/' + badge + '.png'
    if (!bitmaps.has(path)) {
      const decode = pack.read(path).then((b) => createImageBitmap(new Blob([b], { type: 'image/png' })))
      bitmaps.set(path, decode)
      decode.catch(() => bitmaps.delete(path))
    }
    const bitmap = await bitmaps.get(path)
    const rect = frame ? skillRect(frame, bitmap) : [0, 0, 48, 48]
    return { bitmap, rect }
  }
  for (const card of pack.catalog.byId.values())
    for (const s of card.passives) if (Number.isInteger(s.badge) && s.badge >= 0) sources.set(s, image)
}

export async function showSkillImage(el, skill) {
  const source = sources.get(skill)
  if (!source) return
  const placeholder = el.firstChild
  try {
    const { bitmap, rect } = await source(skill.badge)
    if (el.firstChild !== placeholder) return
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 48
    canvas.setAttribute('aria-hidden', 'true')
    canvas.dataset.badge = skill.badge
    canvas.getContext('2d').drawImage(bitmap, ...rect, 0, 0, 48, 48)
    el.replaceChildren(canvas)
  } catch {
    // Older packs and failed downloads keep the already rendered category glyph.
  }
}
