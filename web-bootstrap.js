import { openOnline } from './web-parts.js'
async function startOnline() {
  const boot = $('#boot'),
    label = $('#bootLabel'),
    bar = $('#bootMeter')
  let loaded = 0,
    total = 0
  try {
    if (!renderer) throw Error('请使用支持 WebGL 2 的浏览器')
    const online = await openOnline(
      (id, bytes) => {
        if (!boot.isConnected) return
        loaded += bytes
        const ratio = Math.min(1, loaded / total)
        label.textContent = '正在装载机库　' + Math.round(100 * ratio) + '%'
        bar.style.width = ratio * 85 + '%'
      },
      (attempt) => {
        if (boot.isConnected) label.textContent = '网络波动，重试未完成的资源　' + attempt + ' / 2'
      },
    )
    await $('#pack').onchange({ target: { files: [online], value: '' } })
    if (!room) throw Error('机库载入失败')
    const initial = [...room.team, 'map_0005']
    total = online.sizeOf(initial)
    await Promise.all(initial.map(online.preload))
    label.textContent = '正在装配机体与场地'
    bar.style.width = '92%'
    await $('#team').onclick()
    if (!mechs.every((m) => m.asset)) throw Error(feedback.textContent)
    bar.style.width = '100%'
    boot.remove()
    $('#go').firstChild.textContent = '对战大厅 '
    $('#go').setAttribute('aria-label', '对战大厅')
    $('#go').onclick = openHall
    if (/^#room=\d{6}$/.test(location.hash)) openHall()
    resize()
  } catch (e) {
    console.warn(e.message)
    label.textContent = e.message
    $('#bootRetry').hidden = false
    $('#bootRetry').onclick = () => location.reload()
    $('#bootSkip').hidden = false
    $('#bootSkip').onclick = () => boot.remove()
  }
}
startOnline()
import { lounge } from './lounge.js'
function openHall() {
  if (!pack?.online || !mechs[selected].asset) return start()
  const current = pack
  lounge({
    pack,
    maps,
    mapIndex,
    own: mechs[selected].asset.id,
    room,
    async prepare(own, enemy, map, solo, range, enemyKit) {
      const created = []
      const dispose = () => {
        for (const m of created) m.dispose()
      }
      try {
        const load = async (id, card) => {
          await current.preload(id)
          const a = await loadUnit(current, id, () => {}, card)
          try {
            const m = imported(a)
            created.push(m)
            return m
          } catch (e) {
            a.dispose()
            throw e
          }
        }
        await Promise.all([current.preload(own), current.preload(enemy)])
        const index = mechs.findIndex((m) => m.asset?.id === own)
        const self = index < 0 ? await load(own) : null
        const model = await load(enemy)
        paint(model.asset, enemyKit)
        const unit = { ...fitted(model.asset.card, defaults[1], enemyKit), name: enemy.toUpperCase() }
        const rival = { model, unit }
        if (range)
          rival.targets = [
            { model: await load(enemy), unit },
            { model: await load(enemy), unit },
          ]
        if (!solo && unit.card.other) {
          const c = current.catalog.byId.get(unit.card.nextId)
          if (c) {
            const altModel = await load(c.code, c)
            paint(altModel.asset, enemyKit)
            rival.alt = {
              model: altModel,
              unit: { ...fitted(c, defaults[1], enemyKit), name: c.code.toUpperCase() },
            }
          }
        }
        await switchStage(map)
        if (map !== mapIndex) throw Error('map')
        return { self, index, rival, dispose }
      } catch (e) {
        dispose()
        throw e
      }
    },
    play({ self, index, rival }, session) {
      if (self) equip(self, selected)
      else select(index)
      room.remember(mechs[selected].asset.id)
      opponent?.model.dispose()
      opponent = rival
      start(session)
    },
    back() {
      $('#modal').close()
      leave()
      opponent?.alt?.model.dispose()
      opponent?.targets?.forEach((rig) => rig.model.dispose())
      opponent?.model.dispose()
      opponent = null
    },
  })
}
