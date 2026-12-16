import * as T from 'three'
import { group, solid, Parts, sticker } from './model.js'
import { maps } from './data.js'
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
export function arena(index) {
  let m = maps[index],
    scene = lit(true),
    parts = new Parts(scene),
    rand = 64
  const rng = () => (rand = (rand * 16807) % 2147483647) / 2147483647
  scene.fog = new T.Fog(m.fog, 28, 116)
  let sky = solid(
    scene,
    new T.SphereGeometry(190, 36, 18),
    new T.ShaderMaterial({
      side: T.BackSide,
      uniforms: { top: { value: new T.Color(m.sky) }, base: { value: new T.Color(m.fog) } },
      vertexShader:
        'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 v;uniform vec3 top;uniform vec3 base;
  void main(){vec3 d=normalize(v);float h=smoothstep(-.06,.49,d.y);vec3 col=mix(base,top,h);
  float s=max(0.,dot(d,normalize(vec3(.49,.22,-1.))));
  col+=vec3(1.,.86,.64)*(.5*pow(s,70.)+smoothstep(.997,.998,s));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
  }`,
    }),
    0,
    0,
    0,
  )
  parts.box(m.base, 0, -0.4, 0, 48, 0.8, 48)
  for (let i = -23; i <= 23; i += 4) {
    parts.box(0x586578, i, 0.002, 0, 0.04, 0.01, 48)
    parts.box(0x586578, 0, 0.002, i, 48, 0.01, 0.04)
  }
  for (let k = 0; k < 4; k++) {
    let g = group(scene)
    g.rotation.y = (k * Math.PI) / 2
    const b = new Parts(g)
    b.box(0x48576a, 0, 0.38, -24, 48, 0.76, 0.54)
    b.box(m.accent, 0, 0.786, -24, 48, 0.081, 0.62)
    b.box(0xe9effc, 0, 0.014, -22.7, 47, 0.012, 0.125)
    for (let i = -21; i <= 21; i += 3) {
      b.box(0xffaa28, i, 0.011, -22.15, 0.88, 0.01, 0.294, 0, 0, 0.56)
      if (i % 9 === 0) {
        b.box(0x22324c, i, 1.075, -24, 0.55, 2.15, 0.69)
        b.box(0xffab2c, i, 2.19, -24, 0.55, 0.14, 0.69)
      }
    }
    b.box(0xd2e0e7, 0, 0.016, -12, 4, 0.013, 0.14)
    for (let s of [-1, 1]) b.box(0xe7ebec, s * 1.86, 0.015, -14, 0.14, 0.012, 4)
    b.finish()
  }
  for (let r of [4, 4.4, 19])
    solid(scene, new T.RingGeometry(r, r + 0.103, 80), 0xffe5a5, 0, 0.029, 0, -Math.PI / 2)
  for (let j = 0; j < 76; j++) {
    const a = (Math.PI * 2 * j) / 76,
      r = 40 + rng() * 54,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r,
      h = 2 + rng() ** 2 * 35,
      w = 3 + rng() * 6
    parts.box(j % 2 ? 0x7a8da7 : 0x9eadbc, x, h / 2 - 8, z, w, h + 16, w)
    parts.box(0xe2e7ea, x, h - 0.3, z, w + 0.16, 0.65, w + 0.16)
    parts.box(0x5b728b, x, h + 0.69, z, w * 0.68, 1.32, w * 0.71)
    for (let v = h - 1.67; v > 0; v -= 2.16)
      parts.box(j % 3 ? 0x485b75 : m.accent, x, v, z, w + 0.09, 0.697, w + 0.09)
    if (j % 4 === 1) {
      parts.cyl(0x405677, x, h + 2, z, 0.122, 6)
      parts.box(0xff4821, x, h + 5, z, 0.44, 0.42, 0.44)
    }
  }
  for (let k = 0; k < 4; k++) {
    let g = group(scene)
    g.rotation.y = (k * Math.PI) / 2
    const c = new Parts(g),
      col = index ? 0x3c516c : 0xec8626
    c.box(col, -19, 6, -32, 1.5, 28, 1.5)
    c.box(col, -14, 14, -32, 24, 1, 1)
    c.box(0x384658, -23, 14, -32, 5, 2, 2)
    c.box(0x344461, -19, 12, -32, 3, 2, 3)
    c.box(col, -13, 16.7, -32, 13, 0.24, 0.24, 0, 0, -0.413)
    c.box(0x324156, -4, 11, -32, 0.106, 6, 0.106)
    c.box(col, -4, 8, -32, 0.6, 0.7, 0.6)
    c.finish()
  }
  parts.finish()
  const blocks = m.blocks.map(([x, z, w, d, h], i) => {
    let g = group(scene, x, 0, z),
      b = new Parts(g)
    b.box(0x34465c, 0, h / 2, 0, w - 0.06, h, d - 0.06)
    b.box(0xc4cfd8, 0, h * 0.52, 0, w, h * 0.793, d)
    b.box(m.accent, 0, h * 0.74, 0, w + 0.025, 0.45, d + 0.025)
    b.box(0xd8e7f2, 0, h - 0.095, 0, w + 0.108, 0.19, d + 0.108)
    for (let s of [-1, 1]) {
      for (let t of [-1, 1]) {
        b.box(0x526578, s * (w / 2 - 0.114), h / 2, t * (d / 2 - 0.112), 0.32, h, 0.32)
        b.box(0xffab22, s * (w / 2 - 0.114), h - 0.48, t * (d / 2 - 0.112), 0.35, 0.197, 0.35)
      }
      for (let j = 0; j < 3; j++)
        b.box(0x506076, s * (w / 2 + 0.024), h * 0.36 + j * 0.178, 0, 0.048, 0.088, d * 0.58)
      sticker(g, '0' + (i + 1), '#44576b', 0, h * 0.408, s * (d / 2 + 0.026), 2, 1, s > 0 ? 0 : Math.PI)
    }
    b.finish()
    return { g, x, z, w, d, h }
  })
  return { scene, blocks, sky }
}
