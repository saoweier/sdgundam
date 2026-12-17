import * as T from 'three'
import { loadUnit } from './pack.js'
import { paint } from './workshop.js'
import { dock } from './world.js'
import { bodyFor } from './body.js'

const tilt = 0.155
// Bake just the rigid idle pose. Keep a real mesh for turning and repainting,
// without holding six sets of combat animations, effects and skeletons.
async function idleUnit(pack, id) {
  const asset = await loadUnit(pack, id, null, null, true)
  try {
    const { geometry, bones, surfaces } = asset
    const { position, normal, skinIndex } = geometry.attributes
    const v = new T.Vector3()
    const normals = bones.map(b => new T.Matrix3().getNormalMatrix(b.matrix))
    let extent = 0, top = 0, bottom = 0
    for (let i = 0; i < position.count; i++) {
      const k = skinIndex.getX(i)
      v.fromBufferAttribute(position, i).applyMatrix4(bones[k].matrix).multiplyScalar(0.1)
      position.setXYZ(i, v.x, v.y, v.z)
      // Bound the whole turn, including long rifles and high backpacks.
      const r = Math.hypot(v.x, v.z)
      const y = v.y * Math.cos(tilt), dy = r * Math.sin(tilt)
      extent = Math.max(extent, r)
      top = Math.max(top, y + dy)
      bottom = Math.min(bottom, y - dy)
      v.fromBufferAttribute(normal, i).applyNormalMatrix(normals[k])
      normal.setXYZ(i, v.x, v.y, v.z)
    }
    const mesh = new T.Mesh(geometry, surfaces)
    mesh.scale.z = -1
    return { mesh, asset, top, bottom, extent }
  } catch (error) {
    asset.dispose()
    throw error
  }
}

