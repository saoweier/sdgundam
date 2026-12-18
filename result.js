import { time } from './data.js'
import { lit } from './world.js'
import { PerspectiveCamera } from 'three'
import art from './result-art.json'

const modes = { points: '常规战', stock: '死亡竞赛', range: '多目标训练', duel: '三分战' }

// Take the full-body shot alongside the hangar portrait. No network access
// or changes to the live combat rig at the end of a match.
const portraits = new WeakMap()
export function capturePilot(model, renderer) {
  const camera = new PerspectiveCamera(28, 1, 0.1, 100)
  camera.position.set(0, 2.95, 10.5)
  camera.lookAt(0, 1.9, 0)
  const scene = lit()
  scene.add(model)
  renderer.render(scene, camera)
  const pic = document.createElement('canvas')
  pic.width = pic.height = renderer.domElement.width
  pic.getContext('2d').drawImage(renderer.domElement, 0, 0)
  portraits.set(model, pic)
  model.removeFromParent()
}

function element(tag, cls, text) {
  const node = document.createElement(tag)
  node.className = cls
  if (text != null) node.textContent = text
  return node
}
function image(cls, src) {
  const pic = element('img', cls)
  pic.alt = ''
  pic.src = src
  return pic
}
function scoreDigits(value, cls) {
  const digits = element('b', cls)
  digits.setAttribute('aria-label', value)
  for (const digit of value) {
    const sprite = element('i', '')
    const col = (+digit + 9) % 10
    sprite.style.backgroundPositionX = col * 100 / 9 + '%'
    digits.append(sprite)
  }
  return digits
}
function sheet(title, rows) {
  const box = element('section', 'resultSheet')
  box.append(element('h3', '', title))
  for (const pairs of rows) {
    const row = element('div', 'resultRow')
    for (const [label, value] of pairs) {
      const cell = element('div', 'resultCell')
      cell.append(element('span', '', label), element('b', '', value))
      row.append(cell)
    }
    box.append(row)
  }
  return box
}
function pilotCard(name, reward, r) {
  const card = element('section', 'pilotResult')
  const { before, after } = reward || {}
  const bar = element('div', 'resultProgress')
  card.append(element('strong', '', name))
  if (after) {
    const up = after.level > before.level
    const amount = element('i', '')
    amount.style.setProperty('--from', (before.goal ? before.value * 100 / before.goal : 100) + '%')
    amount.style.width = (after.goal ? after.value * 100 / after.goal : 100) + '%'
    if (up) {
      amount.className = 'overflowLevel'
      card.append(image('levelStamp', art.level))
    }
    bar.append(element('span', '', after.title), element('div', 'xpTrack'), element('b', '', after.goal ? after.value + ' / ' + after.goal : 'MAX'))
    bar.children[1].append(amount)
    card.append(element('b', '', 'Lv. ' + after.level))
  } else {
    bar.append(element('span', '', r.name), element('b', '', modes[r.mode]))
  }
  card.append(bar)
  return card
}
export function showResult({ r, reward, model, name, actions, cancel }) {
  const modal = document.querySelector('#modal')
  const panel = modal.querySelector('#panel')
  const page = element('div', 'battleResult')
  const key = r.result === '平局' ? 'draw' : r.result === '胜利' ? 'win' : 'loss'
  page.dataset.outcome = key
  for (const part of ['digits','statsFrame','pilotFrame','platform','fill'])
    page.style.setProperty('--' + part, 'url("' + art[part] + '")')
  const heading = element('div', 'resultHeadline')
  heading.append(element('strong', '', '战斗结算'), element('small', '', 'BATTLE RESULT'),
    element('span', '', [modes[r.mode],r.mapName].join('　/　')), element('time', '', time(r.seconds)))
  const board = element('div', 'resultBoard')
  const left = element('div', 'resultLeft')
  const stamp = element('div', 'resultStamp')
  const title = element('h2', '', r.result)
  title.tabIndex = -1
  title.setAttribute('aria-label', r.result + '，比分 ' + r.score)
  const [ours, theirs] = r.score.split(' : ')
  const score = element('div', 'resultScore')
  score.setAttribute('aria-label', '我方 ' + ours + '，对方 ' + theirs)
  score.append(scoreDigits(ours, 'ourPoints'), element('span', '', ':'), scoreDigits(theirs, 'theirPoints'))
  const scoreBox = element('div', 'resultScoreBox')
  const caption = element('div', 'resultCaption')
  caption.append(element('span', '', '我方'), title, element('span', '', '对方'))
  scoreBox.append(score, caption)
  stamp.append(image('verdict', art[key]), scoreBox)
  const pedestal = element('div', 'resultUnit')
  const photo = portraits.get(model)
  if (photo) pedestal.append(photo)
  left.append(stamp, pedestal, pilotCard(name, reward, r))
  const right = element('div', 'resultRight')
  const fmt = value => Math.round(value).toLocaleString('zh-CN')
  const rate = r.shots ? Math.round(r.hits * 100 / r.shots) + '%' : '—'
  right.append(sheet('战斗记录', [
    [['击破', r.kills],['被击破', r.deaths]],
    [['造成伤害', fmt(r.damage)],['承受伤害', fmt(r.taken)]],
    [['射击命中', r.hits + ' / ' + r.shots],['推进', r.dashes + ' 次']],
    [['命中率', rate]],
  ]))
  if (reward) {
    right.append(sheet('结算奖励', [
      [['机体经验', '+' + reward.gain.xp + ' EXP']],
      [['扭蛋券', '+' + reward.gain.tickets + ' 张']],
      [['G 币总额', fmt(reward.gold) + ' G']],
      [['获得 G 币', '+' + reward.gain.gold + ' G']],
    ]))
  } else {
    right.append(sheet('对战信息', [
      [['模式', modes[r.mode]]],
      [['场地', r.mapName]],
      [['用时', time(r.seconds)]],
      [['结果', r.result]],
    ]))
  }
  board.append(left, right)
  const controls = element('div', 'resultControls')
  if (reward?.unlocked) controls.append(element('b', 'newAbility', '已解锁　' + reward.unlocked))
  else if (reward?.after?.next) controls.append(element('span', 'nextAbility', '下一级解锁　' + reward.after.next))
  if (reward?.volatile) controls.append(element('span', '', '进度仅本次有效'))
  for (const [text, action] of actions) {
    const button = element('button', '', text)
    button.onclick = () => {
      if (!modal.open) return
      modal.close()
      action()
    }
    controls.append(button)
  }
  page.append(heading, board, controls)
  panel.replaceChildren(page)
  modal.oncancel = e => {
    e.preventDefault()
    modal.close()
    cancel()
  }
  modal.showModal()
  title.focus({preventScroll:true})
}
