const fs = require('node:fs')
const code = require('esbuild').buildSync({
  entryPoints: ['app.js'],
  bundle: true,
  minify: true,
  write: false,
  legalComments: 'inline',
  target: 'es2020',
}).outputFiles[0].text
const page = fs
  .readFileSync('shell.html', 'utf8')
  .replace('/*STYLE*/', () => fs.readFileSync('style.css', 'utf8'))
  .replace('/*APP*/', () => code.replace(/<\/script/gi, '<\\/script'))
fs.writeFileSync(
  'index.html',
  page + '\n<!-- ' + fs.readFileSync('node_modules/three/LICENSE', 'utf8') + ' -->',
)
fs.writeFileSync('THREE-LICENSE.txt', fs.readFileSync('node_modules/three/LICENSE'))
