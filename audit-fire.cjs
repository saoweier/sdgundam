const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const lib = {}
new Function('module', require('esbuild').buildSync({
  stdin: {resolveDir: __dirname, contents: [
    "export { openPack, model, animation } from './pack.js'",
    "export { openOnline } from './web-parts.js'",
    "export { compatible } from './roster.js'",
    "export { applyReference } from './reference.js'",
    "export { readCatalog, createRack, spendShot, tickRack, shotPower, tune } from './catalog.js'",
    "export { aimShot, canAim, nextShotDue } from './timing.js'",
    "export { bodyFor } from './body.js'",
    "export { family } from './collision.js'",
  ].join('\n')},
  format:'cjs', platform:'node', bundle:true, write:false,
}).outputFiles[0].text)(lib)
const { openPack, model, animation, openOnline, compatible, applyReference,
  readCatalog, createRack, spendShot, tickRack, shotPower, tune, aimShot, canAim, nextShotDue, family } = lib.exports
const dir = process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist'
global.fetch = async name => new Response(fs.readFileSync(path.resolve(dir, name)))

// Exercise the actual scheduler and cartridge accounting, including catch-up
// ticks, partial magazines, a single paid salvo and a change in firing speed.
function simulate(card, rack, slot, fps, rate, partial) {
  const w = {...rack[slot]}, plan = w.sequence[0]
  const count = plan.shots.length
  if (partial) w.ammo = 2
  const a = {u:tune(card,{}),rack:rack.map((other,i)=>i===slot?w:{...other}),
    mods:{rate,aux:1,reload:[1,1,1]}, action:{},windup:null}
  const label = [card.code,card.id,slot+1,fps,rate,partial].join('/')
  const expected = partial ? 2 : count
  let cost = 0, fired = 0
  for (let frame=0;frame<=Math.ceil(plan.interval*fps/rate)+2;frame++) {
    const now=frame/fps
    tickRack(a,1/fps)
    if (!canAim(w,rate,a.windup) || !aimShot(a,slot,now)) continue
    do {
      assert.equal(a.recoil.burstIndex, fired, label)
      assert.ok(Math.abs(frame-Math.ceil(plan.shots[fired]*fps/rate-1e-6))<1e-6,label)
      const before=w.ammo
      spendShot(a,slot,false)
      cost+=before-w.ammo
      assert.ok(w.ammo>=0 && shotPower(a,slot)>0,label)
      fired++
    } while(nextShotDue(a,now) && aimShot(a,slot,now))
    if (!a.windup) break
  }
  assert.equal(fired,expected,label)
  assert.equal(cost,w.grouped ? 1 : w.cap ? expected : 0,label)
}
;(async()=>{
  const client=await openPack(await Promise.all(['GPackData.zdx','GPackData.zpk'].map(async name =>
    Object.assign(await fs.openAsBlob(path.join(process.env.ORBIT_PACK || 'D:/CEM',name)), {name}))))
  client.catalog=await readCatalog(client)
  const web=await openOnline()
  const base=compatible(client).map(code=>client.catalog.get(code))
  const all=new Set(base)
  for(const c of base) if(c.other) all.add(client.catalog.byId.get(c.nextId))
  assert.equal(base.length,473)
  assert.equal(all.size,web.catalog.byId.size)
  applyReference(web.catalog)
  const bad = []
  const stats={base:base.length,cards:all.size,slots:0,bursts:0,paired:0,grouped:0,checks:0}
  const report=[['机体编号','模型','机体','出击或关联','变形编号','武器槽','武器编号','武器名称','类型','本地威力','弹量','攻速','表内间隔帧','动作','出膛依据','源动作帧','换算出膛帧60Hz','每轮发数','扣弹','每轮秒数','备注']]
  for (const c of all) {
    const row=web.catalog.byId.get(c.id)
    for (const key of ['code','nextId','hp','attack','defense','walk','gear','passives'])
      assert.deepEqual(JSON.parse(JSON.stringify(c[key])), row[key], c.code+' '+key)
    for (const key of ['response','capacity','burn','mobility','recovery','lockRange'])
      if (c[key]) assert.equal(c[key],row[key],c.code+' '+key)
    assert.equal(lib.exports.bodyFor(row).size,lib.exports.bodyFor(c).size,c.code+' body size')
  }
  for (const c of all) {
    const row=web.catalog.byId.get(c.id)
    // The compact export quantizes pose tracks. Compare event lists and
    // action lengths directly instead of comparing compressed geometry.
    const file='mdrs\\'+c.code+'.mod'
    const { geometry,nodes,refs,events }=model(await client.read(file))
    const online=model(await web.read(file))
    geometry.dispose()
    online.geometry.dispose()
    assert.deepEqual(events,online.events,c.code+' MOD')
    const clips=new Map()
    for(const [key,file] of refs) {
      if (!/tk\d+_/.test(key) || !key.includes('stay')) continue
      if (!c.gear.some(g=>g?.action===key) && !/^atk0[123]_stay$/.test(key)) continue
      const length=async (pack,rig)=>{
        try {return animation(await pack.read(file),rig).end} catch {return null}
      }
      const end=await length(client,nodes)
      assert.equal(online.refs.get(key),file,key)
      assert.equal(await length(web,online.nodes),end,c.code+' '+file)
      if (end===null) bad.push([c.code,key,file])
      else clips.set(key,{end})
    }
    const rack=createRack(row,{card:row,clips,fx:{events}})
    for(const [slot,w] of rack.entries()){
      const g=c.gear[slot]
      if (!g) continue
      stats.slots++
      const p=w.sequence[0], event=events.get(p.key)
      const fire=[...new Set(event?.fire)].sort((a,b)=>a-b)
      const ranged=!w.melee && !w.utility && !w.pod && g.power>1
      const notes=[]
      let source='',frames=[],cost=''
      if (ranged) {
        source='MOD'
        frames=fire
        if (!fire.length && p.inferred) {
          frames=[...new Set(event.audio.filter(v=>event.lights.some(l=>l.frame===v.frame)).map(v=>v.frame))].sort((a,b)=>a-b)
          source='枪声与闪光'
          stats.paired++
        } else if (!fire.length) source='估算'
        if (p.key!==g.action) notes.push('动作回退 '+g.action)
        if (frames.length>1) {
          assert.equal(p.shots.length,frames.length,c.code)
          assert.deepEqual(p.shots.map(t=>Math.round(t*60)),frames.map(f=>1+Math.ceil(f*2/g.factor-1e-5)))
          stats.bursts++
          if(w.grouped) stats.grouped++
          for (const fps of [15,30,60,120]) for(const rate of [1,1.25]) {
            simulate(row,rack,slot,fps,rate,false)
            stats.checks++
          }
          if(w.cap>=frames.length && frames.length>2 && w.full) {
            simulate(row,rack,slot,60,1,true)
            stats.checks++
          }
        }
        cost=w.grouped?'整轮扣1':w.cap?'逐发':'无限'
      }
      report.push([c.id,c.code,c.title,base.includes(c)?'出击':'关联',c.nextId||'',slot+1,g.id,g.name,
        w.utility?'utility':family(g),g.power,g.rounds,+g.factor.toFixed(4),g.intervalFrames,p.key,source,
        frames.join('/'),ranged?(p.shots||[p.first]).map(t=>Math.round(t*60)).join('/'):'',
        ranged?p.shots?.length||1:'',cost,+w.delay.toFixed(3),notes.join(' ')])
    }
  }
  assert.deepEqual(bad,[])
  const quote=v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"'
  fs.writeFileSync('Fire-Review.csv','\ufeff'+report.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n')
  console.log(stats, 'unsupported clips',bad.length,bad.slice(0,8))
})().catch(e=>{console.error(e);process.exitCode=1})
