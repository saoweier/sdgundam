const { chromium } = require('playwright'),
  { start } = require('./local.cjs')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    require('node:fs').mkdirSync('test-visual', { recursive: true })
    const p = await b.newPage({ viewport: { width: 1080, height: 600 }, hasTouch: true })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (e) => {
      if (e.type() === 'error') console.log('ERR', e.text().slice(0, 400))
    })
    await p.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window)
      window.next = []
      window.requestAnimationFrame = (fn) => (window.frozen ? window.next.push(fn) : raf(fn))
      window.sounds = []
      const orig = AudioContext.prototype.decodeAudioData
      AudioContext.prototype.decodeAudioData = function (bytes) {
        return orig.call(this, bytes).then((buffer) => {
          window.sounds.push(buffer.duration)
          return buffer
        })
      }
    })
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    const shot = async (name) => p.screenshot({ path: 'test-visual/local-fx-' + name + '.png' })
    const click = (sel) => p.locator(sel).evaluate((e) => e.click())
    await p.click('#drawOpen')
    await p.setViewportSize({ width: 900, height: 430 })
    await p.waitForFunction(() => document.querySelectorAll('#boxPreview img[src]').length === 6)
    await shot('six-prizes')
    const pools = await p.evaluate(() => {
      const read = () => [...document.querySelectorAll('#boxPreview button')].map(el =>
        [el.dataset.unit, el.querySelector('strong').textContent])
      return [...document.querySelectorAll('.pools button')].map(button => {
        button.click()
        const boxes = []
        do {
          boxes.push(read())
          document.querySelector('#nextBox').click()
          if (boxes.length > 500) throw Error('Missing wraparound')
        } while (!document.querySelector('#boxName').textContent.startsWith('01 号机'))
        return boxes
      })
    })
    console.log('machines',pools.map(theme=>theme.length))
    const normal = new Set()
    for (const theme of pools) for (const box of theme) {
      assert.equal(new Set(box.map(([id])=>id)).size,6)
      assert.deepEqual(box.map(([,grade])=>grade[0]),['A','B','C','C','C','C'])
      for (const [id,grade] of box) {
        assert.doesNotMatch(grade, /S$/)
        normal.add(id)
      }
    }
    await p.setViewportSize({ width: 1080, height: 720 })
    await p.click('#storeTab')
    await p.waitForFunction(() => document.querySelectorAll('#offers img[src]').length === 5)
    await shot('store')
    await p.selectOption('#shopRank', 'exclusive')
    await p.waitForFunction(() => document.querySelectorAll('#offers img[src]').length === 5)
    await shot('exclusive')
    const exclusive = await p.evaluate(() => {
      const rows = []
      for (let i=0; i<100; i++) {
        for (const b of document.querySelectorAll('#offers button'))
          rows.push([b.dataset.unit,b.querySelector('strong').textContent])
        if (document.querySelector('#nextShop').disabled) break
        document.querySelector('#nextShop').click()
      }
      return rows
    })
    console.log('gacha',normal.size,'shop only',exclusive.length)
    for (const [id,grade] of exclusive) {
      assert.match(grade,/^S|S$/)
      assert.ok(!normal.has(id))
    }
    assert.equal(new Set([...normal,...exclusive.map(([id])=>id)]).size,473)
    await p.selectOption('#shopRank', '')
    await p.click('#nextShop')
    await p.fill('#shopQuery', 'fszy3')
    await p.waitForFunction(() => document.querySelector('#highlight img[src]'))
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('mobile-store')
    await p.click('#redeem')
    assert.equal(await p.textContent('#tickets'), '12')
    await p.click('#redeem')
    const after = Number(await p.textContent('#tickets'))
    assert.ok(after < 12)
    await p.click('#drawTab')
    assert.equal(await p.locator('#drawResults button').count(), 0)
    await p.locator('.pools button').nth(2).click()
    await p.click('#drawOne')
    await p.click('#yesDraw')
    await p.click('#skipDraw')
    await p.click('#finishDraw')
    assert.equal(Number(await p.textContent('#tickets')), after - 1)
    await p.waitForFunction(() => document.querySelector('#drawResults img[src]'))
    await shot('mobile-pool')
    await p.click('#roomClose')
    await start(p, process.env.ORBIT_PACK || 'D:/CEM')
    await p.click('#roomOpen')
    assert.equal(Number(await p.textContent('#tickets')), after - 1)
    assert.equal(await p.locator('#album button').count(), 6)
    console.log('shop and pool passed')
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e.stack)
  process.exitCode = 1
})
