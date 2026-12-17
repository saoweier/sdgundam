import { showWeaponImage } from './weapon-images.js'
import { effectFor } from './weapon-effects.js'
import { family } from './collision.js'
// Original HUD silhouettes. Keep the markup independent of names read from the pack.
const cyan = '#63f5ff',
  gold = '#ffbf52',
  rose = '#ff8de1',
  mint = '#83ffc0',
  violet = '#cda4ff'
const art = {
  scatter: [
    gold,
    'M3 10h21l7 4v5l-7 4h-7l-5 7H5l5-8H3zm30 1h5v11h-5z',
    'M42 7l13-6 4 3-13 6zm0 7h20v5H42zm0 11 4-3 13 6-4 3z',
  ],
  saber: [
    rose,
    'M4 25 17 17l4 6-14 8H3zm10-11 4-2 9 14-4 2z',
    'M21 14 50 1h11l-8 8-28 11z',
    'M24 15 56 3 26 18z',
  ],
  twin: [
    rose,
    'M5 26 17 17l4 5-11 9H5zm8-13 4-2 10 13-4 2zM41 18l12 8 1 5h-5l-12-9zm-5 6 10-13 4 2-10 13z',
    'M20 14 42 1h11l-8 8-21 11zm16-3 15-8-9 8-6 3zM24 11 10 1h10l10 6zm13 5 4-3 2 2-4 5z',
    'M23 15 47 3 25 18zM13 3l13 6-2 1z',
  ],
  fist: [
    rose,
    'M16 15V6l4-3 4 3v9zm10 0V3l4-2 4 2v12zm10 0V6l4-2 4 2v9zm10 0V8l4-1 3 3v5zm-28 2h22l-4 5H25v2h13l5-7h10l-5 9-5 5H25l-7-6z',
    'M9 13h5v9H9zm-5 2h3v5H4zm20 12h20l-2 4H26z',
  ],
  beam: [
    cyan,
    'M3 10h12l4-4h15l5 4h7v9H32l-5 4h-7l-3 7h-7l4-11H9l-6 4zM22 1h12v3H22zm26 7h5v13h-5z',
    'M54 12h10v5H54zM17 12h19v4H17zM4 7h10v2H4z',
    'M18 13h15v2H18zm36 1h10v1H54z',
  ],
  heavy: [
    violet,
    'M3 7h13l4-5h24l6 6v15l-5 4H26l-5-5h-7l-5 6H3l4-9H3zm49-2h6v20h-6z',
    'M10 10h31v5H10zm20 8h11v5H30zm30-9h4v12h-4z',
    'M15 11h22v2H15z',
  ],
  rail: [
    gold,
    'M4 9h8l5-6h14v10H15v6h16v10H17l-5-6H4zm30-6h18v4H34zm0 22h18v4H34zM55 1h5v11h-5zm0 19h5v11h-5z',
    'M21 8h33v5H21zm0 11h33v5H21zM2 14h10v4H2z',
    'M29 9h21v2H29zm0 12h21v2H29z',
  ],
  rapid: [
    gold,
    'M13 10h17l6-3h9v6h12v6H45v6h-9l-6-3H13zM7 10h4v12H7z',
    'M4 1h22v5H4zm32 0h15l6 3-6 2H36zM4 26h22v5H4zm32 0h15l6 3-6 2H36zM59 11h4v10h-4z',
  ],
  rocket: [
    gold,
    'M13 17 23 6l10 1 11-4 17 2-11 12-13 5-7 9-14-2 7-5-4-10zm1 3 4 6-5 2-3-5z',
    'M43 4l18 1-12 12zM2 25l9-5-2 6-8 4zM3 17l14-5-4 5z',
  ],
  shell: [
    gold,
    'M14 11h28l7 2 11 8-12 5H14zM7 10h5v17H7z',
    'M41 11l9 2 10 8-12 5h-7zM4 3h24v4H4zm28 0h8v4h-8zM1 15h4v7H1z',
  ],
  pods: [
    violet,
    'M31 3 39 0l-4 8-16 15-9 1 4-8zM45 9l10-4-3 9-16 14-10 2 4-8z',
    'M12 7h12l-9 6H4zM48 20h13L48 30h-9zM5 25h6l-8 6z',
  ],
  repair: [mint, 'M27 1h10v10h10v10H37v10H27V21H17V11h10z', 'M6 7h8v4H9v10h5v4H6zm52 0v18h-8v-4h5V11h-5V7z'],
  enhance: [mint, 'M13 15 32 1l19 14H40l-8-6-8 6z', 'M13 30l19-14 19 14H40l-8-6-8 6z'],
  dash: [
    mint,
    'M15 2h10l13 14-13 14H15l13-14zm18 0h10l13 14-13 14H33l13-14z',
    'M2 7h13l3 4H2zm0 13h16l-3 4H2z',
  ],
  cloak: [
    mint,
    'M5 16Q22-3 44 7L39 11Q24 6 12 16l10 6-4 4zM59 16Q42 35 20 25l5-4q15 5 27-5l-10-6 4-4z',
    'M46 0h8L18 32h-8z',
  ],
  special: [
    gold,
    'M32 0l5 10 14-5-8 11 8 11-14-5-5 10-5-10-14 5 8-11-8-11 14 5z',
    'M2 14h15v4H2zm45 0h15v4H47z',
    'M32 9l6 7-6 7-6-7z',
  ],
}
export function weaponIcon(g, i, kind) {
  if (i === 3) return 'special'
  const n = g?.name || ''
  if (family(g) === 'pods') return 'pods'
  if (g?.power === 1 && effectFor(g)?.self) return effectFor(g).key === 'blink' ? 'dash' : 'enhance'
  if (g?.power === 0)
    return /修理/.test(n) ? 'repair' : /增幅/.test(n) ? 'enhance' : /突进/.test(n) ? 'dash' : 'cloak'
  if (g?.type === 1 || (!g && (kind === 'melee' || (!kind && i === 0)))) {
    if (/二刀|双刀|双剑|二剑|双刃|二把|双手剑/.test(n)) return 'twin'
    return /格斗|拳|踢|撞击|爪|冲撞|体术/.test(n) ? 'fist' : 'saber'
  }
  if (family(g) === 'scatter') return 'scatter'
  if (family(g) === 'cannon') return 'heavy'
  if (/磁轨|电磁加农|电磁炮|轨道炮/.test(n)) return 'rail'
  if (/导弹|飛彈|飞弹|火箭|火箭筒|榴弹/.test(n)) return 'rocket'
  if (/浮游|龙骑兵|无线式|线控/.test(n)) return 'pods'
  if (g?.type === 2 || (!g && ['rapid', 'shell'].includes(kind)))
    return kind === 'rapid' || /机枪|火神炮|加特林|格林炮|机关炮|速射|机炮|机铳/.test(n) ? 'rapid' : 'shell'
  if (g) return 'beam'
  return kind === 'heavy' || /加农|粒子炮|重炮|光束炮|高出力|高能量炮|发射器|破坏炮|最大出力/.test(n)
    ? 'heavy'
    : 'beam'
}
export function drawWeapon(el, key, gun) {
  const [color, body, lit, core] = art[key]
  el.dataset.icon = key
  el.style.setProperty('--accent', color)
  el.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 64 32" fill="currentColor"><path d="' +
    body +
    '"/><path fill="var(--accent)" d="' +
    lit +
    '"/>' +
    (core ? '<path fill="var(--core,#fff)" d="' + core + '"/>' : '') +
    '</svg>'
  showWeaponImage(el, gun)
}
