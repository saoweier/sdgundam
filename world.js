import * as T from 'three'
import { group, solid, Parts, sticker } from './model.js'
export function lit(battle = false) {
  let scene = new T.Scene(),
    sun = new T.DirectionalLight(0xfff4df, battle ? 1.97 : 2.17),
    rim = new T.DirectionalLight(0xd1eaff, 2.5)
  sun.position.set(-5, 9, 6)
  rim.position.set(4, 4, -5)
  scene.add(new T.HemisphereLight(0xeaf5ff, 0xacb5cf, 1.91), sun, rim)
  return scene
}
let texture
export function shadow(p, size) {
  if (!texture) {
    let c = document.createElement('canvas')
    c.width = c.height = 128
    let ctx = c.getContext('2d'),
      g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#142540e8')
    g.addColorStop(0.48, '#1524428c')
    g.addColorStop(1, '#15244200')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    texture = new T.CanvasTexture(c)
    texture.colorSpace = T.SRGBColorSpace
  }
  return solid(
    p,
    new T.PlaneGeometry(size, size),
    new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
    0,
    0.015,
    0,
    -Math.PI / 2,
  )
}
export function dock() {
  const root = lit(),
    scene = group(root),
    p = new Parts(scene)
  scene.scale.set(0.835, 0.78, 0.835)
  shadow(scene, 8).position.y = -0.34
  for (let [c, y, r, h] of [
    [0x53647a, -0.234, 2.59, 0.19],
    [0x1c3046, -0.132, 2.63, 0.102],
    [0xeaf3ff, -0.065, 2.68, 0.1],
    [0x93a9bf, -0.021, 2.49, 0.024],
    [0xcddbe8, -0.012, 2.438, 0.024],
  ]) {
    p.cyl(c, 0, y, 0, r, h, 0, 0, 96)
  }
  const circle = (r, w, y, c, start = 0, len = Math.PI * 2) =>
    solid(scene, new T.RingGeometry(r, r + w, 144, 1, start, len), c, 0, y, 0, -Math.PI / 2)
  circle(2.19, 0.018, 0.006, 0x8197b1)
  circle(1.79, 0.008, 0.006, 0x849eb1)
  for (let i = 0; i < 8; i++)
    circle(2.293, 0.068, 0.007, i % 2 ? 0x22415b : 0x257bff, (i * Math.PI) / 4 + 0.028, Math.PI / 4 - 0.056)
  for (let i = 0; i < 96; i++) {
    let a = (i * Math.PI) / 48
    p.box(
      0x435976,
      Math.sin(a) * 2.115,
      0.004,
      Math.cos(a) * 2.115,
      0.014,
      0.009,
      i % 4 ? 0.066 : 0.14,
      0,
      0,
      a,
    )
    if (i % 8 === 0) {
      p.box(0x1879ff, Math.sin(a) * 2.635, -0.141, Math.cos(a) * 2.635, 0.535, 0.062, 0.017, 0, 0, a)
      p.box(0x92a9be, Math.sin(a) * 1.806, 0.006, Math.cos(a) * 1.806, 0.016, 0.009, 0.588, 0, 0, a)
    }
  }
  p.finish()
  let sh = shadow(scene, 3.97)
  sh.scale.y = 0.68
  return root
}
