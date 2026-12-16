import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const metal = new T.MeshPhongMaterial({
  vertexColors: true,
  shininess: 35,
  specular: 0x242936,
  flatShading: true,
})
export const group = (p, x = 0, y = 0, z = 0) => {
  let o = new T.Group()
  p.add(o)
  o.position.set(x, y, z)
  return o
}
export function solid(p, geo, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  let m = new T.Mesh(geo, color.isMaterial ? color : new T.MeshBasicMaterial({ color }))
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, rz)
  p.add(m)
  return m
}
// Batch rigid parts with baked transforms and vertex colors. Keep moving joints separate.
export class Parts {
  constructor(root) {
    this.root = root
    this.list = []
  }
  add(geo, c, x, y, z, rx = 0, ry = 0, rz = 0) {
    let g = geo.index ? geo.toNonIndexed() : geo
    g.rotateX(rx)
    g.rotateY(ry)
    g.rotateZ(rz)
    g.translate(x, y, z)
    const arr = new Float32Array(g.attributes.position.count * 3),
      clr = new T.Color(c)
    for (let i = 0; i < arr.length; i += 3) clr.toArray(arr, i)
    g.setAttribute('color', new T.BufferAttribute(arr, 3))
    g.deleteAttribute('uv')
    this.list.push(g)
  }
  box(c, x, y, z, w, h, d, b = 0, rx = 0, ry = 0, rz = 0) {
    this.add(b ? new RoundedBoxGeometry(w, h, d, 1, b) : new T.BoxGeometry(w, h, d), c, x, y, z, rx, ry, rz)
  }
  cyl(c, x, y, z, r, h, rx = 0, rz = 0, n = 12, top = r) {
    this.add(new T.CylinderGeometry(top, r, h, n), c, x, y, z, rx, 0, rz)
  }
  finish() {
    const m = new T.Mesh(mergeGeometries(this.list), metal)
    this.root.add(m)
    this.list = []
    return m
  }
}
export function sticker(p, txt, color, x, y, z, w, h, ry = 0) {
  let canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  let ctx = canvas.getContext('2d')
  ctx.fillStyle = color
  ctx.font = 'italic 1000 116px Arial'
  ctx.textAlign = 'center'
  ctx.fillText(txt, 128, 107, 242)
  let map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return solid(
    p,
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    x,
    y,
    z,
    0,
    ry,
  )
}
