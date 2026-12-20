const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const es = require('esbuild'),
  { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
;(async () => {
  fs.mkdirSync('test-visual', { recursive: true })
  // Instrument only this test bundle to position both pilots and set starting SP.
  const bundle = await es.build({
    entryPoints: ['app.js'],
    bundle: true,
    write: false,
    plugins: [
      {
        name: 'arena-fixture',
        setup(build) {
          build.onLoad({ filter: /battle\.js$/ }, (file) => ({
            contents: fs
              .readFileSync(file.path, 'utf8')
              .replace(
                '  return state\n}',
                '  window.fixture={me,bot,actions,equip,step:update,stagger,keys,camera,blocks,scene,refresh,hurt,follow,reset,clearFx,aim(v,h=0){yaw=v;pitch=h}};return state\n}',
              ),
          }))
        },
      },
    ],
  })
  const url = path.resolve('test-visual/ultimate-test.html')
  const text = fs
    .readFileSync('shell.html', 'utf8')
    .replace('/*STYLE*/', () => fs.readFileSync('style.css', 'utf8'))
    .replace('/*APP*/', () => bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'))
  fs.writeFileSync(url, text)
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const record = process.argv.includes('--record')
  const video =
    record &&
    require('node:child_process').spawn(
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
        'Ultimate-Showcase.mp4',
      ],
      { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
    )
  const done = video && require('node:events').once(video, 'exit')
  try {
    const p = await b.newPage({ viewport: { width: 1080, height: 600 }, hasTouch: true })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.text().slice(0, 120))
    })
    await p.addInitScript(() => {
      // Combat fixtures exercise both unlocked passives and the ultimate.
      localStorage.setItem('orbitRush.collection.v1', JSON.stringify({ xp: {fszy1:1600, fengling1:1600, kexi1:1600} }))
      const raf = window.requestAnimationFrame.bind(window)
      window.next = []
      window.requestAnimationFrame = (cb) => (window.frozen ? window.next.push(cb) : raf(cb))
    })
    await p.goto(pathToFileURL(url).href)
    await p.click('#import')
    await p.setInputFiles(
      '#pack',
      ['zdx', 'zpk'].map((ext) => path.resolve(process.env.ORBIT_PACK || 'D:/CEM', 'GPackData.' + ext)),
    )
    await p.click('#team')
    await p.locator('#library').waitFor({ state: 'hidden' })
    const click = (sel) => p.locator(sel).evaluate((el) => el.click())
    const press = (k) => p.keyboard.press(k)
    const capture = (name) => p.screenshot({ path: 'test-visual/ultimate-' + name + '.png' })
    const frame = async (n) =>
      p.evaluate((n) => {
        for (let i = 0; i < n; i++) window.next.splice(0).forEach((cb) => cb((window.testTime += 1000 / 60)))
        const { me, bot, camera } = window.fixture
        return {
          ...document.querySelector('#field').dataset,
          hp: me.hp,
          fuel: me.en,
          speed: me.speed.length(),
          closing: !!me.swing?.closing && !!me.striking,
          enemyHP: bot.hp,
          locked: !document.querySelector('#target').hidden,
          eye: camera.position.toArray(),
          player: me.p.toArray(),
          material: me.model.asset.surfaces[0].opacity,
        }
      }, n)
    const clip = async (n) => {
      if (!record) return frame(n)
      let result
      for (let i = 0; i < n; i += 2) {
        result = await frame(Math.min(2, n - i))
        video.stdin.write(await p.screenshot({ type: 'jpeg', quality: 94 }))
      }
      return result
    }
    const select = async (i) => {
      if (await p.evaluate(() => !!window.fixture)) {
        await click('#pause')
        await click('#panel button:last-child')
      }
      await click('.pick:nth-child(' + i + ')')
      await click('#go')
      await click('#stageGo')
      await p.evaluate(() => {
        window.frozen = true
        window.testTime = performance.now()
      })
      await p.waitForFunction(() => window.next.length > 0, null, { polling: 30 })
      await frame(2)
    }
    async function place(distance, x = 0) {
      await p.evaluate(
        ([d, x]) => {
          const { me, bot, reset, aim, refresh, follow, blocks } = fixture
          if (blocks.at(-1)?.fixture) blocks.pop()
          reset()
          me.p.set(0, 0, 10)
          bot.p.set(x, 0, 10 - d)
          bot.stun = bot.lockTime = 1.05
          me.sp = 100
          refresh(me, true)
          aim(0)
          follow(0.1)
        },
        [distance, x],
      )
      return frame(2)
    }
    const wall = async () =>
      p.evaluate(() => fixture.blocks.push({ fixture: true, x: 0, z: 6, w: 10, d: 0.45, h: 15 }))
    const cast = async () => {
      await press('l')
      return frame(1)
    }
    async function cinema(mode) {
      let before = await place(mode === 'melee' ? 4 : 14)
      await clip(12)
      await p.evaluate(() => fixture.stagger(fixture.me, 400, true))
      assert.ok(+((await frame(1)).stun) > 0)
      const initial = await cast()
      assert.equal(+initial.stun, 0)
      await p.evaluate(() => {
        fixture.stagger(fixture.me, 1000, true)
        if (fixture.me.stun) throw Error('Interrupted ultimate')
      })
      assert.equal(initial.cast, mode)
      assert.equal(initial.enemyHP, before.enemyHP)
      let st = initial
      for (let i = 0; i < 24 && st.cast !== 'movie'; i++) st = await clip(2)
      assert.equal(st.cast, 'movie')
      assert.ok(+st.protection > 0 && +st.enemyProtection > 0)
      await p.evaluate(() => {
        fixture.hurt(fixture.me, 700)
        fixture.hurt(fixture.bot, 700)
      })
      const midway = await clip(62)
      assert.equal(midway.hp, before.hp)
      assert.equal(midway.enemyHP, before.enemyHP)
      assert.equal(+midway.sp, 0)
      await capture(mode)
      let n = 0
      do {
        st = await clip(2)
        n += 2
      } while (st.cast === 'movie' && n < 700)
      assert.equal(st.cast, 'hit')
      assert.equal(+st.protection, 0)
      assert.ok(+st.enemyProtection > 0 && +st.enemyDown > 0)
      assert.ok(st.enemyHP < before.enemyHP)
      console.log(mode, st.form, 'settlement', before.enemyHP - st.enemyHP)
      await clip(14)
    }
    await select(1)
    if (!record) {
      const prepare = async (fuel, distance = 8) => {
        await place(distance)
        return p.evaluate((fuel) => {
          const { me } = fixture
          me.en = fuel
          me.depleted = fuel === 0
          me.charge = 1 // isolate spending from passive recovery
          return me.model.rawHeight
        }, fuel)
      }
      const raw = await prepare(37)
      // Hold boost without its initial tap impulse and compare from rest.
      await p.evaluate(() => fixture.keys.add('ShiftLeft'))
      const normal = await frame(6)
      await p.evaluate(() => fixture.keys.delete('ShiftLeft'))
      assert.ok(normal.fuel < 37)
      for (const fuel of [37, 0]) {
        await prepare(fuel)
        await press('1')
        await press('j')
        const rush = await frame(6)
        console.log('lunge', { raw, boost: normal.speed, speed: rush.speed, energy: rush.fuel })
        assert.ok(rush.closing && rush.speed > 0 && Math.abs(rush.speed - normal.speed) < 0.001)
        assert.equal(rush.fuel, fuel)
        if (!fuel) await capture('empty-lunge')
        // The approach stops at the opening stroke's measured reach.
        let hit = await frame(25)
        for (let i=0; i<36 && hit.enemyHP===rush.enemyHP; i++) hit=await frame(1)
        console.log('contact',hit.meleeReach,hit.distance,hit.meleePart,hit.enemyHP,rush.enemyHP)
        assert.ok(hit.enemyHP < rush.enemyHP && +hit.enemyStun > 0)
        assert.equal(hit.fuel, fuel)
        if (!fuel) await capture('empty-hit')
      }
      await prepare(37)
      await wall()
      await press('k')
      assert.ok((await frame(6)).closing)
      const stopped = await frame(60)
      assert.ok(!stopped.closing && +stopped.location.split(',')[2]>6 && stopped.meleePhase==='windup')
      await prepare(37, 14)
      await press('k')
      assert.ok((await frame(6)).closing)
      assert.ok(!(await frame(60)).closing)
      await press('f')
      await prepare(37, -6)
      await press('k')
      const behindPilot = await frame(6)
      assert.equal(behindPilot.tracking, 'free')
      assert.equal(behindPilot.speed, 0)
      await prepare(37)
      await press('1')
      await press('j')
      const manual = await frame(5)
      assert.ok(manual.closing && manual.speed > 0)
      assert.equal(manual.fuel, 37)
      await press('2')
      assert.ok(!(await frame(2)).closing)
      await press('f')
      await prepare(37)
      await press('Shift')
      assert.equal((await frame(1)).fuel, 29)
      await select(1)
      const moving = await p.evaluate(() => {
        const { me, bot, reset, aim, refresh, follow, actions, equip, step } = fixture
        const trials = []
        for (const distance of [12,24,35]) for (const boost of [false,true]) {
          reset()
          me.p.set(0,0,10)
          bot.p.set(0,0,10-distance)
          bot.stun = bot.lockTime = 4
          me.sp = 0
          refresh(me,true)
          aim(0)
          equip(1)
          follow(0.1)
          const hp = bot.hp
          const speed = bot.u.speed * (boost ? bot.u.thrust : 1)
          let aligned, error
          for (let i=0;i<55;i++) {
            bot.p.x = (i - 33) * speed / 60
            if (i === 26) actions.add('fire')
            if (i === 30) {
              aligned = document.querySelector('#sight').classList.contains('guided')
              error = document.querySelector('#field').dataset.aimError
            }
            step(1/60)
          }
          trials.push({distance, speed, boost, aligned, error, damage:hp-bot.hp})
        }
        return trials
      })
      console.table(moving)
      for (const trial of moving) {
        assert.equal(trial.damage > 0, !trial.boost)
        assert.equal(trial.aligned, !trial.boost)
      }
      // Shoot the deck 1.8m to the side of a stationary target from 7m up.
      await place(20)
      await press('f')
      await frame(1)
      const groundShot = await p.evaluate(() => {
        const { me,bot,aim,equip,step,actions,follow } = fixture
        bot.p.x = -1.8
        bot.stun = 3
        me.p.y = 7
        me.ground = false
        equip(2)
        aim(0,-Math.atan2(7+1.56*me.size,20))
        follow(0)
        actions.add('fire')
        for (let i=0;i<48;i++) {
          me.p.y = 7
          me.vy = 0
          step(1/60)
        }
        const {tracking,blastDamage,blastContact,blastPoint} = document.querySelector('#field').dataset
        return {tracking,blastDamage,blastContact,blastPoint}
      })
      console.log('elevated manual',groundShot)
      assert.equal(groundShot.tracking,'free')
      assert.equal(groundShot.blastContact,'ground')
      assert.ok(+groundShot.blastDamage > 0 && +groundShot.blastDamage < 1508)
      await press('f')
      await frame(1)
      // Test live barrel travel, independent of the lock indicator.
      for (const d of [35, 48]) {
        const start = await place(d)
        await p.evaluate(() => {
          fixture.me.sp = 0
          fixture.refresh(fixture.me, true)
        })
        await press('2')
        const sight = await frame(12)
        assert.equal(sight.tracking,'locked')
        assert.equal(sight.aligned, String(d === 35))
        await press('j')
        const end = await frame(42)
        console.log('rifle', d, end.tracking, end.family, start.enemyHP - end.enemyHP)
        assert.equal(end.family, 'beam')
        assert.equal(end.tracking, 'locked')
        assert.equal(end.enemyHP < start.enemyHP, d === 35)
      }
      await select(1)
    }
    const orig = await place(14)
    assert.ok(await p.isVisible('#spReady'))
    const icon = await p.locator('#skillKeys button:first-child').boundingBox()
    await p.touchscreen.tap(icon.x + 15, icon.y + 15)
    assert.ok(await p.isVisible('#perkAlert'))
    assert.ok((await p.textContent('#perkAlert')).includes('%'))
    await p.waitForTimeout(310)
    await capture('charged')
    await frame(110)
    assert.ok(!(await p.isVisible('#spReady')))
    assert.equal(orig.ultimate, 'ranged')
    assert.equal((await place(14)).tracking, 'locked')
    await wall()
    const hidden = await frame(12)
    assert.equal(hidden.tracking,'locked')
    assert.equal(hidden.aligned,'false')
    await capture('cover-lock')
    await p.evaluate(() => fixture.bot.p.set(30, 0, -78))
    assert.equal((await frame(12)).tracking, 'locked')
    await capture('distant-lock')
    const beyond = await frame(36)
    assert.equal(beyond.tracking,'locked')
    assert.equal(beyond.aligned,'false')
    await press('f')
    assert.equal((await frame(2)).tracking, 'free')
    await press('f')
    const relocked = await frame(2)
    assert.equal(relocked.tracking,'locked')
    assert.equal(relocked.aligned,'false')
    await p.evaluate(() => fixture.bot.p.set(0, 0, -4))
    await press('f')
    assert.equal((await frame(2)).tracking, 'free')
    await press('f')
    const behindCover = await frame(26)
    assert.equal(behindCover.tracking,'locked')
    assert.equal(behindCover.aligned,'false')
    await p.evaluate(() => fixture.blocks.pop())
    const clear = await frame(8)
    assert.equal(clear.tracking, 'locked')
    assert.equal(clear.aligned, 'true')
    console.log('lock retained behind wall and outside range, cancellation and reacquisition OK')
    // Use a real map block, scaled by the game.
    const box = await p.evaluate(() => {
      const b = fixture.blocks.find((b) => b.h > 3)
      return b && { x: b.x, z: b.z - b.d / 2 }
    })
    assert.ok(box)
    const behind = async (gap) =>
      p.evaluate(
        ({ box, gap }) => {
          fixture.me.p.set(box.x, 0, box.z - gap)
          fixture.bot.p.set(box.x, 0, box.z - gap - 14)
          fixture.bot.stun = fixture.bot.lockTime = 4
        },
        { box, gap },
      )
    for (let j = 0; j <= 34; j++) {
      await behind(9 - j * 0.25)
      await clip(2)
    }
    const close = await frame(1)
    console.log('wall', box, close.boom, close.opacity, close.cameraY)
    assert.ok(+close.boom < 0.18 && +close.opacity < 0.22 && +close.cameraY < 2.4)
    assert.ok(close.eye[2] < box.z)
    await capture('wall')
    await clip(14)
    for (let j = 0; j <= 17; j++) {
      await behind(0.5 + 0.5 * j)
      await clip(2)
    }
    const far = await clip(30)
    assert.equal(+far.opacity, 1)
    assert.equal(far.material, 1)
    const track = async (k) => {
      await place(15, 4)
      await press(k)
      const samples = []
      for (let i = 0; i < 14; i++) samples.push((await frame(1)).aimError)
      return samples
    }
    assert.deepEqual(await track('2'), await track('3'))
    console.log('identical tracking')
    await press('2')
    for (const scenario of ['wall', 'wide', 'range']) {
      const before = await place(scenario === 'range' ? 45 : 14, scenario === 'wide' ? 6 : 0)
      if (scenario === 'wall') await wall()
      if (scenario === 'wide') {
        await press('f')
        await p.evaluate(() => fixture.aim(0))
        await frame(2)
      }
      await cast()
      const st = await frame(50)
      console.log(scenario, st.cast)
      assert.equal(st.cast, 'miss')
      assert.equal(+st.sp, 200 / 3)
      assert.equal(await p.locator('#spMeter .full').count(), 2)
      assert.equal(st.passives, before.passives)
      assert.equal(st.enemyHP, before.enemyHP)
      if (scenario === 'wide') await press('f')
    }
    await cinema('ranged')
    await select(3)
    const out = await place(13)
    await cast()
    const miss = await frame(34)
    assert.equal(miss.cast, 'miss')
    assert.equal(+miss.sp, 200 / 3)
    assert.equal(miss.enemyHP, out.enemyHP)
    await cinema('melee')
    await select(2)
    const ready = await place(14)
    assert.equal(ready.ultimate, 'area')
    await clip(16)
    const held = await cast()
    await p.keyboard.down('w')
    await p.keyboard.down('Shift')
    await press('Space')
    await press('r')
    await press('j')
    await p.evaluate(() => fixture.hurt(fixture.me, 500))
    const midway = await clip(75)
    console.log('channel', midway.cast, midway.pulses, midway.enemyStun, midway.location)
    assert.equal(midway.cast, 'area')
    assert.equal(+midway.sp, 0)
    assert.equal(midway.location, held.location)
    assert.equal(midway.hp, ready.hp)
    assert.ok(midway.locked && +midway.protection > 0 && !+midway.enemyProtection && +midway.enemyStun > 0)
    assert.ok(midway.enemyHP < ready.enemyHP && +midway.enemyDown === 0)
    await capture('area')
    await p.keyboard.up('Shift')
    await p.keyboard.up('w')
    const ending = await clip(124)
    console.log('final', ending.cast, ending.pulses, ending.enemyDown)
    assert.equal(ending.cast, 'complete')
    assert.equal(+ending.pulses, 21)
    assert.ok(+ending.enemyDown > 0)
    assert.equal(+ending.protection, 0)
    await clip(18)
    await place(14)
    await cast()
    const first = await frame(65)
    await p.evaluate(() => {
      fixture.bot.p.x += 25
    })
    const escaped = await frame(140)
    assert.equal(escaped.pulses, first.pulses)
    assert.ok(+escaped.enemyDown > 0)
    await place(14)
    await wall()
    await cast()
    const shield = await frame(207)
    assert.equal(+shield.pulses, 0)
    assert.equal(+shield.sp, 200 / 3)
    assert.equal(+shield.enemyDown, 0)
    assert.deepEqual(errors, [])
    console.log('PASS')
  } finally {
    if (video) {
      video.stdin.end()
      await done
    }
    await b.close()
    fs.unlinkSync(url)
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
