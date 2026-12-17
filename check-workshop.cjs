const { chromium } = require('playwright'),
  path = require('node:path'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
  const errors = [],
    key = 'orbitRush.collection.v1'
  p.on('pageerror', (e) => {
    console.error(e)
    errors.push(e.message)
  })
  p.setDefaultTimeout(process.env.ORBIT_LIVE_URL ? 90000 : 18000)
  const shot = (name) => p.screenshot({ path: 'test-visual/' + name + '.png' })
  try {
    if (!process.env.ORBIT_LIVE_URL)
      await p.route('https://orbit.test/**', (r) =>
        r.fulfill({
          path: path.resolve(
            process.env.ORBIT_WEB_DIST || 'test-visual/compact',
            new URL(r.request().url()).pathname.slice(1) || 'index.html',
          ),
        }),
      )
    await p.addInitScript((key) => {
      if (!localStorage.getItem(key))
        localStorage.setItem(
          key,
          JSON.stringify({
            tickets: 9,
            team: ['fszy1', 'fengling1', 'kexi1'],
            stars: ['fszy1'],
            stats: { fszy1: [12, 7] },
            selected: 0,
          }),
        )
    }, key)
    const boot = () =>
      p.waitForSelector('#boot', { state: 'detached', timeout: process.env.ORBIT_LIVE_URL ? 300000 : 75000 })
    await p.goto(process.env.ORBIT_LIVE_URL || 'https://orbit.test/')
    await boot()
    const state = () => p.evaluate((key) => JSON.parse(localStorage.getItem(key)), key)
    const inspect = async (selector) =>
      console.log(
        selector,
        await p
          .locator(selector)
          .evaluate((e) => [e.clientWidth, e.scrollWidth, e.clientHeight, e.scrollHeight]),
      )
    await p.tap('#roomOpen')
    assert.equal(await p.textContent('#tickets'), '9')
    await p.selectOption('#poolScope', 'all')
    assert.equal(await p.textContent('#fleetPage'), '1 / 79')
    await p.waitForFunction(() => document.querySelectorAll('#album canvas[data-model]').length === 6)
    await p.waitForSelector('#pilotModel:visible')
    assert.match(await p.innerText('#pilotBody'), /判定宽 1\.21/)
    for (const order of ['slim', 'wide']) {
      await p.selectOption('#unitOrder', order)
      const widths = await p.locator('#album .bayWidth').evaluateAll(nodes =>
        nodes.map(el => Number(el.textContent.slice(2))))
      assert.equal(widths.length, 6)
      assert.ok(widths.every((w, i) => !i || (order === 'slim' ? w >= widths[i-1] : w <= widths[i-1])))
    }
    await p.selectOption('#unitOrder', 'new')
    await p.waitForFunction(() => document.querySelectorAll('#album canvas[data-model]').length === 6)
    await shot('fleet')
    await inspect('#collection')
    await p.tap('#editFit')
    await p.waitForSelector('#paintView[data-loaded]')
    const old = await p.locator('#paintView').evaluate((c) => c.toDataURL())
    for (const [sel, i] of [
      ['part', 1],
      ['chip', 2],
      ['body', 1],
      ['leg', 3],
    ])
      await p.tap('#' + sel + 'Choices [data-choice="' + i + '"]')
    assert.notEqual(await p.locator('#paintView').evaluate((c) => c.toDataURL()), old)
    assert.equal(await p.locator('#fitValues .plus').count(), 1)
    assert.match(await p.innerText('#fitBody'), /1\.21/)
    await shot('workshop')
    await inspect('#factory')
    for (const [width, height] of [
      [568, 320],
      [667, 375],
      [1080, 600],
    ]) {
      await p.setViewportSize({ width, height })
      await inspect('#factory')
      const [meter, stage, controls] = await Promise.all(['.fitReadout','.fitStage','.fitPanel'].map(
        selector => p.locator(selector).boundingBox()))
      assert.ok(meter.x + meter.width <= stage.x + 1 && stage.x + stage.width <= controls.x + 1)
      await shot('workshop-' + width)
    }
    await p.tap('#fitSave')
    assert.equal((await state()).kits.fszy1, '1213')
    for (const [width, height] of [
      [1080, 600],
      [568, 320],
      [667, 375],
      [844, 390],
    ]) {
      await p.setViewportSize({ width, height })
      await inspect('#collection')
      await shot('fleet-' + width)
    }
    await p.tap('#editFit')
    await p.tap('#fitDefault')
    await p.tap('#fitClose')
    await p.tap('#saveTeam')
    assert.equal((await state()).kits.fszy1, '1213')
    await p.reload()
    await boot()
    assert.equal(await p.getAttribute('#hangar', 'data-kit'), '1213')
    assert.deepEqual((await state()).stats.fszy1, [12, 7])
    assert.deepEqual((await state()).stars, ['fszy1'])
    await p.tap('#go')
    await p.tap('#hallChange')
    await p.fill('#findUnit', 'fengling1')
    await p.tap('#album button[data-unit=fengling1]')
    await p.tap('#saveTeam')
    await p.waitForFunction(() => document.querySelector('#hallUnit').textContent.includes('风灵'))
    assert.equal((await state()).selected, 1)
    await p.tap('#hallChange')
    await p.fill('#findUnit', 'fszy1')
    await p.tap('#album button[data-unit=fszy1]')
    await p.tap('#saveTeam')
    await p.waitForFunction(() => document.querySelector('#hallConfig').textContent.includes('疾行'))
    await shot('workshop-hall')
    await p.tap('#cpuRoom')
    assert.equal(await p.inputValue('[name=seconds]'), '300')
    await p.selectOption('[name=rank]', 'ABC')
    assert.ok(await p.isEnabled('#roomAction'))
    assert.equal(await p.locator('#selfPick option[value=kexi1]').count(), 0)
    await p.selectOption('[name=rank]', 'BC')
    assert.ok(await p.isDisabled('#roomAction'))
    await shot('workshop-rule')
    await p.selectOption('[name=rank]', '')
    await p.tap('#roomFit')
    await p.tap('#chipChoices [data-choice="1"]')
    await p.tap('#fitSave')
    assert.equal(await p.getAttribute('#selfSeat', 'data-kit'), '1113')
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await shot('workshop-ready')
    await p.tap('#unready')
    assert.ok(await p.isEnabled('#roomFit'))
    await p.tap('#roomAction')
    await p.waitForSelector('#unready:visible')
    await p.tap('#roomAction')
    await p.waitForFunction(() => document.querySelector('#field').dataset.kit === '1113')
    assert.match(await p.innerText('#life b'), /16038/)
    assert.equal(await p.getAttribute('#field', 'data-chip-active'), 'false')
    await shot('workshop-match')
    await p.keyboard.down('j')
    await p.waitForFunction(() => document.querySelector('#field').dataset.chipActive === 'true')
    await p.keyboard.up('j')
    await shot('workshop-chip')
    assert.deepEqual(errors, [])
    console.log('Workshop OK')
  } catch (e) {
    await shot('workshop-error')
    throw e
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
