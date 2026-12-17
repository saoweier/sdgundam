// This launcher only selects files on the bundled game's local file input.
// No server, remote control port, or connection to the user's existing profile.
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { once } = require('node:events')
const { strict: assert } = require('node:assert')
const pageUrl = pathToFileURL(path.join(__dirname, 'index.html')).href
async function start(p, dir) {
  const files = ['GPackData.zdx', 'GPackData.zpk'].map((f) => path.resolve(dir, f))
  for (const f of files) fs.accessSync(f, fs.constants.R_OK)
  await p.goto(pageUrl)
  if (p.url() !== pageUrl) throw Error('打开本地游戏失败')
  await p.click('#import')
  await p.setInputFiles('#pack', files)
  await p.waitForFunction(() => !document.querySelector('#pack').disabled)
  if (!(await p.isVisible('#team'))) throw Error('当前资源包缺少预设机体。可在导入窗口手动选择。')
  await p.click('#team')
  await p.waitForFunction(() => !document.querySelector('#team').disabled, null, { timeout: 90000 })
  if (await p.isVisible('#library')) throw Error(await p.textContent('#feedback'))
}
async function verify(p) {
  assert.deepEqual(await p.locator('.pick span').allTextContents(), ['FSZY1', 'FENGLING1', 'KEXI1'])
  for (const [i, n] of [
    [2, 76],
    [1, 69],
    [0, 72],
  ]) {
    await p
      .locator('.pick')
      .nth(i)
      .evaluate((e) => e.click())
    await p.click('#review')
    assert.equal(await p.inputValue('#raw'), 'show')
    assert.equal(await p.locator('#raw option').count(), n + 2)
    for (const tag of ['run_forward', 'atk02_stay', 'boost_forward_02', 'jump_03']) {
      await p.selectOption('#raw', tag)
      await p.locator('.scrub input').fill('450')
    }
    await p.click('#return')
    await p.click('#go')
    await p.click('#stageGo')
    await p.keyboard.down('j')
    await p.keyboard.press('Shift')
    await p.waitForTimeout(380)
    await p.keyboard.up('j')
    await p.click('#pause')
    await p.getByText('退出本局', { exact: true }).click()
  }
  await p.click('#import')
  await p.fill('#filter', 'fszysld')
  await p.click('#install')
  await p.waitForFunction(() => !document.querySelector('#install').disabled)
  assert.equal(await p.isVisible('#library'), true)
  await p.click('#restore')
  assert.equal(await p.textContent('h1'), '疾隼')
}
async function run() {
  const check = process.argv.includes('--check')
  const dir = process.env.ORBIT_PACK || 'D:/CEM'
  const profile =
    check || process.argv.includes('--preview')
      ? ''
      : path.join(process.env.LOCALAPPDATA, 'OrbitRush', 'Guest')
  const context = await chromium.launchPersistentContext(profile, {
    channel: 'chrome',
    headless: check,
    viewport: check ? { width: 844, height: 390 } : null,
    args: check ? ['--enable-unsafe-swiftshader'] : ['--start-maximized'],
    ignoreDefaultArgs: ['--enable-automation'],
  })
  const p = context.pages()[0] || (await context.newPage())
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  try {
    await start(p, dir)
    if (process.argv.includes('--preview') && process.argv.includes('--combat'))
      await p
        .locator('.pick')
        .nth(2)
        .evaluate((e) => e.click())
    if (!check) {
      await p.bringToFront()
      await p.locator('#go').waitFor({ state: 'visible' })
      fs.writeFileSync(
        path.join(process.env.LOCALAPPDATA, 'OrbitRush', 'ready.json'),
        JSON.stringify({
          time: new Date(),
          pid: process.pid,
          roster: await p.locator('.pick span').allTextContents(),
          squads: await p.locator('#quick option').count(),
          maps: await p.locator('#stageSelect option').count(),
          stage: await p.textContent('#map b'),
        }),
      )
    }
    console.log('已进入机库，可以打开我的房间或扭蛋机。')
    if (check) {
      await verify(p)
      assert.deepEqual(errors, [])
      console.log('本地导入测试通过')
    } else {
      if (process.argv.includes('--show')) {
        await p.click('#review')
        await p.waitForFunction(() => document.querySelector('#raw').value === 'show')
        console.log('正在连播 FSZY1 的八组动作。')
      }
      await once(p, 'close')
    }
  } finally {
    await context.close()
  }
}
if (require.main === module)
  run().catch((err) => {
    console.error(err.message)
    process.exitCode = 1
  })
module.exports = { start }
