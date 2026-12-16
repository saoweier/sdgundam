import * as T from 'three'
import { Parts, group, solid } from './model.js'

// Small planar highlights, a cool shadow band and a narrow white edge on enamel.
// The local occlusion term is baked per panel and follows its joint.
const enamel = new T.ShaderMaterial({
  vertexColors: true,
  vertexShader: `
 varying vec3 n,eye,paint;
 varying float occlusion;
 attribute float shade;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 n=normalize(normalMatrix*normal); eye=-p.xyz; paint=color;
 occlusion=shade;
 gl_Position=projectionMatrix*p;
 }`,
  fragmentShader: `
 varying vec3 n,eye,paint;
 varying float occlusion;
 void main(){
 vec3 N=normalize(n),V=normalize(eye);
 vec3 key=normalize(vec3(-.48,.83,.48));
 float s=dot(N,key);
 float k=smoothstep(-.14,.08,s);
 float spec=pow(max(0.,dot(N,normalize(key+V))),37.);
 float rim=pow(1.-max(0.,dot(V,N)),3.);
 float back=max(0.,dot(N,normalize(vec3(.7,.57,-.36))));
 vec3 base=mix(vec3(.37,.44,.59),vec3(.91,.94,1.),k)+s*.21+back*.37;
 vec3 clr=paint*base*occlusion;
 clr+=vec3(.74,.86,1.)*(rim*(.08+.24*back)+.22*spec+.08*pow(back,8.));
 gl_FragColor=vec4(clr,1.);
 #include <colorspace_fragment>
 }`,
})
const ink = new T.LineBasicMaterial({ color: 0x071123, transparent: true, opacity: 0.49, depthWrite: false })
const meshCache = new Map()
const half = Math.PI / 2
export const W = 0xf5f7fc,
  I = 0xc4d4e6,
  S = 0x8596af,
  G = 0x485b74,
  N = 0x202d41,
  D = 0x0b1425,
  K = 0x050c17

// Eight-sided cross sections. Specify height, half-width, front, back,
// corner cut, then optional lateral offset. Winding is consistent on both sides.
function sectionMesh(rows) {
  const rings = rows.map(([y, w, f, b, cut = 0.26, x = 0]) => {
    const c = w * cut,
      t = (f - b) * cut * 0.64
    return [
      [x - w + c, y, f],
      [x + w - c, y, f],
      [x + w, y, f - t],
      [x + w, y, b + t],
      [x + w - c, y, b],
      [x - w + c, y, b],
      [x - w, y, b + t],
      [x - w, y, f - t],
    ]
  })
  const v = []
  const first = rings[0],
    last = rings.at(-1)
  for (let j = 1; j < 7; j++)
    v.push(...first[0], ...first[j + 1], ...first[j], ...last[0], ...last[j], ...last[j + 1])
  for (let k = 1; k < rings.length; k++) {
    const a = rings[k - 1],
      b = rings[k]
    for (let j = 0; j < 8; j++) {
      const l = (j + 1) % 8
      v.push(...a[j], ...a[l], ...b[l], ...b[l], ...b[j], ...a[j])
    }
  }
  let g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3))
  g.computeVertexNormals()
  return g
}

export class Armor extends Parts {
  constructor(root, name) {
    super(root)
    this.key = name
    this.cached = meshCache.get(name)
  }
  add(geo, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (this.cached) return
    super.add(geo, c, x, y, z, rx, ry, rz)
    const g = this.list.at(-1),
      p = g.attributes.position
    g.computeBoundingBox()
    let bounds = g.boundingBox,
      sh = new Float32Array(p.count)
    let h = Math.max(0.001, bounds.max.y - bounds.min.y)
    for (let j = 0; j < p.count; j++) sh[j] = 0.72 + (0.28 * (p.getY(j) - bounds.min.y)) / h
    g.setAttribute('shade', new T.BufferAttribute(sh, 1))
  }
  box(...a) {
    if (!this.cached) super.box(...a)
  }
  cyl(...a) {
    if (!this.cached) super.cyl(...a)
  }
  hull(c, rows, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (!this.cached) this.add(sectionMesh(rows), c, x, y, z, rx, ry, rz)
  }
  // Raised polygon, with the finished surface at z. Optional mirrored copies.
  plate(c, points, z, d = 0.025, side = 1, x = 0, y = 0) {
    if (this.cached) return
    let shape = new T.Shape(points.map(([u, v]) => new T.Vector2(u * side, v)))
    this.add(new T.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, steps: 1 }), c, x, y, z - d)
  }
  both(c, pts, z, d) {
    for (let s of [-1, 1]) this.plate(c, pts, z, d, s)
  }
  axle(x, y, z, r, w, trim) {
    this.cyl(D, x, y, z, r, w, 0, half)
    this.cyl(G, x, y, z, r * 0.77, w + 0.026, 0, half)
    this.cyl(N, x, y, z, r * 0.56, w + 0.04, 0, half, 8)
    this.cyl(trim, x, y, z, r * 0.28, w + 0.053, 0, half, 6)
  }
  finish() {
    let pair = this.cached
    if (!pair) {
      let m = super.finish()
      m.removeFromParent()
      const g = m.geometry
      pair = [g, new T.EdgesGeometry(g, 44)]
      meshCache.set(this.key, pair)
    }
    this.root.add(new T.Mesh(pair[0], enamel), new T.LineSegments(pair[1], ink))
  }
}

const textures = new Map()
export function glow(parent, color, radius, x, y, z) {
  if (!textures.has(color)) {
    let c = document.createElement('canvas')
    c.width = c.height = 128
    let ctx = c.getContext('2d'),
      g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#ffffff')
    g.addColorStop(0.14, '#ffffffbb')
    g.addColorStop(0.43, '#ffffff38')
    g.addColorStop(1, '#ffffff00')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    textures.set(
      color,
      new T.SpriteMaterial({
        map: new T.CanvasTexture(c),
        color,
        depthWrite: false,
        transparent: true,
        blending: T.AdditiveBlending,
      }),
    )
  }
  const obj = new T.Sprite(textures.get(color))
  parent.add(obj)
  obj.scale.setScalar(radius)
  obj.position.set(x, y, z)
  return obj
}

export function exhaust(parent, color, r) {
  const p = group(parent)
  const geometry = new T.CylinderGeometry(r, r * 0.025, 1, 12, 3)
  geometry.translate(0, -0.5, 0)
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { tint: { value: new T.Color(color) } },
    vertexShader:
      'varying float f;void main(){f=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying float f;uniform vec3 tint;void main(){gl_FragColor=vec4(mix(tint,vec3(1.),pow(f,5.)),pow(f,.65));
  #include <colorspace_fragment>
  }`,
  })
  solid(p, geometry, mat, 0, 0, 0)
  const inner = solid(
    p,
    geometry,
    new T.MeshBasicMaterial({ color: 0xedffff, transparent: true, opacity: 0.94, depthWrite: false }),
    0,
    0,
    0,
  )
  inner.scale.set(0.52, 0.71, 0.52)
  glow(p, color, 1.23, 0, -0.05, 0)
  return p
}