export function displayBays(pack, renderer, restore, kit, album) {
  const units = new Map(), pending = new Set()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 50)
  camera.position.set(0, 12 * Math.sin(tilt), 12 * Math.cos(tilt))
  camera.lookAt(0, 0, 0)
  let scene, ring, frame, timer, drag, suppressClick, angle = -0.22
  let cells = new Map()
  function prepare() {
    scene = dock()
    const base = scene.children.find(child => child.isGroup)
    base.scale.multiplyScalar(0.56)
    ring = new T.Mesh(new T.RingGeometry(1.09, 1.22, 80), new T.MeshBasicMaterial())
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 0.015
    scene.add(ring)
  }
  function redraw() {
    frame = null
    if (!cells.size || !album.isConnected) return
    const first = cells.values().next().value
    const w = first.clientWidth, h = first.clientHeight
    if (!w || !h) return
    if (!scene) prepare()
    // One orthographic projection for the entire page. Reframe all bays
    // together if a large unit needs more room. Never fit an individual rig.
    let top = 2.22, bottom = -0.34, half = 1.34
    for (const id of cells.keys()) {
      if (typeof id !== 'string') continue
      const unit = units.get(id)
      top = Math.max(top, unit?.top ?? bodyFor(pack.catalog.get(id)).top)
      bottom = Math.min(bottom, unit?.bottom ?? 0)
      half = Math.max(half, unit?.extent ?? 0)
    }
    const scale = Math.min((h - 4) / (top - bottom), (w - 6) / (2 * half))
    camera.left = -w / (2 * scale)
    camera.right = -camera.left
    camera.bottom = bottom - 2 / scale
    camera.top = camera.bottom + h / scale
    camera.updateProjectionMatrix()
    const source = renderer.domElement
    const ratio = Math.min(2.5, source.width / w, source.height / h)
    const width = Math.floor(w * ratio), height = Math.floor(h * ratio)
    const viewport = renderer.getViewport(new T.Vector4())
    const dpr = renderer.getPixelRatio()
    const scissor = renderer.getScissor(new T.Vector4())
    const clipped = renderer.getScissorTest()
    try {
      renderer.setScissor(0, 0, width / dpr, height / dpr)
      renderer.setScissorTest(true)
      renderer.setViewport(0, 0, width / dpr, height / dpr)
      for (const [id, pic] of cells) {
        const unit = units.get(id)
        const tile = pic.closest('button')
        const focus = tile?.getAttribute('aria-pressed') === 'true'
        ring.material.color.setHex(focus ? 0x00beff : 0x567394)
        if (unit) {
          paint(unit.asset, kit(id))
          unit.mesh.rotation.y = angle
          scene.add(unit.mesh)
        }
        try {
          renderer.render(scene, camera)
        } finally {
          if (unit) scene.remove(unit.mesh)
        }
        if (pic.width !== width || pic.height !== height) {
          pic.width = width
          pic.height = height
        }
        const ctx = pic.getContext('2d')
        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(source, 0, source.height - height, width, height, 0, 0, width, height)
        pic.dataset.scale = scale.toFixed(3)
        if (unit) {
          pic.dataset.model = id
          tile.removeAttribute('aria-busy')
        }
      }
    } finally {
      renderer.setScissorTest(clipped)
      renderer.setScissor(scissor)
      renderer.setViewport(viewport)
      restore()
    }
  }
  function schedule() {
    if (!frame && cells.size) frame = requestAnimationFrame(redraw)
  }
  function pump() {
    if (timer) return
    for (const [id, pic] of cells) {
      if (pending.size >= 2) break
      if (typeof id !== 'string' || units.has(id) || pending.has(id) || pic.dataset.error) continue
      pending.add(id)
      idleUnit(pack, id).then(unit => {
        if (!cells.has(id)) return unit.asset.dispose()
        units.set(id, unit)
        schedule()
      }).catch(() => {
        const canvas = cells.get(id)
        if (!canvas) return
        canvas.dataset.error = 'true'
        canvas.closest('button').removeAttribute('aria-busy')
        canvas.nextElementSibling.textContent = '预览失败'
      }).finally(() => {
        pending.delete(id)
        pump()
      })
    }
  }
  const resize = new ResizeObserver(schedule)
  function show() {
    clearTimeout(timer)
    resize.disconnect()
    cells = new Map([...album.querySelectorAll('canvas')].map(c => [c.closest('button')?.dataset.unit ?? c, c]))
    for (const [id, unit] of units) {
      if (cells.has(id)) continue
      unit.asset.dispose()
      units.delete(id)
    }
    if (cells.size) {
      resize.observe(cells.values().next().value)
      schedule()
      timer = setTimeout(() => {
        timer = null
        pump()
      }, 145)
    }
  }
  function clear() {
    clearTimeout(timer)
    timer = drag = null
    cancelAnimationFrame(frame)
    frame = null
    resize.disconnect()
    cells.clear()
    for (const unit of units.values()) unit.asset.dispose()
    units.clear()
    angle = -0.22
  }
  album.onpointerdown = e => {
    suppressClick = false
    const tile = e.target.closest('button')
    if (!tile || !e.isPrimary || e.button !== 0) return
    drag = { id: e.pointerId, x: e.clientX, angle, tile }
  }
  album.onpointermove = e => {
    if (drag?.id !== e.pointerId || !e.buttons) return
    const dx = e.clientX - drag.x
    if (!suppressClick && Math.abs(dx) < 6) return
    if (!suppressClick) drag.tile.setPointerCapture(e.pointerId)
    suppressClick = true
    angle = drag.angle + dx * 0.018
    schedule()
  }
  album.onpointerup = album.onpointercancel = () => (drag = null)
  function preventTap(e) {
    if (!suppressClick || !e.detail) return
    e.stopPropagation()
    e.preventDefault()
    suppressClick = false
  }
  album.addEventListener('click', preventTap, true)
  return {
    show, clear,
    dispose() {
      clear()
      album.removeEventListener('click', preventTap, true)
      album.onpointerdown = album.onpointermove = album.onpointerup = album.onpointercancel = null
      scene?.traverse(o => {
        o.geometry?.dispose()
        if (Array.isArray(o.material)) o.material.forEach(m => m.dispose())
        else o.material?.dispose()
      })
    },
  }
}
