import { bakeSurfaces } from './surfaces.js'
import * as T from 'three'
import { model, texture } from './pack.js'
import { lit } from './world.js'
import pool from './pvp-stages.json'
export function stageBounds(id) {
  // Keep both spawn points on the modeled playing surface.
  const half = ({'0031':30,'0348':30,'0116':23,'0321':34,'0406':23,'0107':23})[id] || 42
  return [half,half]
}
export const stages = pool.map(c => ({
  ...c, id:c.trn, bounds:stageBounds(c.trn), scale:0.01, terrain:true, bake:true, solid:[],
}))
export const extraStages = []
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
  // Each TRN splat layer contains a texture, its UV basis and 257² weights.
  // The bytes beyond the declared layer count are unrelated scene records.
  const layerCount = d.getUint32(1056822, true)
  if (layerCount < 1 || layerCount > 8) throw Error('地表层数不支持')
  const layers = []
  for (let layer = 0; layer < layerCount; layer++) {
    const p = 1056826 + layer * 66197
    const path = readName(b, p)
    const map = await tex(path)
    if (!map) throw Error('缺少地表贴图 ' + path)
    const data = new T.BufferAttribute(new Float32Array(count * 3), 3)
    geo.setAttribute('splat' + layer, data)
    layers.push({ p, data, map, path })
  }
  for (let i = 0; i < count; i++) {
    const x = x0 + (i % n) * step,
      z = z0 + Math.floor(i / n) * step
    heights[i] = (f(30 + 4 * i) - c.floor) * s
    v.setXYZ(i, x * s, heights[i], -z * s)
    for (const { data, p } of layers) data.setXYZ(i, x*f(p+64)+z*f(p+68), x*f(p+80)+z*f(p+84),
      layerCount === 1 ? 1 : b[p+148+i]/255)
  }
  geo.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ map: layers[0].map, side: T.DoubleSide })
  mat.customProgramCacheKey = () => 'terrain-' + layerCount
  mat.onBeforeCompile = (shader) => {
    const lines = fn => layers.map((l,i)=>fn(i)).join('\n') + '\n'
    const vars = lines(i => 'varying vec3 tile'+i+';')
    shader.vertexShader = vars + lines(i => 'attribute vec3 splat'+i+';') +
      shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n' + lines(i => 'tile'+i+'=splat'+i+';'))
    layers.forEach(({map},i)=>{ if(i) shader.uniforms['rock'+i] = {value:map} })
    const samplers = lines(i => i ? 'uniform sampler2D rock'+i+';' : '')
    const mix = lines(i => 'floorColor += texture2D('+(i ? 'rock'+i : 'map')+',tile'+i+'.xy)*tile'+i+'.z;')
    shader.fragmentShader = vars + samplers + shader.fragmentShader.replace('#include <map_fragment>',
      'vec4 floorColor = vec4(0.0);\n'+mix+'\ndiffuseColor *= floorColor;')
  }
  const surface = new T.Mesh(geo, mat)
  // The arena's black collision sheet lies just above the modeled floor.
  // Keep the heights for movement but let the textured floor win the depth test.
  if (layers.length === 1 && /2259\.txr$|3126\.txr$/.test(layers[0].path)) surface.position.y = -0.045
  surface.userData.tiles = layers.map(l=>l.map)
  scene.add(surface)
  const ground = (x, z) => {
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
  ground.peak = -Infinity
  for (let i=0; i<count; i++) {
    if (Math.abs(v.getX(i)) <= c.bounds[0] + step*s && Math.abs(v.getZ(i)) <= c.bounds[1]+step*s)
      ground.peak = Math.max(ground.peak, heights[i])
  }
  return ground
}
export async function loadStage(pack, c) {
  const b = await pack.read('trns\\' + c.id + '.trn'),
    d = new DataView(b.buffer)
  // Same centimetre-to-scene conversion for TRN geometry, props and firing ranges.
  // Bound play by the origin and tile span from this TRN.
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
    // The broken colony pieces in 0043 have large empty corners and
    // catwalks. Their bounding boxes span traversable ground.
    const solid = c.solid.includes(path.slice(5, -4))
    if (path.endsWith('0825.mod') || (solid && c.terrain)) decks.push(obj)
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
    if (solid && !c.terrain) {
      const box = new T.Box3().setFromObject(obj),
        size = box.getSize(new T.Vector3()),
        mid = box.getCenter(new T.Vector3())
      if (box.max.y > 0.1 && Math.abs(mid.x) < bounds[0] + size.x && Math.abs(mid.z) < bounds[1] + size.z)
        blocks.push({ g: obj, x: mid.x, z: mid.z, w: size.x, d: size.z, h: box.max.y })
    }
  }
  let ceilingAt
  let peak = Math.max(0, groundAt?.peak || 0, ...blocks.map(b=>b.h))
  if (decks.length) {
    const layers = bakeSurfaces(decks, bounds, groundAt || (()=>0))
    groundAt = layers.groundAt
    ceilingAt = layers.ceilingAt
    peak = Math.max(peak, layers.peak)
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
    peak,
    ceilingAt,
    stageId: c.id,
    groundAt: groundAt || undefined,
    props: objects.length,
  }
}
