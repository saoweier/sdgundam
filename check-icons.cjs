const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(12000)
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    const shot = (name) => p.screenshot({ path: 'test-visual/local-ui-' + name + '.png' })
    await p.tap('#details')
    const textures = selector => p.locator(selector + ' canvas').evaluateAll(nodes => nodes.map(c => c.dataset.texture))
    await p.waitForFunction(() => document.querySelectorAll('#spec .weaponRow canvas').length === 4)
    assert.deepEqual(await textures('#spec .weaponRow'), ['0956','0958','0957','2088'])
    await p.locator('#spec').evaluate((el) => {
      el.scrollTop = el.scrollHeight
    })
    await shot('details')
    await p.tap('#panel button')
    await p.tap('#go')
    await p.tap('#stageGo')
    const slots = p.locator('#weapons button:visible')
    await p.waitForFunction(() => document.querySelector('#field').dataset.form === 'fszy1')
    for (const [index, key] of [
      [0, 'twin'],
      [1, 'beam'],
      [2, 'rail'],
    ]) {
      await slots.nth(index).tap()
      assert.equal(await p.getAttribute('#fire i', 'data-icon'), key)
      await p.waitForSelector('#fire canvas[data-texture="' + ['0956','0958','0957'][index] + '"]')
      assert.deepEqual(await textures('#weapons'), ['0956','0958','0957'])
      assert.deepEqual(await textures('#ult'), ['2088'])
      assert.equal(await slots.nth(index).getAttribute('aria-pressed'), 'true')
      assert.equal(await p.getAttribute('#field', 'data-weapon'), String(index + 1))
      assert.ok(await slots.nth(index).getAttribute('aria-label'))
      if (index === 1) await shot('beam')
    }
    await shot('rail')
    await p.tap('#fire')
    await p.waitForFunction(() => document.querySelector('#field').dataset.kind === 'shell')
    await shot('cooldown')
    for (const size of [
      [844, 390],
      [667, 375],
      [1080, 600],
    ]) {
      await p.setViewportSize({ width: size[0], height: size[1] })
      await p.waitForTimeout(150)
      assert.ok(
        await slots.evaluateAll((buttons) =>
          buttons.every((button) => {
            const r = button.getBoundingClientRect(),
              icon = button.querySelector('canvas').getBoundingClientRect(),
              ammo = button.querySelector('small').getBoundingClientRect()
            return (
              icon.width > 20 && icon.bottom <= ammo.top + 0.5 && r.left <= ammo.left && ammo.right <= r.right
            )
          }),
        ),
        size.join('x'),
      )
    }
    assert.deepEqual(errors, [])
    console.log('Touch selection, active art, firing, cooldown and icon layout passed')
  } finally {
    await b.close()
  }
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
