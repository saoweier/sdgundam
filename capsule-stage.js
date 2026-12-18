import * as T from 'three'
import { model, texture, animation } from './pack.js'
import { sample } from './imported.js'

// The online pack normally contains pilots and maps only.
async function webProps() {
  const response = await fetch('./capsule-v1.bin')
  if (!response.ok) throw Error('扭蛋机资源加载失败')
  const bytes = new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  let p = bytes.indexOf(10)
  const index = JSON.parse(new TextDecoder().decode(bytes.subarray(0, p++)))
  const files = new Map()
  for (const [key, length] of index) {
    files.set(key, bytes.subarray(p, p + length))
    p += length
  }
  return { read: key => files.get(key) }
}

export async function capsuleStage(pack, renderer, restore) {
  const src = pack.online ? await webProps() : pack
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(31, 1, 1, 2400)
  const lamp = new T.DirectionalLight(0xfff8ec, 2.2)
  lamp.position.set(-4, 8, 4)
  scene.add(lamp, new T.HemisphereLight(0xfffdff, 0x9bb2e2, 1.95))
  const maps = new Map(), resources = []
  const dispose = () => {
    for (const item of resources) item.dispose()
    for (const map of maps.values()) map.dispose()
  }
  async function prop(name) {
    const { nodes, materials, refs, geometry } = model(await src.read('mdrs\\' + name + '.mod'), true)
    resources.push(geometry)
    // The Z reflection reverses the winding used by the lighting on the capsule shells.
    const index = geometry.index.array
    for (let i = 0; i < index.length; i += 3) {
      const swap = index[i]
      index[i] = index[i+1]
      index[i+1] = swap
    }
    const surfaces = []
    for (const { path } of materials) {
      if (path && !maps.has(path)) maps.set(path, await texture(await src.read(path)))
      const glass = path.endsWith('1377.txr')
      const sticker = path.endsWith('1380.txr')
      const ball = /(?:139[34]|140[34])\.txr$/.test(path)
      const mat = ball ? new T.MeshPhongMaterial({
        map: maps.get(path), shininess: 36, specular: 0x999999, side: T.DoubleSide,
      }) : new T.MeshBasicMaterial({
        map: maps.get(path) || null, side: T.DoubleSide, transparent: glass || sticker,
        depthWrite: !glass, opacity: glass ? 0.11 : sticker ? 0.94 : 1,
        blending: T.NormalBlending,
      })
      surfaces.push(mat)
      resources.push(mat)
    }
    const bones = nodes.map(() => new T.Bone())
    const rig = new T.Group()
    rig.scale.z = -1
    nodes.forEach(({parent}, i) => (bones[parent] || rig).add(bones[i]))
    const skeleton = new T.Skeleton(bones, bones.map(() => new T.Matrix4()))
    resources.push(skeleton)
    const mesh = new T.SkinnedMesh(geometry, surfaces)
    mesh.frustumCulled = false
    mesh.bindMode = T.DetachedBindMode
    mesh.bind(skeleton, new T.Matrix4())
    scene.add(rig, mesh)
    const clips = []
    for (const key of refs.values()) clips.push(animation(await src.read(key), nodes))
    const cabinet = bones.filter((b,i) => nodes[i].parent < 0 && nodes[i].name !== 'cs_dn')
    return {
      mesh,
      moveAside(t) {
        for (const b of cabinet) b.position.x += t * 760
      },
      frame(clip, f) {
        // The opening clip leaves the capsule pivot unkeyed. Preserve its
        // authored transform, and clear the previous frame's cabinet offset.
        for (let i = 0; i < bones.length; i++) {
          const rest = nodes[i].rest
          bones[i].position.copy(rest.position)
          bones[i].quaternion.copy(rest.quaternion)
          bones[i].scale.copy(rest.scale)
        }
        for (const { id, channels } of clips[clip].tracks) {
          const b = bones[id]
          sample(channels[0], b.scale, f)
          sample(channels[1], b.quaternion, f)
          sample(channels[2], b.position, f)
        }
      },
    }
  }
  let machine, shell
  try {
    machine = await prop('0770')
    shell = await prop('0755')
  } catch (error) {
    dispose()
    throw error
  }
  const viewport = new T.Vector4(), focus = new T.Vector3(), eye = new T.Vector3()
  const endEye = new T.Vector3(-56, 49, 495), endFocus = new T.Vector3(-56, 21, 324)
  // The second clip ends at the split capsule's first frame, in the same coordinates.
  function draw(pic, phase, f) {
    const source = renderer.domElement
    const w = pic.clientWidth, h = pic.clientHeight
    if (!w || !h) return
    const ratio = Math.min(2, source.width / w, source.height / h)
    const width = Math.floor(w * ratio), height = Math.floor(h * ratio)
    const opening = phase === 'split'
    const progress = phase === 'roll' ? f / 40 : opening || phase === 'ready' ? 1 : 0
    const fly = T.MathUtils.smoothstep(progress, 0, 0.96)
    machine.mesh.visible = !opening
    shell.mesh.visible = opening
    if (opening) shell.frame(0, f)
    else if (phase === 'roll' || phase === 'ready') machine.frame(1, progress * 40)
    else machine.frame(0, f)
    if (progress) machine.moveAside(T.MathUtils.smoothstep(progress, 0.35, 0.97))
    camera.aspect = width / height
    const side = phase === 'idle' ? 0 : -Math.max(0, camera.aspect - 1.05) * 90
    focus.set(side, phase === 'idle' ? 207 : 192, -76)
    eye.set(355 + side, 290, 848)
    eye.lerp(endEye, fly)
    focus.lerp(endFocus, fly)
    camera.position.copy(eye)
    camera.lookAt(focus)
    camera.updateProjectionMatrix()
    renderer.getViewport(viewport)
    try {
      const dpr = renderer.getPixelRatio()
      renderer.setViewport(0, 0, width / dpr, height / dpr)
      renderer.render(scene, camera)
      if (pic.width !== width || pic.height !== height) {
        pic.width = width
        pic.height = height
      }
      const context = pic.getContext('2d')
      context.clearRect(0, 0, width, height)
      context.drawImage(source, 0, source.height - height, width, height, 0, 0, width, height)
    } finally {
      renderer.setViewport(viewport)
      restore()
    }
  }
  return { draw, dispose }
}
