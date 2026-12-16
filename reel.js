import * as T from 'three'
import { dock } from './world.js'
import { robot } from './mech.js'
import { units } from './data.js'
import { poses, periods } from './motion.js'
const stage = dock(),
  mechs = units.map((_, i) => robot(i))
const camera = new T.PerspectiveCamera(23, 16 / 9, 0.1, 100)
const r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
r.setSize(1536, 864)
const c = document.createElement('canvas')
c.width = 1280
c.height = 720
const ctx = c.getContext('2d')
const shots = [
  [0, 0, -0.81, 0.61, 2.3],
  [0, 1, -0.42, -1.31, 2],
  [0, 2, -1.45, -0.92, 2.3],
  [0, 3, -1.98, -3.41, 2.25],
  [1, 1, -0.9, 0.36, 1.6],
  [1, 2, -0.26, -1.13, 2.3],
  [1, 5, -0.56, -1.12, 1.55],
  [2, 4, -0.91, 0.07, 2.1],
  [2, 2, -1.49, -0.76, 2.3],
  [2, 6, -0.4, 0.33, 2.5],
]
const duration = shots.reduce((s, x) => s + x[4], 0)
window.duration = duration
window.sample = (t) => {
  const progress = t / duration
  let j = 0
  while (j < shots.length - 1 && t >= shots[j][4]) t -= shots[j++][4]
  let [i, k, start, end, dt] = shots[j]
  const f = t / dt,
    u = units[i],
    m = mechs[i]
  m.preview(k, periods[k] * f)
  stage.add(m.root)
  m.root.rotation.y = start + (end - start) * (f * f * (3 - 2 * f))
  const d = k === 3 || k === 4 || k === 6 ? 13.93 : k === 0 ? 11.48 + 1.58 * f : 12.53
  camera.position.set(0, 3.7 - 0.77 * Math.sin(3.14 * f), d)
  camera.lookAt(0, 1.95, 0)
  camera.setViewOffset(1280, 720, -139, 4, 1280, 720)
  r.render(stage, camera)
  m.root.removeFromParent()
  const col = ['#135bed', '#e4382b', '#00857c'][i]
  const bg = ctx.createRadialGradient(829, 314, 0, 798, 335, 972)
  bg.addColorStop(0, '#ffffff')
  bg.addColorStop(1, '#c6d7ea')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1280, 720)
  ctx.fillStyle = '#466b9f10'
  for (let x = 0; x < 1280; x += 52) ctx.fillRect(x, 0, 1, 720)
  for (let y = 0; y < 720; y += 52) ctx.fillRect(0, y, 1280, 1)
  function text(str, x, y, font, color) {
    ctx.fillStyle = color
    ctx.font = font
    ctx.fillText(str, x, y)
  }
  text(u.en, 407, 223, 'italic 1000 190px Arial', '#2441760b')
  ctx.drawImage(r.domElement, 0, 0, 1280, 720)
  text('ORBIT RUSH', 67, 79, 'italic 1000 27px Arial', col)
  text('OR–0' + (i + 1) + '    /    ' + u.en, 67, 267, 'bold 22px Arial', col)
  text(u.name, 60, 363, 'italic 1000 87px Microsoft YaHei', '#12213c')
  ctx.fillStyle = col
  ctx.fillRect(68, 416, 7, 37)
  text(poses[k], 94, 448, 'bold 32px Microsoft YaHei', '#152a47')
  text(
    ['IDLE', 'WALK', 'FIRE', 'BOOST', 'JUMP', 'STRIKE', 'OVERDRIVE'][k],
    189,
    446,
    'italic bold 22px Arial',
    '#58708c',
  )
  text(
    'MOTION STUDY     /     ' + String(j + 1).padStart(2, '0') + '    —    10',
    66,
    644,
    'bold 16px Arial',
    '#435876',
  )
  ctx.fillStyle = col
  ctx.fillRect(0, 713, 1280 * progress, 7)
  return c.toDataURL('image/jpeg', 0.96).split(',')[1]
}
