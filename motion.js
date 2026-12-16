import * as T from 'three'
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const smooth = (x) => {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
const windowed = (x, a, b, c, d) => smooth((x - a) / (b - a)) * (1 - smooth((x - c) / (d - c)))
const mix = (a, b, t) => a + (b - a) * t
const pi = Math.PI
export const poses = ['待机', '行走', '开火', '推进', '跳跃', '近击', '爆发']
export const periods = [4, 2, 2.3, 1.8, 2.1, 1.45, 2.5]
const styles = [
  { step: 1.88, stride: 0.343, lift: 0.223, angle: 0.43, kick: 0.111, fan: 0.304, bank: 0.19 },
  { step: 2.22, stride: 0.389, lift: 0.264, angle: 0.54, kick: 0.151, fan: 0.43, bank: 0.27 },
  { step: 1.46, stride: 0.296, lift: 0.187, angle: 0.29, kick: 0.223, fan: 0.132, bank: 0.11 },
]
export function animator(r, u) {
  const { root, base, chest, head, sides, index } = r,
    style = styles[index]
  let phase = 0,
    walk = 0,
    dirZ = 1,
    dirX = 0,
    ground = true,
    land = 10,
    shot = 10,
    strike = 10,
    charge = 10,
    drive = 10,
    hit = 10,
    side = 1,
    aim = 0
  function reset() {
    phase = walk = aim = dirX = 0
    dirZ = side = 1
    ground = true
    land = shot = strike = charge = drive = hit = 10
    pose(0)
  }
  // Both the gallery and combat controller sample the same articulated pose.
  function pose(t, opt = {}) {
    const {
      stride = 0,
      cycle = 0,
      x = 0,
      z = 1,
      jump = 0,
      thrust = 0,
      fire = 0,
      blast = 10,
      punch = 10,
      skill = 10,
      impact = 10,
      landing = 10,
      hand = 1,
      tilt = 0,
      lift = 0,
    } = opt
    const breath = Math.sin(t * 2.58),
      sway = Math.sin(cycle),
      bend = Math.cos(cycle * 2)
    const recoil = Math.exp(-blast * 14) * (1 + 0.39 * Math.sin(blast * 43)),
      flinch = windowed(impact, -0.02, 0.03, 0.064, 0.26)
    const wind = windowed(punch, 0, 0.073, 0.08, 0.161),
      extend = windowed(punch, 0.063, 0.154, 0.207, 0.458)
    const spread = windowed(skill, -0.06, 0.1, 0.22, 0.644)
    const crouch = windowed(landing, -0.035, 0.043, 0.061, 0.232)
    const flying = Math.max(thrust, jump)
    const run = stride * (1 - flying)
    base.position.set(
      -sway * run * 0.059,
      1.103 +
        0.022 * run * bend -
        0.055 * run -
        0.131 * crouch -
        0.049 * extend -
        0.046 * spread +
        lift +
        0.352 * thrust +
        0.107 * jump,
      0,
    )
    base.rotation.y = -0.107 * run * sway * z
    chest.position.set(0, 0.679 + 0.014 * breath - 0.042 * recoil, -0.07 * recoil)
    chest.rotation.order = 'YXZ'
    chest.rotation.set(
      0.026 +
        0.11 * run * z +
        0.18 * crouch +
        style.angle * thrust * z +
        0.104 * jump -
        0.152 * recoil -
        0.164 * flinch +
        0.152 * extend -
        0.137 * spread,
      0.216 * run * sway * z * (1 - fire) +
        (index === 1 ? 0.095 : 0.244) * fire * hand +
        0.61 * wind -
        0.83 * extend +
        0.15 * flinch,
      -0.043 * run * sway - style.bank * x * thrust - 0.048 * fire * hand + 0.07 * flinch,
    )
    head.rotation.set(
      -chest.rotation.x * 0.7 + 0.031 * Math.sin(t * 1.92) - tilt * 0.48,
      -chest.rotation.y * 0.76 + 0.056 * Math.sin(t * 1.23),
      -chest.rotation.z * 0.56,
    )
    for (let o of sides) {
      const s = o.s
      // A stance half-cycle translates the planted sole back; the return half-cycle clears the ground.
      const a = (cycle / (pi * 2) + (s === 1 ? 0 : 0.5)) % 1,
        swing = a > 0.5,
        f = (a * 2) % 1
      const progress = swing ? 2 * smooth(f) - 1 : 1 - 2 * f
      const step = progress * run * style.stride
      const ankleY = 0.282 + (swing ? style.lift * Math.sin(pi * f) * run : 0)
      const y = base.position.y - ankleY,
        dx = 0.109 + step * x * s,
        dz = step * z + 0.021 * s
      const joint = Math.acos(clamp(Math.hypot(y, dx, dz) / 0.9, 0, 1))
      const axis = -Math.atan2(dz, Math.hypot(y, dx))
      const hip = mix(axis - joint, s === 1 ? -0.62 + 0.58 * thrust * z : 0.143 + 0.44 * thrust * z, flying)
      const knee = mix(2 * joint, s === 1 ? 1.19 - 0.42 * thrust : 0.81 + 0.04 * thrust, flying)
      const roll = mix(Math.atan2(dx, y), 0.274 + x * s * 0.128, flying)
      o.thigh.rotation.order = 'ZXY'
      o.thigh.rotation.set(hip, 0, roll)
      o.knee.rotation.x = knee
      o.ankle.rotation.order = 'XZY'
      o.ankle.rotation.set(
        -hip - knee + 0.867 * flying + (swing ? 0.173 * run * Math.sin(f * 2 * pi) : 0),
        0.142,
        -roll,
      )
      o.skirt.rotation.x = -Math.max(0, -hip - 0.31) * 0.8 - 0.17
      // Shoulder armour has a separate pivot from the upper arm.
      let active = fire * (s === hand ? 1 : index === 2 ? 0.69 : index === 1 ? 0.81 : 0.21)
      let kick = recoil * (s === hand ? 1 : 0.21)
      let jab = s === -1 ? extend : 0
      let backswing = s === -1 ? wind : extend
      let elbow = -0.32 - 0.124 * run - 0.093 * breath
      let upper = 0.091 + progress * run * 0.52 * z + 0.128 * jump + 0.72 * thrust * z
      let target = -Math.PI / 2 - tilt - chest.rotation.x - 0.069
      elbow = mix(elbow, -0.376 - kick * 0.306, active)
      upper = mix(upper, target - elbow - style.kick * kick, active)
      upper = mix(upper, 0.613, backswing)
      upper = mix(upper, -1.542, jab)
      elbow = mix(elbow, -0.115, jab)
      upper = mix(upper, -1.18, spread)
      elbow = mix(elbow, -0.34, spread)
      const rollArm = 0.193 + 0.068 * run + 0.28 * flying + 0.034 * breath - 0.133 * active + 0.561 * spread
      o.upper.rotation.order = 'YZX'
      o.upper.rotation.set(upper, -s * chest.rotation.y * 0.92 - 0.031 * active + 0.339 * spread, rollArm)
      o.cap.rotation.z = 0.024 + 0.128 * flying + 0.05 * run * sway * s + 0.114 * active + 0.186 * spread
      o.cap.rotation.x = 0.045 * upper
      o.elbow.rotation.x = elbow
      o.hand.rotation.x = 0.039 - 0.064 * kick
      o.projector.position.y = -0.066 + style.kick * kick
      o.prism.scale.y = 0.09 + 0.91 * Math.max(active, spread)
      o.trace.visible = opt.demo && ((s === hand && blast < 0.112) || skill < 0.243)
      o.trace.scale.set(1, skill < 0.243 ? 2.23 : Math.max(0, 2.12 * (1 - blast / 0.112)), 1)
      o.flash.visible = (blast < 0.094 && s === hand) || (skill < 0.212 && o.projector.visible)
      o.flash.scale.setScalar(skill < 0.212 ? 1.65 : 0.36 + 0.78 * (1 - clamp(blast / 0.102)))
      o.wing.rotation.order = 'YXZ'
      o.wing.rotation.set(
        -0.083 + 0.061 * breath + 0.21 * thrust,
        s * (0.096 + 0.413 * thrust + 0.236 * jump),
        s * (0.057 + 0.029 * breath + style.fan * (flying + spread * 0.75)),
      )
      o.flap.rotation.z =
        index === 2 ? 0 : -0.48 - 0.83 * thrust - 0.32 * jump - 0.42 * spread + 0.052 * breath
      o.pod.rotation.set(0.26 + thrust * 0.702 + 0.14 * jump, 0.23 * s, -s * (0.137 + 0.123 * thrust))
      const flame = Math.max(thrust, jump * 0.72, spread * 0.8)
      o.jet.visible = flame > 0.012
      o.jet.scale.y = (0.82 + 0.13 * Math.sin(77 * t + s) + 1.116 * thrust) * flame
    }
  }
  function preview(k, t) {
    let p = t % periods[k],
      opt = {}
    if (k === 1) opt = { stride: 1, cycle: p * pi * 2 * [2, 2.5, 1.5][index] }
    if (k === 2) {
      const start = 0.36,
        interval = u.rate,
        limit = index === 2 ? 3 : index === 1 ? 5 : 7
      const n = clamp(Math.floor((p - start) / interval), 0, limit - 1)
      opt = {
        fire: windowed(p, 0.05, 0.345, 1.68, 2.17),
        blast: p < start ? 10 : p - start - n * interval,
        hand: index === 1 && n % 2 ? -1 : 1,
      }
    }
    if (k === 3) opt = { thrust: windowed(p, 0.18, 0.463, 1.07, 1.57), landing: p - 1.55 }
    if (k === 4) {
      let a = clamp((p - 0.294) / 1.156)
      opt = {
        jump: windowed(p, 0.228, 0.442, 1.253, 1.477),
        lift: 0.47 * 4 * a * (1 - a),
        landing: p - (p < 0.5 ? 0.096 : 1.449),
      }
    }
    if (k === 5) opt = { punch: (p - 0.324) * 0.61 }
    if (k === 6) opt = { skill: (p - 0.52) * 0.49 }
    pose(t, { ...opt, demo: true })
  }
  function advance(t, dt, a) {
    land += dt
    shot += dt
    strike += dt
    charge += dt
    drive += dt
    hit += dt
    if (!ground && a.ground) land = 0
    ground = a.ground
    let blend = 1 - Math.exp(-dt * 18)
    const speed = clamp(Math.hypot(a.x, a.z))
    if (speed > 0.03) {
      dirX = mix(dirX, a.x / speed, blend)
      dirZ = mix(dirZ, a.z / speed, blend)
    }
    walk = mix(walk, speed, blend)
    phase += style.step * dt * pi * 2 * walk
    if (a.dashStart) drive = 0
    if (a.boosting) drive = Math.min(0.18, drive)
    if (a.shot) {
      shot = 0
      side = index === 1 ? -side : 1
    }
    if (a.punch) strike = 0
    if (a.special) charge = 0
    if (a.hit) hit = 0
    aim = mix(aim, shot < Math.max(0.32, u.rate + 0.08) || a.trigger ? 1 : 0, blend)
    let fire = Math.max(aim, windowed(shot, -0.05, 0, 0.153, 0.304))
    pose(t, {
      stride: walk,
      cycle: phase,
      x: dirX,
      z: dirZ,
      jump: ground ? 0 : clamp((17.4 - a.vy) / 3 + 0.28),
      thrust: windowed(drive, -0.023, 0.053, 0.196, 0.346),
      fire,
      blast: shot,
      punch: strike,
      skill: charge,
      impact: hit,
      landing: land,
      hand: side,
      tilt: a.pitch,
    })
  }
  function origin() {
    return sides[side === 1 ? 1 : 0].port.getWorldPosition(new T.Vector3())
  }
  reset()
  return { root, reset, advance, preview, origin }
}
