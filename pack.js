import { startingCard } from './catalog.js'
import { readEvents, loadFX } from './fxpack.js'
import * as T from 'three'
const limit = 32 * 1024 * 1024
function check(value, message = '此文件格式暂不支持') {
  if (!value) throw Error(message)
}
function reader(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.length)
  const u = (i) => v.getUint32(i, true),
    half = (i) => v.getUint16(i, true)
  function name(i, bytes = 256) {
    let s = ''
    for (let end = i + bytes; i < end && half(i); i += 2) s += String.fromCharCode(half(i))
    return s.toLowerCase()
  }
  function floats(i, n) {
    const a = new Float32Array(b.slice(i, i + 4 * n).buffer)
    check(a.length === n && a.every(Number.isFinite))
    return a
  }
  return { v, u, half, name, floats }
}
// ZDX points to linked blocks with 512 bytes of data and an 8-byte header.
export async function openPack(files) {
  const find = (ext) => Array.from(files).find((f) => f.name.toLowerCase().endsWith(ext))
  const index = find('.zdx'),
    data = find('.zpk')
  check(index && data, '请同时选择 .zdx 索引和 .zpk 数据文件')
  check(index.size <= limit, '索引文件过大')
  const b = new Uint8Array(await index.arrayBuffer()),
    { u } = reader(b),
    entries = new Map()
  for (let p = 24; p + 38 <= b.length; ) {
    const start = p
    while (p + 38 <= b.length && b[p + 1] === 0 && b[p] >= 128 && b[p] !== 170) p += 2
    if (
      p + 38 <= b.length &&
      p - start >= 8 &&
      p - start < 512 &&
      b[p] === 170 &&
      !b[p + 1] &&
      Math.ceil(u(p + 2) / 512) === u(p + 10)
    ) {
      let path = ''
      for (let i = start; i < p; i += 2) path += String.fromCharCode(b[i] ^ 170)
      entries.set(path.toLowerCase(), [u(p + 6), u(p + 2)])
      p += 38
    } else p = p - start > 512 ? p : start + 1
  }
  const names = [...entries.keys()]
    .filter((s) => /^mdrs\\[a-z0-9_][a-z0-9_.-]*\.mod$/.test(s))
    .map((x) => x.slice(5, -4))
    .sort()
  check(names.length, '没有找到可读取的 MOD 索引')
  async function read(path) {
    const [block, length] = entries.get(path) || []
    check(length && length <= limit, '无法读取 ' + path)
    const output = new Uint8Array(length)
    let next = block,
      follow = 0
    for (let pos = 0; pos < length; ) {
      const first = next,
        count = Math.ceil((length - pos) / 512)
      check(first * 520 < data.size && ++follow <= 120, '数据块不完整')
      const bytes = new Uint8Array(await data.slice(first * 520, (first + count) * 520).arrayBuffer())
      const view = new DataView(bytes.buffer)
      for (let i = 0; i < count && next === first + i; i++) {
        const n = Math.min(512, length - pos),
          start = i * 520
        check(start + 8 + n <= bytes.length, '请确认资源包完整')
        next = view.getUint32(start, true)
        output.set(bytes.subarray(start + 8, start + 8 + n), pos)
        pos += n
      }
    }
    if (String.fromCharCode(...output.subarray(0, 8)) !== 'ZOAGZIP1') return output
    const size = reader(output).u(8)
    check(size > 0 && size <= limit)
    check(globalThis.DecompressionStream, '请使用新版 Chrome 或 Edge 浏览器')
    const stream = new Blob([output.subarray(12)])
      .stream()
      .pipeThrough(new DecompressionStream('gzip'))
      .getReader()
    const raw = new Uint8Array(size)
    let p = 0
    for (;;) {
      const { done, value } = await stream.read()
      if (done) break
      check(p + value.length <= size)
      raw.set(value, p)
      p += value.length
    }
    check(p === size, '解压长度不一致')
    return raw
  }
  return { names, read }
}
export function model(b, scenery = false) {
  const { v, u, half, name, floats } = reader(b)
  check(u(4) === 0x414f5a && b[8] === 5, '仅支持 ZOA v5 刚性机体')
  const nm = u(9),
    nn = u(13)
  check(nm <= 128 && nn > 0 && nn <= 600)
  const materials = [],
    nodes = [],
    indices = [],
    verts = [],
    normals = [],
    uv = [],
    skin = [],
    weights = []
  const extraNames = u(17)
  check(extraNames <= 600)
  let p = 25 + (nn + extraNames) * 256
  const color = (i) => new T.Color().setRGB(...floats(i, 3), T.SRGBColorSpace)
  for (let i = 0; i < nm; i++, p += 580) {
    materials.push({ color: color(p), emissive: color(p + 48), path: name(p + 68) })
    indices.push([])
  }
  const a = new T.Vector3(),
    x = new T.Vector3(),
    y = new T.Vector3(),
    z = new T.Vector3()
  for (let i = 0; i < nn; i++) {
    const mode = half(p),
      parent = v.getInt32(p + 246, true)
    check(scenery || (u(p + 242) === i && parent < i))
    const rest = new T.Object3D()
    new T.Matrix4().fromArray(floats(p + 10, 16)).decompose(rest.position, rest.quaternion, rest.scale)
    // Zero-scale hidden props have no decomposable rotation.
    if (!Number.isFinite(rest.quaternion.lengthSq())) rest.quaternion.identity()
    nodes.push({
      name: name(25 + i * 256),
      parent,
      rest,
      matrix: scenery ? new T.Matrix4().fromArray(floats(p + 114, 16)) : null,
    })
    p += 274
    if (mode === 5 || mode === 3) continue
    if (mode === 257 && u(p + 8) === 0 && u(p + 12) === 0) {
      // Position/normal-only helpers, no draw groups. Keep the bone.
      p += 16 + 24 * u(p) + 6 * u(p + 4)
      check(p <= b.length)
      continue
    }
    check(mode === 513, '该模型使用了其他网格格式')
    const nv = u(p),
      nf = u(p + 4),
      ng = u(p + 8),
      base = verts.length / 3
    check(!u(p + 12) && base + nv <= 400000 && nf < 250000 && ng < 256)
    p += 16
    const vertex = floats(p, nv * 8)
    for (let j = 0; j < vertex.length; j += 8) {
      verts.push(vertex[j], vertex[j + 1], vertex[j + 2])
      normals.push(vertex[j + 3], vertex[j + 4], vertex[j + 5])
      uv.push(vertex[j + 6], vertex[j + 7])
      skin.push(i, 0, 0, 0)
      weights.push(1, 0, 0, 0)
    }
    p += nv * 32
    const faces = new Uint16Array(b.slice(p, p + nf * 6).buffer)
    p += nf * 6
    let covered = 0
    for (let j = 0; j < ng; j++, p += 12) {
      const first = u(p),
        count = u(p + 4) * 3,
        out = indices[u(p + 8)]
      covered += count
      check(first + count <= faces.length && covered <= nf * 3 && out)
      for (let k = first; k < first + count; k += 3) {
        const l = faces[k],
          m = faces[k + 1],
          r = faces[k + 2]
        check(Math.max(l, m, r) < nv)
        a.fromArray(vertex, l * 8)
        x.fromArray(vertex, m * 8).sub(a)
        y.fromArray(vertex, r * 8).sub(a)
        const flip = x.cross(y).dot(z.fromArray(vertex, l * 8 + 3)) < 0
        out.push(base + l, base + (flip ? r : m), base + (flip ? m : r))
      }
    }
    check(covered === nf * 3)
  }
  const events = new Map(),
    r = reader(b)
  const refs = new Map()
  for (let i = Math.max(p, 128); i + 128 <= b.length; i++) {
    if ((b[i] | 32) !== 97 || b[i + 1] || (b[i + 2] | 32) !== 110) continue
    const path = name(i, 128),
      tag = name(i - 128, 128)
    if (/^anrs\\[\w.-]+\.ani$/.test(path) && /^[\w.-]+$/.test(tag)) {
      refs.set(tag, path)
      if (!scenery) events.set(tag, readEvents(b, i - 128, r))
    }
  }
  if (!scenery) check(refs.has('wait_01') && refs.size <= 220, '未找到人形待机动作，请选择其他 MOD')
  const geometry = new T.BufferGeometry()
  for (const [key, values, size] of [
    ['position', verts, 3],
    ['normal', normals, 3],
    ['uv', uv, 2],
    ['skinWeight', weights, 4],
  ])
    geometry.setAttribute(key, new T.Float32BufferAttribute(values, size))
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(skin, 4))
  let start = 0
  indices.forEach((list, i) => {
    if (list.length) geometry.addGroup(start, list.length, i)
    start += list.length
  })
  check(start > 0)
  geometry.setIndex(indices.flat())
  return { geometry, materials, nodes, refs, events }
}
export function animation(b, nodes) {
  const { v, u, name, half } = reader(b)
  let end = u(5),
    nb = u(9),
    tracks = []
  check(u(0) === 0x414f5a && b[4] === 3 && nb < 1024 && end <= 24000)
  const ids = new Map(nodes.map((n, i) => [n.name, i]))
  let p = 13 + nb * 256
  for (let i = 0; i < nb; i++) {
    const id = ids.get(name(13 + i * 256))
    const sizes = [u(p + 168), u(p + 172), u(p + 176)]
    p += 180
    const channels = []
    for (let j = 0; j < 3; j++) {
      const n = sizes[j],
        k = j === 1 ? 4 : 3
      // Some clips have trimmed header durations but retain longer key arrays.
      check(n <= 24001 && p + n * (4 + k * 4) <= b.length)
      if (id === undefined || !n) {
        p += n * (4 + k * 4)
        channels.push(null)
        continue
      }
      const time = new Uint16Array(n * 2),
        data = new Float32Array(n * k)
      for (let h = 0; h < n; h++, p += 4 + k * 4) {
        time[h * 2] = half(p)
        time[h * 2 + 1] = half(p + 2)
        check(
          time[h * 2 + 1] >= time[h * 2] &&
            time[h * 2 + 1] <= 24000 &&
            (!h || time[h * 2] >= time[2 * h - 2]),
        )
        end = Math.max(end, time[2 * h + 1])
        for (let l = 0; l < k; l++) data[h * k + l] = v.getFloat32(p + 4 + l * 4, true)
      }
      check(data.every(Number.isFinite))
      channels.push({ time, data, k })
    }
    if (id !== undefined) tracks.push({ id, channels })
  }
  // V5.3 jd054.ani and bbts31.ani contain unused trailing keys after
  // all declared channels. Only accept these exact validated layouts.
  const knownTail =
    (nb === 100 && end === 15 && p === 55957 && b.length === 57205 && u(p) === 0x3f7746ed) ||
    (nb === 79 && end === 40 && p === 52389 && b.length === 53893 && u(p) === 0x3d16dcbb)
  check((p === b.length || knownTail) && tracks.length > 0)
  return { end: Math.max(end, 1), tracks }
}
// Expand the top BC3 mip for devices that lack compressed texture support.
function bc3(bytes, w, h) {
  check(w > 0 && h > 0 && w * h <= 16777216 && 128 + Math.ceil(w / 4) * Math.ceil(h / 4) * 16 <= bytes.length)
  const out = new Uint8Array(w * h * 4),
    v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const alpha = new Uint8Array(8),
    rgb = new Uint8Array(12)
  let p = 128
  for (let y = 0; y < h; y += 4)
    for (let x = 0; x < w; x += 4, p += 16) {
      alpha[0] = bytes[p]
      alpha[1] = bytes[p + 1]
      const n = alpha[0] > alpha[1] ? 7 : 5
      for (let i = 1; i < n; i++) alpha[i + 1] = Math.round((alpha[0] * (n - i) + alpha[1] * i) / n)
      if (n === 5) {
        alpha[6] = 0
        alpha[7] = 255
      }
      for (let i = 0; i < 2; i++) {
        const c = v.getUint16(p + 8 + 2 * i, true)
        rgb[i * 3] = ((c >> 11) * 255) / 31
        rgb[i * 3 + 1] = (((c >> 5) & 63) * 255) / 63
        rgb[i * 3 + 2] = ((c & 31) * 255) / 31
      }
      for (let i = 0; i < 3; i++) {
        rgb[i + 6] = (2 * rgb[i] + rgb[i + 3]) / 3
        rgb[i + 9] = (rgb[i] + 2 * rgb[i + 3]) / 3
      }
      const bits = v.getUint32(p + 12, true)
      for (let i = 0; i < 16; i++) {
        const xx = x + (i & 3),
          yy = y + (i >> 2)
        if (xx >= w || yy >= h) continue
        const o = 4 * (yy * w + xx),
          c = ((bits >>> (2 * i)) & 3) * 3
        out[o] = rgb[c]
        out[o + 1] = rgb[c + 1]
        out[o + 2] = rgb[c + 2]
        out[o + 3] = alpha[(v.getUint16(p + 2 + ((i * 3) >> 3), true) >> ((i * 3) & 7)) & 7]
      }
    }
  return out
}
export async function texture(b) {
  // Uncompressed BGRA8 DDS ground layers. The base mip is sufficient on mobile.
  if (b.length >= 128 && b[0] === 68 && b[1] === 68 && b[2] === 83 && b[3] === 32) {
    const { u } = reader(b),
      w = u(16),
      h = u(12),
      size = w * h * 4
    const compressed = u(84) === 0x35545844
    let data
    if (compressed) data = bc3(b, w, h)
    else {
      check(
        w > 0 && h > 0 && size <= b.length - 128 && u(84) === 0 && u(88) === 32 && u(92) === 0xff0000,
        'DDS 像素格式不兼容',
      )
      data = b.slice(128, 128 + size)
      for (let i = 0; i < size; i += 4) {
        const r = data[i + 2]
        data[i + 2] = data[i]
        data[i] = r
        if (!u(104)) data[i + 3] = 255
      }
    }
    const t = new T.DataTexture(data, w, h)
    t.colorSpace = T.SRGBColorSpace
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.magFilter = T.LinearFilter
    t.minFilter = T.LinearMipmapLinearFilter
    t.generateMipmaps = t.needsUpdate = true
    return t
  }
  check(b[0] === 137 || b[0] === 255 || b[0] === 66 || (b[0]===82 && b[8]===87 && b[9]===69 && b[10]===66 && b[11]===80), '贴图格式暂不支持')
  const url = URL.createObjectURL(new Blob([b],b[0]===82?{type:'image/webp'}:{}))
  try {
    const t = await new T.TextureLoader().loadAsync(url)
    t.colorSpace = T.SRGBColorSpace
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.flipY = false
    t.anisotropy = 4
    return t
  } finally {
    URL.revokeObjectURL(url)
  }
}
// Apply the same idle transforms in the size audit and the six display bays.
// These are private nodes from a fresh MOD, never a live combat skeleton.
export function idleBones(nodes, tracks) {
  const bones = nodes.map(n => n.rest)
  for (const { id, channels } of tracks) {
    const b = bones[id]
    if (channels[0]) b.scale.fromArray(channels[0].data)
    if (channels[1]) b.quaternion.fromArray(channels[1].data).normalize()
    if (channels[2]) b.position.fromArray(channels[2].data)
  }
  for (const [i, { parent, name }] of nodes.entries()) {
    const b = bones[i]
    if (/^(r03_bs[12]|l03_bs|bsr|bsl|bs|bs01)$/.test(name) ||
      (parent === 0 && /^funnel\d+$/.test(name) && b.position.lengthSq() < 0.01)) b.scale.setScalar(1e-6)
    b.updateMatrix()
    if (parent >= 0) b.matrix.premultiply(bones[parent].matrix)
  }
  return bones
}

