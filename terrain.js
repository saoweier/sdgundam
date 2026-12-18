import * as T from 'three'
import { model, texture } from './pack.js'
import { lit } from './world.js'
// The arena sizes and limits are tuned to the scale of the current fighters.
export const stages = [
  { name: '环形要塞', id: '0005', scale: 0.0075, bounds: [26, 26], sky: 0x839abb, floor: 1, solid: ['1202'] },
  {
    name: '裂谷高地',
    id: '0043',
    scale: 0.015,
    bounds: [23, 24],
    sky: 0xbddbea,
    floor: -62,
    terrain: true,
    solid: ['0851', '0852', '0853', '0857', '0858'],
  },
  { name: '轨道隧道', id: '0122', scale: 0.007, bounds: [14, 32], sky: 0x385279, floor: 0, solid: [] },
]
export const extraStages = [
  ['0000', '极地哨所', 300, 0xc8dfef],
  ['0006', '赤砂废城', -320, 0xe2b897],
  ['0014', '月面船坞', -560, 0x566a92],
  ['0027', '埋沙遗迹', -215, 0xffdaa4],
  ['0032', '冰封盆地', 180, 0xb7d9fa],
  ['0057', '山间基地', 0, 0x8cabb8, 0.004],
  ['0072', '滨海街区', 0, 0x92c1dd],
  ['0075', '海军港区', -396, 0x83aec6],
  ['0098', '月面轨道', 273, 0x524875],
  ['0127', '中央大道', 0, 0x94c8e8],
  ['0132', '松林防线', 0, 0xa3c6c3],
  ['0136', '前线仓库', 0, 0x91b7dd],
  ['0280', '暮色空港', 0, 0xdb9b88],
  ['0374', '风蚀荒漠', 300, 0xf7ce9b],
].map(([id, name, floor, sky, scale = 0.006]) => ({
  id,
  name,
  scale,
  floor,
  sky,
  bounds: [26, 26],
  terrain: true,
  bake: true,
  solid: [],
}))
function readName(b, i) {
  let s = ''
  for (let j = i; j < i + 64 && b[j]; j += 2) s += String.fromCharCode(b[j])
  return s.toLowerCase()
}
function staticMesh(b) {
  const { geometry, materials, nodes } = model(b, true)
  const { position, normal, skinIndex } = geometry.attributes
  const v = new T.Vector3()
  for (let i = 0; i < position.count; i++) {
    const m = nodes[skinIndex.getX(i)].matrix
    v.fromBufferAttribute(position, i).applyMatrix4(m)
    position.setXYZ(i, v.x, v.y, v.z)
    v.fromBufferAttribute(normal, i).transformDirection(m)
    normal.setXYZ(i, v.x, v.y, v.z)
  }
  geometry.deleteAttribute('skinIndex')
  geometry.deleteAttribute('skinWeight')
  return { geometry, materials }
}
async function landscape(scene, b, c, tex) {
  const d = new DataView(b.buffer),
    f = (i) => d.getFloat32(i, true)
  const n = 257,
    count = n * n,
    step = f(18),
    s = c.scale
  const x0 = f(1056814),
    z0 = f(1056818)
  const heights = new Float32Array(count)
  const geo = new T.PlaneGeometry(1, 1, 256, 256)
  const v = geo.attributes.position
  const layers = []
  for (let layer = 0; layer < 2; layer++) {
    const p = 1056826 + layer * 66197
    const uv = new T.BufferAttribute(new Float32Array(count * 2), 2)
    const path = readName(b, p)
    const map = await tex(path)
    if (!map) throw Error('缺少地表贴图')
    layers.push({ p, uv, map })
  }
  const mix = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const x = x0 + (i % n) * step,
      z = z0 + Math.floor(i / n) * step
    heights[i] = (f(30 + 4 * i) - c.floor) * s
    v.setXYZ(i, x * s, heights[i], -z * s)
    for (const { uv, p } of layers) uv.setXY(i, x * f(p + 64) + z * f(p + 68), x * f(p + 80) + z * f(p + 84))
    mix[i] = b[layers[1].p + 148 + i] / 255
  }
  geo.setAttribute('uv', layers[0].uv)
  geo.setAttribute('uvRock', layers[1].uv)
  geo.setAttribute('weight', new T.BufferAttribute(mix, 1))
  geo.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ map: layers[0].map, side: T.DoubleSide })
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.rock = { value: layers[1].map }
    shader.vertexShader =
      'attribute vec2 uvRock; attribute float weight; varying vec3 splat;\n' +
      shader.vertexShader.replace(
        '#include <uv_vertex>',
        '#include <uv_vertex>\n splat = vec3(uvRock,weight);',
      )
    shader.fragmentShader =
      'uniform sampler2D rock; varying vec3 splat;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        'diffuseColor *= mix(texture2D(map, vMapUv), texture2D(rock, splat.xy), splat.z);',
      )
  }
  scene.add(new T.Mesh(geo, mat))
  return (x, z) => {
    const u = T.MathUtils.clamp((x / s - x0) / step, 0, 255.999),
      v = T.MathUtils.clamp((-z / s - z0) / step, 0, 255.999)
    const a = Math.floor(u),
      r = Math.floor(v),
      k = r * n + a,
      dx = u - a,
      dz = v - r
    return dx + dz < 1
      ? heights[k] * (1 - dx - dz) + heights[k + 1] * dx + heights[k + n] * dz
      : heights[k + n + 1] * (dx + dz - 1) + heights[k + n] * (1 - dx) + heights[k + 1] * (1 - dz)
  }
}
export async function loadStage(pack, c) {
  const b = await pack.read('trns\\' + c.id + '.trn'),
    d = new DataView(b.buffer)
  // Same centimetre-to-scene conversion for TRN geometry, props and firing ranges.
  // Retain a playable subset of each map, bounded by its actual grid.
  const span = d.getFloat32(18, true) * 256
  const bounds = c.bounds.map((r, i) => {
    const start = d.getFloat32(1056814 + i * 4, true)
    return Math.min(
      46,
      Math.max(14, Math.round((r * 0.01) / c.scale)),
      Math.floor(Math.min(-start, span + start) * 0.01) - 2,
    )
  })
  c = { ...c, scale: 0.01, bounds }
  const scene = lit(true),
    blocks = [],
    s = c.scale
  const textures = new Map(),
    props = new Map()
  scene.background = new T.Color(c.sky)
  scene.fog = new T.Fog(c.sky, 37, 110)
  const tex = (path) => {
    if (!textures.has(path))
      textures.set(
        path,
        pack
          .read(path)
          .then(texture)
          .catch(() => null),
      )
    return textures.get(path)
  }
  let groundAt = c.terrain ? await landscape(scene, b, c, tex) : null
  const decks = [],
    objects = []
  for (let i = 1056814; i + 112 <= b.length; i++) {
    if ((b[i] | 32) !== 109 || b[i + 1] || (b[i + 2] | 32) !== 100) continue
    const path = readName(b, i)
    if (!/^mdrs\\[\w.-]+\.mod$/.test(path)) continue
    objects.push({ path, data: Array.from({ length: 12 }, (_, j) => d.getFloat32(i + 64 + 4 * j, true)) })
    if (objects.length > 400) throw Error('场景过大')
    i += 111
  }
  for (const { path, data } of objects) {
    if (path.endsWith('2137.mod') && data[7] < 0.99) continue
    if (c.bake && (Math.abs(data[0] * s) > 85 || Math.abs(data[2] * s) > 85 || data[1] * s < -12)) continue
    if (!props.has(path)) {
      let mesh
      try {
        mesh = staticMesh(await pack.read(path))
      } catch {
        props.set(path, null)
        continue
      }
      const { geometry, materials } = mesh
      const mats = await Promise.all(
        materials.map(
          async (m) =>
            new T.MeshLambertMaterial({
              map: m.path ? await tex(m.path) : null,
              color: m.color.clone().lerp(new T.Color(1, 1, 1), 0.6),
              emissive: m.emissive,
              side: T.DoubleSide,
              alphaTest: 0.45,
            }),
        ),
      )
      props.set(path, new T.Mesh(geometry, mats))
    }
    if (!props.get(path)) continue
    const obj = props.get(path).clone()
    const [x, y, z, fx, fy, fz, ux, uy, uz, sx, sy, sz] = data
    const forward = new T.Vector3(fx, fy, fz).normalize(),
      up = new T.Vector3(ux, uy, uz).normalize()
    const right = new T.Vector3().crossVectors(up, forward).normalize()
    obj.matrix.makeBasis(right, up, forward).scale(new T.Vector3(sx, sy, sz))
    obj.matrix.setPosition(x, y - c.floor, z)
    obj.matrix.premultiply(new T.Matrix4().makeScale(s, s, -s))
    obj.matrixAutoUpdate = false
    obj.name = path
    scene.add(obj)
    if (path.endsWith('0825.mod')) decks.push(obj)
    else if (c.bake && Math.abs(x * s) < 60 && Math.abs(z * s) < 60) {
      const box = new T.Box3().setFromObject(obj),
        size = box.getSize(new T.Vector3())
      if (
        size.x > 0.6 &&
        size.z > 0.6 &&
        size.y > 0.25 &&
        size.y < 55 &&
        box.min.y < 18 &&
        box.max.y > -8 &&
        size.x < 100 &&
        size.z < 100
      )
        decks.push(obj)
    }
    if (c.solid.includes(path.slice(5, -4))) {
      const box = new T.Box3().setFromObject(obj),
        size = box.getSize(new T.Vector3()),
        mid = box.getCenter(new T.Vector3())
      if (box.max.y > 0.1 && Math.abs(mid.x) < bounds[0] + size.x && Math.abs(mid.z) < bounds[1] + size.z)
        blocks.push({ g: obj, x: mid.x, z: mid.z, w: size.x, d: size.z, h: box.max.y })
    }
  }
  if (decks.length) {
    // Bake the raised walkways once. Sample their actual triangles rather than the space underneath.
    const base = groundAt,
      grid = 10,
      range = Math.max(...bounds) + 14,
      side = range * 2 * grid + 1,
      table = new Float32Array(side * side)
    table.fill(-Infinity)
    for (const obj of decks) {
      const vs = obj.geometry.attributes.position,
        idx = obj.geometry.index
      const verts = Array.from({ length: vs.count }, (_, i) =>
        new T.Vector3().fromBufferAttribute(vs, i).applyMatrix4(obj.matrix),
      )
      for (let i = 0; i < idx.count; i += 3) {
        const [a, b, c] = [0, 1, 2].map((j) => verts[idx.getX(i + j)])
        const det = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z)
        if (Math.abs(det) < 0.0001) continue
        const min = (k) => Math.max(0, Math.floor((Math.min(a[k], b[k], c[k]) + range) * grid))
        const max = (k) => Math.min(side - 1, Math.ceil((Math.max(a[k], b[k], c[k]) + range) * grid))
        for (let r = min('z'); r <= max('z'); r++)
          for (let col = min('x'); col <= max('x'); col++) {
            const x = col / grid - range - c.x,
              z = r / grid - range - c.z
            const u = ((b.z - c.z) * x + (c.x - b.x) * z) / det,
              v = ((c.z - a.z) * x + (a.x - c.x) * z) / det
            if (u < -0.0001 || v < -0.0001 || u + v > 1.0001) continue
            const k = r * side + col
            table[k] = Math.max(table[k], u * a.y + v * b.y + (1 - u - v) * c.y)
          }
      }
    }
    groundAt = (x, z) => {
      const u = (x + range) * grid, v = (z + range) * grid
      const ground = base(x, z)
      if (u < 0 || v < 0 || u >= side - 1 || v >= side - 1) return ground
      const i = Math.floor(u), j = Math.floor(v), k = j * side + i
      const a = table[k], b = table[k + 1], c = table[k + side], d = table[k + side + 1]
      // Interpolate a continuous deck, never build a ramp across a ledge or a gap.
      if (!(Math.max(a,b,c,d) - Math.min(a,b,c,d) < 0.16))
        return Math.max(ground, table[Math.round(v) * side + Math.round(u)])
      const dx = u - i, dz = v - j
      return Math.max(ground, (a + (b - a) * dx) * (1 - dz) + (c + (d - c) * dx) * dz)
    }
  }
  if (!objects.length) throw Error('没有可用的场景模型')
  const [w, h] = bounds
  const line = new T.LineLoop(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0x6cefff }))
  const pts = []
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 160; j++) {
      const u = j / 80 - 1,
        x = [u, 1, -u, -1][i] * w,
        z = [-1, u, 1, -u][i] * h
      pts.push(new T.Vector3(x, (groundAt?.(x, z) || 0) + 0.06, z))
    }
  line.geometry.setFromPoints(pts)
  scene.add(line)
  return {
    scene,
    blocks,
    bounds,
    trnScale: s,
    corridor: c.id === '0122',
    groundAt: groundAt || undefined,
    props: objects.length,
  }
}
