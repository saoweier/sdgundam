export const stock = { S: [1, 0.4], A: [1, 0.75], B: [1, 1, 1 / 3], C: [1, 1, 1, 0.5] }
export const points = { S: 5, A: 4, B: 3, C: 2 }
export function rules(mode = 'duel', seconds = 90, own = 'A', rival = 'A') {
  const survival = mode === 'stock',
    timed = mode === 'points'
  const life = (rank) => (survival ? stock[rank] : timed ? null : [1, 1, 1])
  const mine = life(own),
    theirs = life(rival)
  return {
    seconds,
    mode,
    survival,
    timed,
    mine,
    theirs,
    label: mode === 'range' ? '击破 3 靶' : survival ? '剩余机数' : timed ? '常规战' : '先胜 3 分',
    score: (blue, red) =>
      survival ? [Math.max(0, mine.length - red), Math.max(0, theirs.length - blue)] : [blue, red],
    kill: timed ? points[rival] : 1,
    loss: timed ? points[own] : 1,
    end: (blue, red) => !timed && (blue >= theirs.length || red >= mine.length),
    outcome(blue, red, hp, enemyHP) {
      if (mode === 'range') return blue >= 3 ? 1 : -1
      if (!survival) return blue - red
      const left = (list, lost, fraction) =>
        lost >= list.length
          ? 0
          : list.slice(lost + 1).reduce((a, b) => a + b, 0) + Math.min(list[lost], fraction)
      return left(mine, red, hp) - left(theirs, blue, enemyHP)
    },
  }
}
