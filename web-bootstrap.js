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
    const initial = [room.team[room.selected], 'map_' + stages[0].id]
    total = online.sizeOf(initial)
    await Promise.all(initial.map(online.preload))
    label.textContent = '正在装配机体与场地'
    bar.style.width = '92%'
    await assemble(room.team, room.selected)
    if (!mechs[selected].asset) throw Error(feedback.textContent)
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
  if (!pack?.online || !mechs[selected].asset) return openStages()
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
        if ((!solo || awakening(unit.card)) && unit.card.other) {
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
        let nextForm = null
        const base = (self || mechs[index]).asset.card
        if (base?.other) {
          const c = current.catalog.byId.get(base.nextId)
          if (c)
            try {
              const model = await load(c.code, c)
              const kit = room.kit(own)
              paint(model.asset, kit)
              nextForm = {
                model,
                unit: {
                  ...fitted(c, defaults[index < 0 ? selected : index], kit),
                  name: c.code.toUpperCase(),
                },
              }
            } catch (error) {
              console.warn('变形预装失败，进入战斗后重试', error.message)
            }
        }
        await switchStage(map)
        if (map !== mapIndex) throw Error('map')
        return { self, index, rival, dispose, nextForm }
      } catch (e) {
        dispose()
        throw e
      }
    },
    play({ self, index, rival, nextForm }, session) {
      if (self) equip(self, selected)
      else select(index)
      room.remember(mechs[selected].asset.id)
      opponent?.model.dispose()
      opponent = rival
      start(session, nextForm)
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
