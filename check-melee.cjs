const path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
const { chromium } = require('playwright'),
  es = require('esbuild')
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
;(async () => {
  const read = (n) => fs.readFileSync(n, 'utf8').replaceAll('\r\n', '\n')
  const { outputFiles } = await es.build({
    stdin: { resolveDir: process.cwd(), contents: read('app.js') + '\n' + read('web-bootstrap.js') },
    bundle: true,
    write: false,
    minify: true,
    plugins: [
      {
        name: 'clock',
        setup(build) {
          build.onLoad({ filter: /battle\.js$/ }, (x) => ({
            contents: read(x.path).replace(
              '  return state\n}',
              '  window.testBattle={me,rivals,formButton,record,blocks,projectiles,blocked,center,keys,actions,clean,reset,equip,follow,refresh,stagger,step:update};state.update=()=>{};return state\n}',
            ),
          }))
        },
      },
    ],
  })
  assert.ok(outputFiles[0].text.includes('testBattle'))
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 1120, height: 540 }, hasTouch: true, isMobile: true })
    const errors = []
    p.on('pageerror', (e) => {
      console.log(e)
      errors.push(e.message)
    })
    await p.route('https://orbit.test/**', (r) => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html'
      return r.fulfill(
        n === 'game.js'
          ? { body: outputFiles[0].text, contentType: 'text/javascript' }
          : { path: path.join(dist, n) },
      )
    })
    await p.goto('https://orbit.test/')
    await p.waitForSelector('#boot', { state: 'detached' })
    await p.tap('#go')
    await p.tap('#cpuRoom')
    await p.selectOption('[name=mode]', 'range')
    await p.selectOption('#selfPick', '2015')
    await p.selectOption('#rivalPick', 'fengling1')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => window.testBattle?.me.model.asset.id === '2015')
    await p.waitForFunction(() => !testBattle.formButton.disabled)
    const data = await p.evaluate(() => {
      const { me, rivals, keys, actions, clean, reset, equip, follow, refresh, step, blocks } = testBattle
      const ok = (b, m) => {
        if (!b) throw Error(m)
      }
      const place = (slot, coords) => {
        clean()
        reset()
        equip(slot)
        me.sp = 0
        refresh(me, true)
        rivals.forEach((r, i) => {
          r.p.copy(me.p)
          r.p.x += coords[i][0]
          r.p.z += coords[i][1]
          r.homeX = r.p.x
          r.stun = r.lockTime = 0.28
        })
        follow(0.02)
        actions.add('fire')
      }
      const tick = (n = 1, fps = 60) => {
        for (let i = 0; i < n; i++) step(1 / fps)
      }
      // Compare the sampled head against the live skinned mesh at integer ANI frames.
      const model = me.model,
        mesh = model.root.children.find((x) => x.isSkinnedMesh)
      const { nodes, geometry } = model.asset,
        id = nodes.findIndex((n) => n.name === 'hammer')
      const { position, skinIndex } = geometry.attributes
      const local = me.p.clone(),
        min = local.clone().setScalar(Infinity),
        max = local.clone().setScalar(-Infinity)
      for (let i = 0; i < position.count; i++)
        if (skinIndex.getX(i) === id) {
          local.fromBufferAttribute(position, i)
          min.min(local)
          max.max(local)
        }
      local.addVectors(min, max).multiplyScalar(0.5)
      let frames = 0
      for (const slot of [0, 2]) {
        for (const plan of me.rack[slot].sequence) {
          const track = model.trace(me.u.card.gear[slot], plan)
          const end = model.asset.clips.get(plan.key).end
          for (let i = 0; i <= end; i++) {
            model.preview(0, i / 60, plan.key)
            const rendered = local
              .clone()
              .applyMatrix4(mesh.skeleton.bones[id].matrixWorld)
              .multiply(mesh.scale)
              .multiply(model.root.scale)
            ok(
              rendered.distanceTo(track.strokes[0].points[i * 3]) < 1e-4,
              'detached head ' + plan.key + ' ' + i,
            )
            frames++
          }
        }
      }
      const logs = []
      for (const fps of [15, 30, 60, 120]) {
        place(2, [
          [0, -2],
          [2.1, 0],
          [0, 2],
        ])
        const touched = rivals.map(() => 0),
          clips = []
        for (let i = 0; i < fps * 3.1; i++) {
          const before = rivals.map((r) => r.hp)
          tick(1, fps)
          const k = me.model.root.userData.motion
          if (k.startsWith('atk') && clips.at(-1) !== k) clips.push(k)
          rivals.forEach((r, j) => {
            if (r.hp < before[j]) touched[j]++
            if (touched[j] && touched[j] < 9) ok(r.stun > 0, 'stun gap ' + [fps, j, i, touched])
          })
        }
        logs.push({ fps, touched, clips })
        ok(
          touched.join() === '9,9,9' && rivals.every((r) => !r.down && r.stagger === 90),
          'missing spin contacts ' + JSON.stringify(logs),
        )
        ok(
          me.rack[2].ammo === 0 && clips.join() === me.rack[2].sequence.map((p) => p.key).join(),
          'spin sequence',
        )
      }
      place(2, [
        [0, -2],
        [2.4, 0],
        [0, 6],
      ])
      const wall = { x: me.p.x + 1.2, z: me.p.z, w: 0.12, d: 2.3, h: me.p.y + 4 }
      blocks.push(wall)
      const before = rivals.map((r) => r.hp)
      tick(17)
      const after = rivals.map((r) => r.hp)
      ok(
        after[0] < before[0] && after[1] === before[1] && after[2] === before[2],
        'cover or range ' + [before, after],
      )
      equip(1)
      tick(80)
      ok(after.join() === rivals.map((r) => r.hp).join(), 'cancel failed')
      blocks.pop()
      // Bring a target in after a miss. It must wait for the next marker.
      place(2, [
        [0, -2],
        [6, 0],
        [0, 6],
      ])
      tick(1)
      const late = rivals[1],
        initial = late.hp
      late.p.copy(me.p)
      late.homeX = late.p.x += 2
      const untilNext = Math.ceil(me.swing.hits[1]*60)
      tick(untilNext-1)
      ok(late.hp === initial, 'banked miss')
      tick(1)
      ok(late.hp < initial && late.stagger === 10, 'late entrant')
      testBattle.stagger(me, 200, true)
      const saved = late.hp
      tick(64)
      ok(!me.striking && late.hp === saved, 'interrupted spin restarted')
      place(0, [
        [0, -1.45],
        [2.35, 0],
        [0, 1.5],
      ])
      const hp = rivals.map((r) => r.hp)
      const first = [],
        contacts = []
      keys.add('KeyJ')
      for (let i = 0; i < 73; i++) {
        const h = rivals.map((r) => r.hp)
        tick()
        if (h.join() !== rivals.map((r) => r.hp).join())
          contacts.push([
            i,
            me.swing?.combo,
            me.swing?.heading,
            rivals.map((r) => [r.hp, r.stagger, r.p.x - me.p.x, r.p.z - me.p.z]),
          ])
        const k = me.model.root.userData.motion
        if (k.startsWith('atk') && first.at(-1) !== k) first.push(k)
      }
      keys.clear()
      ok(first.join() === 'atk01_stay01,atk01_stay02,atk01_stay03,atk01_stay04', 'light chain ' + first)
      ok(
        contacts.length === 4 && !rivals[0].down && rivals[0].stagger === 800 && rivals.slice(1).every((r, i) => hp[i + 1] === r.hp),
        'short hammer hit volume ' + JSON.stringify([hp, contacts]),
      )
      ok(contacts.map(c=>c[3][0][1]).join()==='200,400,600,800','stagger progression')
      keys.add('KeyJ')
      tick(32)
      keys.clear()
      ok(rivals[0].down && !rivals[0].stagger,'fifth contact should knock down')
      const gallery = []
      for (const i of [5, 6]) {
        const keys = []
        for (let f = 0; f < model.periods[i] * 60; f++) {
          model.preview(i, f / 60)
          const k = model.root.userData.motion
          if (k.startsWith('atk') && keys.at(-1) !== k) keys.push(k)
        }
        ok(keys.join() === me.rack[i === 5 ? 0 : 2].sequence.map((p) => p.key).join(), 'gallery ' + keys)
        gallery.push(keys)
      }
      place(0, [
        [0, -1.4],
        [-5, 0],
        [5, 0],
      ])
      actions.clear()
      actions.add('transform')
      tick(24)
      ok(me.model.asset.id === '2017' && me.u.card.gear[0].id === 42127, 'wrong alternate form')
      equip(0)
      actions.add('fire')
      tick()
      ok(me.swing && !me.swing.track?.hammer && me.rack[0].sequence.length === 1, 'MA reused hammer')
      window.stage = (slot) => {
        place(
          slot,
          slot === 2
            ? [
                [0, -2.35],
                [-2.25, -0.45],
                [2.25, -0.45],
              ]
            : [
                [0, -1.52],
                [6, 0],
                [-6, 0],
              ],
        )
        if (!slot) keys.add('KeyJ')
      }
      window.tick = tick
      return { frames, logs, first, gallery }
    })
    console.log(JSON.stringify(data))
    for (const [slot, n, file] of [
      [0, 16, 'first'],
      [2, 13, 'spin'],
      [2, 144, 'finish'],
    ]) {
      await p.evaluate(
        ([slot, n]) => {
          stage(slot)
          tick(n)
        },
        [slot, n],
      )
      await p.screenshot({ path: 'test-visual/melee-2015-' + file + '.png' })
    }
    if (process.argv.includes('--record')) {
      const video = require('node:child_process').spawn(
        'ffmpeg',
        [
          '-hide_banner',
          '-loglevel',
          'error',
          '-y',
          '-f',
          'image2pipe',
          '-framerate',
          '30',
          '-i',
          '-',
          '-c:v',
          'libx264',
          '-pix_fmt',
          'yuv420p',
          '-crf',
          '18',
          '-movflags',
          '+faststart',
          'test-visual/melee-2015.mp4',
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      )
      const done = require('node:events').once(video, 'exit')
      try {
        for (const slot of [0, 2]) {
          await p.evaluate((slot) => stage(slot), slot)
          for (let i = 0; i < (slot ? 104 : 47); i++) {
            await p.evaluate(() => tick(2))
            if (!video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 })))
              await require('node:events').once(video.stdin, 'drain')
          }
        }
      } finally {
        video.stdin.end()
      }
      assert.equal((await done)[0], 0)
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
