const fs=require('fs'),es=require('esbuild')
const mod={}
const js=es.buildSync({stdin:{contents:fs.readFileSync('pack.js','utf8').replace('return { names, read }','return {names,read,entries}'),resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
new Function('module',js)(mod)
;(async()=>{
const files=await Promise.all(['zdx','zpk'].map(async ext=>{
 const f=await fs.openAsBlob('D:/CEM/GPackData.'+ext);f.name='GPackData.'+ext;return f
}))
const {entries}=await mod.exports.openPack(files)
fs.writeFileSync('test-visual/full-index.json',JSON.stringify(Object.fromEntries(entries)))
console.log(entries.size)
})()
