const es = require('esbuild'),
  fs = require('fs'),
  path = require('path'),
  { chromium } = require('playwright')
const ultimates = process.argv.includes('--ultimates')
const script = es
  .build({
    plugins: ultimates
      ? [
          {
            name: 'special-test',
            setup(build) {
              build.onLoad({ filter: /battle\.js$/ }, (file) => ({
                contents: fs
                  .readFileSync(file.path, 'utf8')
                  .replace('  return state\n}', '  state.fixture={me,bot,refresh,follow};return state\n}'),
              }))
            },
          },
        ]
      : [],
    stdin: {
      resolveDir: process.cwd(),
      contents: `
import {openPack,loadUnit} from './pack.js'
import {imported} from './imported.js'
import {units} from './data.js'
import {tune,readCatalog} from './catalog.js'
import {family,multiHits,downThreshold} from './collision.js'
import {compatible} from './roster.js'
import {battle} from './battle.js'
import {stages,loadStage} from './terrain.js'
import * as T from 'three'
window.prepare=async(files,combos)=>{
const pack=await openPack(files)
pack.catalog=await readCatalog(pack)
const store=new Map(), read=pack.read
pack.read=async key=>{
 const hit=store.get(key)
 if(hit)return hit.slice()
 const bytes=await read(key)
 if(bytes.length<=64000){
 if(store.size>=2000)store.delete(store.keys().next().value)
 store.set(key,bytes.slice())
 }
 return bytes
}
const defaults=units.map(x=>({...x}))
const camera=new T.PerspectiveCamera(53,2,.05,116)
const world=await loadStage(pack,stages[0])
const renderer=new T.WebGLRenderer()
renderer.setSize(256,128)
const noop=()=>{}
async function pilot(code,card){
const model=imported(await loadUnit(pack,code,noop,card))
return {model,unit:{...tune(model.asset.card,defaults[0]),name:code.toUpperCase()}}
}
const opponent=await pilot('fengling1')
const key=(code,down=true)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code}))
const field=document.querySelector('#field')
window.testUnit=async(code)=>{
let player,match
const row={code}
try{
player=await pilot(code)
units[0]=player.unit
let alt
match=battle({models:[player.model],loadOther:c=>(alt=(async()=>{
const card=pack.catalog.byId.get(c.nextId)
return pilot(card.code,card)
})()),opponent,world,selected:0,mapIndex:0,camera,beep:noop,sample:noop,silence:noop,popup:noop,exit:noop,finish:noop})
function run(n){
for(let i=0;i<n;i++){
 match.update(1/30)
 if(!Number.isFinite(camera.position.x+camera.position.y+camera.position.z+Number(field.dataset.distance)))throw Error('nonfinite')
}
}
if(match.fixture){
 const {me,bot,follow,refresh}=match.fixture
 const data=field.dataset
 const mode=data.ultimate
 row.moved=mode
 bot.p.copy(me.p)
 bot.p.z-=mode==='melee'?2.5:10
 bot.stun=bot.lockTime=1
 me.sp=100
 refresh(me,true)
 follow(.1)
 const hp=bot.hp
 key('KeyF')
 run(8)
 key('KeyL');key('KeyL',false)
 let film=false,rendered=false
 for(let i=0;i<365;i++){
   run(1)
   if(data.cast==='movie'){
     film=true
     if(!me.protected || !bot.protected || bot.hp!==hp)throw Error('演出期间无敌或血量异常')
   }
   if(!rendered && (film || +data.pulses>0)){
     renderer.render(world.scene,camera)
     rendered=true
   }
   if(['complete','hit','miss','cancel'].includes(data.cast))break
 }
 key('KeyF',false)
 row.slots=mode==='area'?data.pulses+' 段':film?'命中演出':data.cast
 row.form=hp-bot.hp
 if(!row.form || me.protected || (mode==='area'?film || !bot.down:!film || bot.protected))throw Error('结算异常 '+data.cast+' '+row.form)
 row.status='通过'
 return row
}
if(combos){
 const [one,,three]=player.unit.card.gear
 const tap=code=>{key(code);key(code,false)}
 const data=field.dataset
 key('KeyF')
 tap('Digit1')
 key('KeyW');key('ShiftLeft')
 for(let t=0;t<50 && (!data.distance || +data.distance>=4.2);t++)run(1)
 key('ShiftLeft',false);key('KeyW',false)
 tap('KeyJ')
 let total=0,last='',history=[],third=false
 for(let frame=0;frame<60;frame++){
   run(1)
   const part=data.meleeSlot+'-'+data.meleePart
   if(!data.meleeSlot || part===last)continue
   last=part
   const slot=+data.meleeSlot, stage=+data.meleePart
   const record=slot===1?one:three
   total+=record.stagger
   history.push(slot+'+'+record.stagger)
   row.slots=history.join(' ')
   row.moved=total
   if(total>=downThreshold){
     if(!(+data.enemyDown>0))throw Error('达到阈值未倒地')
     row.form='倒地'
     break
   }
   if(+data.stagger!==total || +data.enemyDown>0)throw Error('累计值不符 '+data.stagger)
   if(slot===1 && stage===multiHits(one)){tap('Digit3');tap('KeyJ')}
   if(slot===3){if(stage===multiHits(three)){third=true;break}}
 }
 key('KeyF',false)
 if(!row.form && !third)throw Error('未完成衔接 '+data.distance)
 row.form=row.form||'站立'
 row.status='通过'
 return row
}
key('KeyW');key('ShiftLeft');run(5);key('ShiftLeft',false);key('KeyW',false)
row.moved=field.dataset.motion
key('KeyF')
const slots=[]
for(const [idx,type] of player.model.weapons.entries()){
 if(!type)continue
 key('Digit'+(idx+1));key('Digit'+(idx+1),false)
 key('KeyJ');run(6)
 if(idx===1)renderer.render(world.scene,camera)
 key('KeyJ',false);run(19)
 if(+field.dataset.weapon!==idx+1)throw Error('slot '+idx)
 slots.push((idx+1)+'/'+family(player.unit.card.gear[idx],type))
}
key('KeyF',false)
row.slots=slots.join(' ')
row.form='-'
if(alt){
 try{const dest=await alt;key('KeyR');key('KeyR',false);run(25)
 row.form=field.dataset.form===dest.model.asset.id?field.dataset.form:'未切换'
 }catch(e){row.form='资源不支持 '+e.message}
}
renderer.render(world.scene,camera)
if(renderer.getContext().isContextLost())throw Error('lost WebGL')
row.status='通过'
}catch(e){row.status=e.message;row.trace=e.stack?.slice(0,320)}
finally{match?.dispose();player?.model.dispose()}
return row
}
return compatible(pack).filter(code=>{
 if(!combos)return true
 const gear=pack.catalog.get(code)?.gear
 return gear && family(gear[0])==='melee' && family(gear[2])==='melee'
})
}`,
    },
    bundle: true,
    write: false,
    format: 'iife',
  })
  .then((res) => res.outputFiles[0].text)
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } })
    p.on('pageerror', (e) => console.error(e.message))
    p.on('console', (m) => {
      if (m.type() === 'error') console.error(m.text().slice(0, 180))
    })
    await p.setContent(
      fs.readFileSync('shell.html', 'utf8').replace('/*STYLE*/', () => fs.readFileSync('style.css', 'utf8')),
    )
    await p.addScriptTag({ content: await script })
    await p.setInputFiles(
      '#pack',
      ['zdx', 'zpk'].map((s) => path.resolve(process.env.ORBIT_PACK || 'D:/CEM', 'GPackData.' + s)),
    )
    fs.mkdirSync('test-visual', { recursive: true })
    const combos = process.argv.includes('--combos')
    const codes = await p.evaluate((combos) => prepare(document.querySelector('#pack').files, combos), combos)
    const limit = Number(process.argv[2]) || codes.length
    const shard = Number(process.argv[3]) || 0,
      workers = Number(process.argv[4]) || 1
    const out = ultimates
      ? workers > 1
        ? 'test-visual/ultimate-part-' + shard + '.csv'
        : limit < codes.length
          ? 'test-visual/ultimate-sample.csv'
          : 'Ultimate-Validation.csv'
      : combos
        ? 'Combo-Validation.csv'
        : workers > 1
          ? 'test-visual/combat-part-' + shard + '.csv'
          : limit < codes.length
            ? 'test-visual/roster-sample.csv'
            : 'Combat-Validation.csv'
    fs.writeFileSync(
      out,
      ultimates
        ? '\ufeff机体,测试,类型,必杀表现,伤害\r\n'
        : combos
          ? '\ufeff机体,测试,累计倒地值,命中记录（槽位+倒地值）,状态\r\n'
          : '\ufeff机体,测试,移动,武器槽,切换结果\r\n',
    )
    let n = 0,
      failed = 0,
      swaps = 0
    for (const code of codes.slice(0, limit).filter((_, i) => i % workers === shard)) {
      const r = await p.evaluate((code) => testUnit(code), code)
      if (r.status !== '通过' || (!combos && /^(资源|未切换)/.test(r.form))) {
        console.log(code, r.trace)
        failed++
      }
      if (
        !ultimates &&
        !combos &&
        r.form &&
        r.form !== '-' &&
        !r.form.startsWith('资源') &&
        r.form !== '未切换'
      )
        swaps++
      fs.appendFileSync(
        out,
        [r.code, r.status, r.moved, r.slots, r.form]
          .map((x) => '"' + String(x || '').replaceAll('"', '""') + '"')
          .join(',') + '\r\n',
      )
      if (++n % 50 === 0) console.log(n, failed, swaps)
    }
    console.log('tested', n, 'errors', failed, 'forms', swaps)
    if (failed) process.exitCode = 1
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