export async function loadUnit(pack, id, progress, override, idleOnly = false) {
  // Keep the collection key for ownership, paint and XP. Use the physical
  // starting form for both the skeleton and its weapons, never just one.
  const card = override || startingCard(pack.catalog, id)
  const physical = card?.code || id
  if (physical !== id) await pack.preload?.(physical)
  const { geometry, materials, nodes, refs, events } = model(await pack.read('mdrs\\' + physical + '.mod'))
  const clips = new Map(),
    maps = new Map(),
    surfaces = []
  let fx
  const dispose = () => {
    fx?.dispose()
    geometry.dispose()
    surfaces.forEach((m) => m.dispose())
    maps.forEach((t) => t.dispose())
  }
  try {
    for (const { color, emissive, path } of materials) {
      if (path && !maps.has(path)) maps.set(path, await texture(await pack.read(path)))
      surfaces.push(
        new T.MeshStandardMaterial({
          color,
          emissive,
          map: maps.get(path) || null,
          roughness: 0.76,
          metalness: 0.03,
          alphaTest: 0.45,
          side: T.DoubleSide,
        }),
      )
    }
    if (idleOnly) {
      const { tracks } = animation(await pack.read(refs.get('wait_01')), nodes)
      return { nodes, geometry, surfaces, dispose, bones: idleBones(nodes, tracks) }
    }
    const list = [...refs]
    let total = 0
    for (let i = 0; i < list.length; i += 5) {
      await Promise.all(
        list.slice(i, i + 5).map(async ([tag, path]) => {
          try {
            const bytes = await pack.read(path)
            total += bytes.length
            check(total < 80000000)
            clips.set(tag, animation(bytes, nodes))
          } catch (e) {
            if (tag === 'wait_01') throw e
          }
        }),
      )
      progress(Math.min(i + 5, list.length), list.length)
    }
    // Alternate forms sometimes suffix their standing attack with a combo number.
    if (override && !clips.has('atk02_stay')) {
      const fallback = [
        override.gear[1]?.action,
        override.gear[0]?.action,
        'atk02_stay01',
        'atk01_stay',
        'atk01_stay01',
      ].find((k) => clips.has(k))
      if (fallback) {
        clips.set('atk02_stay', clips.get(fallback))
        if (events.has(fallback)) events.set('atk02_stay', events.get(fallback))
      }
    }
    check(clips.has('run_forward') && clips.has('atk02_stay'), '当前机体没有匹配的移动或射击动作')
    fx = await loadFX(pack, events, texture, model, card)
    return { nodes, geometry, surfaces, clips, id, dispose, refs, fx, card }
  } catch (e) {
    dispose()
    throw e
  }
}
