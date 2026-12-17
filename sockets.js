// MOD effect names and skeleton names can differ in spaces, separators
// or padding. Prefer an exact event binding, then the nearest named cue.
const simplify = (name) => name.toLowerCase().replace(/[ _-]/g, '').replace(/0+(\d+)$/, '$1')
export function weaponSockets(names) {
  const lookup = new Map()
  for (const name of names) lookup.set(simplify(name), name)
  function match(name) {
    const key = simplify(name)
    if (/^(null|sceneroot|bipcore|root)$/.test(key)) return
    if (names.has(name)) return name
    return lookup.get(key) || lookup.get(key + '1') || lookup.get(key.replace(/1$/, ''))
  }
  function find(event, frame) {
    const anchors = new Set()
    let nearest = Infinity
    for (const light of event?.lights || []) {
      const bone = match(light.bone)
      if (!bone) continue
      const diff = Math.abs(light.frame - frame)
      if (diff > nearest) continue
      if (diff < nearest) anchors.clear()
      nearest = diff
      anchors.add(bone)
    }
    return [...anchors]
  }
  function fallback(gun) {
    const n = gun?.name || ''
    const preferred = /浮游|浮遊|FANG|獠牙|INCOM|龙骑兵/i.test(n)
      ? ['funnel', 'fang', 'sp_fun', 'bit_move_core']
      : /投掷|回旋镖|手榴弹|飞刀|苦无|飞索|锚|短剑/.test(n)
        ? ['bipr03', 'bipr02']
        : /导弹|飞弹|火箭/.test(n)
          ? ['launcher', 'missile', 'bazooka']
          : /炮/.test(n)
            ? ['cannon', 'bazooka', 'mega', 'vulcan']
            : []
    return [...preferred, 'beam_rifle', 'rifle', 'machinegun', 'bazooka', 'gun', 'br', 'bipr03']
      .map(match).find(Boolean)
  }
  return { find, fallback }
}
