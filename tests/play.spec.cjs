const { test, expect } = require('@playwright/test')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs/promises')
const url = pathToFileURL(process.cwd() + '/index.html').href
const btn = (page, name) => page.getByRole('button', { name, exact: true })
async function chooseUnit(page, name) {
  await page.tap('#import')
  await page.selectOption('#basePick', { label: '内置机体 · ' + name })
  await expect(page.locator('#library')).not.toBeVisible()
}
test.beforeEach(async ({ page }) => {
  page.on('pageerror', (error) => {
    throw error
  })
  await page.goto(url)
})
test('竖屏选机、切图、查看资料和空战报', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const name of ['赤獠', '磐鲸', '疾隼']) {
    await chooseUnit(page, name)
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
  await page.tap('#go')
  await btn(page, '切换地图').tap()
  await expect(page.locator('#map b')).toHaveText('落日环站')
  await page.tap('#stageBack')
  await btn(page, '项目规划').tap()
  await expect(page.getByRole('link', { name: '新漫猫机体库' })).toHaveAttribute(
    'href',
    'https://www.sdganda.com/units',
  )
  await btn(page, '战报').tap()
  await expect(btn(page, '导出 CSV')).toBeDisabled()
  await btn(page, '返回机库').tap()
  await expect(btn(page, '出击')).toBeVisible()
})
test('触屏跳跃与推进消耗能量，暂停退出不留战报', async ({ page }) => {
  await chooseUnit(page, '赤獠')
  await page.tap('#go')
  await btn(page, '切换地图').tap()
  await page.tap('#stageGo')
  await btn(page, /跳跃/).tap()
  await expect(page.getByText(/推进\s+11[1-3] \/ 120/)).toBeVisible()
  await btn(page, /推进/).tap()
  await expect(page.getByText(/推进\s+10[3-5] \/ 120/)).toBeVisible()
  await btn(page, '暂停').tap()
  await btn(page, '继续对战').tap()
  await btn(page, '暂停').tap()
  await btn(page, '退出本局').tap()
  await btn(page, '战报').tap()
  await expect(btn(page, '导出 CSV')).toBeDisabled()
})
test('双指可同时移动与连射', async ({ page }) => {
  await page.tap('#go')
  await page.tap('#stageGo')
  const session = await page.context().newCDPSession(page)
  const stick = await page.getByLabel('移动摇杆').boundingBox()
  const fire = await btn(page, /射击/).boundingBox()
  const touches = [
    { id: 1, x: stick.x + stick.width * 0.5, y: stick.y + stick.height * 0.19 },
    { id: 2, x: fire.x + fire.width * 0.5, y: fire.y + fire.height * 0.5 },
  ]
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: touches })
  await expect(page.getByText(/^(?:[4-9]|10) m$/)).toBeVisible()
  await expect(page.getByText(/赤獠\s+1420/)).toHaveCount(0)
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
})
for (const dodge of [false, true])
  test((dodge ? '预警时跳跃' : '原地连射') + '完成后保留战报并导出 CSV', async ({ page }) => {
    await page.tap('#go')
    await page.tap('#stageGo')
    await page.keyboard.down('j')
    const result = page.getByRole('dialog')
    if (dodge) {
      const alert = page.getByText(/红圈预警/)
      for (let round = 0; round < 2; round++) {
        await expect(alert).toBeVisible({ timeout: 22000 })
        await expect(alert).toBeHidden({ timeout: 3000 })
        if (!(await result.isVisible())) await page.keyboard.press('Space')
      }
    }
    await expect(result).toBeVisible({ timeout: 95000 })
    await page.keyboard.up('j')
    await expect(result).toContainText(/胜利|战败|平局/)
    console.log(await result.innerText())
    await btn(page, '查看战报').tap()
    await expect(page.getByRole('row')).toHaveCount(2)
    await page.reload()
    await btn(page, '战报').tap()
    await expect(page.getByRole('row')).toHaveCount(2)
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.screenshot({ path: dodge ? 'test-results/jump-report.png' : 'test-results/hold-report.png' })
    const downloaded = page.waitForEvent('download')
    await btn(page, '导出 CSV').tap()
    let file = await downloaded
    let text = await fs.readFile(await file.path(), 'utf8')
    expect(text).toContain('疾隼,云港七号')
    expect(text).toMatch(/\d+%,[1-9]\d*,\d+,0/)
  })

test('每次预警起跳，满能量爆发并完成对局', async ({ page }) => {
  await page.tap('#go')
  await page.tap('#stageGo')
  await page.keyboard.down('j')
  const result = page.getByRole('dialog')
  const warning = page.getByText(/红圈预警/)
  const charged = btn(page, /爆发\s*100%/)
  let jumps = 0,
    skills = 0
  while (!(await result.isVisible())) {
    await expect
      .poll(
        async () => {
          if ((await result.isVisible()) || (await warning.isVisible()) || (await charged.isVisible()))
            return true

          return false
        },
        { intervals: [140], timeout: 30000 },
      )
      .toBeTruthy()
    if (await warning.isVisible()) {
      await expect(warning).toBeHidden({ timeout: 3000 })
      if (!(await result.isVisible())) {
        await page.keyboard.press('Space')
        jumps++
      }
    } else if (await charged.isVisible()) {
      await page.keyboard.press('l')
      skills++
      await expect(charged).toHaveCount(0)
    }
  }
  await page.keyboard.up('j')
  console.log(await result.innerText(), { jumps, skills })
  expect(jumps).toBeGreaterThan(0)
  expect(skills).toBeGreaterThan(0)
  await page.keyboard.press('Space')
  await expect(result).toBeVisible()
  await btn(page, '查看战报').tap()
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.screenshot({ path: 'test-results/combo-report.png' })
})

test('三台机体均能在动作预览中切换、定格和慢放', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const name of ['疾隼', '赤獠', '磐鲸']) {
    await chooseUnit(page, name)
    await btn(page, '动作预览').tap()
    const review = page.getByRole('region', { name: '动作预览' })
    await expect(review).toContainText(name)
    for (const label of ['待机', '行走', '开火', '推进', '跳跃', '近击', '爆发']) {
      const action = btn(page, label)
      await action.tap()
      await expect(action).toHaveAttribute('aria-pressed', 'true')
      await page.getByRole('slider').fill('375')
      await expect(btn(page, '播放')).toBeVisible()
    }
    await btn(page, '1×').tap()
    await btn(page, '0.5×').tap()
    await expect(btn(page, '0.25×')).toBeVisible()
    await btn(page, '播放').tap()
    await btn(page, '切换近景').tap()
    await btn(page, '复位').tap()
    await btn(page, '返回机库').tap()
    await expect(btn(page, '出击')).toBeVisible()
  }
})
