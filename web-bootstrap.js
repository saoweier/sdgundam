import {openOnline} from './web-parts.js'
async function startOnline(){
 const boot=$('#boot'),label=$('#bootLabel'),bar=$('#bootMeter')
 let loaded=0,total=0
 try{
  if(!renderer)throw Error('请使用支持 WebGL 2 的浏览器')
  const online=await openOnline((id,bytes)=>{
     if(!boot.isConnected)return
     loaded+=bytes
     const ratio=Math.min(1,loaded/total)
     label.textContent='正在装载机库　'+Math.round(100*ratio)+'%'
     bar.style.width=(ratio*85)+'%'
  })
  await $('#pack').onchange({target:{files:[online],value:''}})
  if(!room)throw Error('小队载入失败')
  const initial=[...room.team,'map_0005']
  total=online.sizeOf(initial)
  await Promise.all(initial.map(online.preload))
  label.textContent='正在装配机体与场地'
  bar.style.width='92%'
  await $('#team').onclick()
  if(!mechs.every(m=>m.asset))throw Error(feedback.textContent)
  bar.style.width='100%'
  boot.remove()
  resize()
 }catch(e){
  console.warn(e.message)
  label.textContent=e.message
  $('#bootRetry').hidden=false
  $('#bootRetry').onclick=()=>location.reload()
  $('#bootSkip').hidden=false
  $('#bootSkip').onclick=()=>boot.remove()
 }
}
startOnline()
