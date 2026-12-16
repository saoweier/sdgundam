const fs = require('node:fs'),
  path = require('node:path'),
  es = require('esbuild')
const dist = path.resolve(process.env.ORBIT_WEB_DIST || '../OrbitRush-Private/dist')
const read = (n) => fs.readFileSync(n, 'utf8')
let main = read('app.js') + '\n' + read('web-bootstrap.js')
;(async () => {
  const js = await es.build({
    stdin: { contents: main, resolveDir: process.cwd() },
    bundle: true,
    minify: true,
    write: false,
    legalComments: 'inline',
    target: 'es2020',
  })
  const css =
    read('style.css') +
    '#boot{position:fixed;inset:0;z-index:10000;background:radial-gradient(ellipse at 50% 20%,#164574,transparent 64%),#07172f;display:flex;justify-content:center;align-items:center;flex-direction:column;color:#e5f6ff;font-size:16px}#boot h2{font:bold italic clamp(42px,7vw,74px)/1 Arial;letter-spacing:-.05em;margin:0 0 24px}#boot h2 em{color:#ff8239}#bootLine{width:min(78vw,350px);height:6px;background:#2b5174;transform:skew(-20deg);margin-bottom:16px}#bootMeter{display:block;width:2%;height:100%;background:#4ae3ff;transition:width .18s;box-shadow:0 0 12px #49d6ff}#boot button{background:#0b62cf;color:white;margin:12px 5px;padding:12px;border-radius:6px}#bootLabel{font-weight:600;letter-spacing:.07em}'
  const version = require('node:crypto')
    .createHash('sha256')
    .update(js.outputFiles[0].text)
    .digest('hex')
    .slice(0, 12)
  const html = read('shell.html')
    .replace(
      '<body>',
      '<body><section id="boot" role="status"><h2>ORBIT <em>RUSH</em></h2><div id="bootLine"><i id="bootMeter"></i></div><div id="bootLabel">正在连接机库</div><div><button id="bootRetry" hidden>重新加载</button><button id="bootSkip" hidden>基础版试玩</button></div></section>',
    )
    .replace('/*STYLE*/', () => css)
    .replace('<script>/*APP*/</script>', '<script src="./game.js?v=' + version + '"></script>')
    .replace('选入本地资源包后可以', '网页版可以')
    .replace('>导入机体</button>', '>机体库</button>')
    .replace('id="libTitle">导入机体', 'id="libTitle">机体库')
    .replace('选择资源包　.zdx + .zpk', '另选本地资源包')
    .replace('<button data-to="plan">', '<button data-to="plan" hidden>')
  fs.writeFileSync(path.join(dist, 'index.html'), html)
  fs.writeFileSync(
    path.join(dist, 'game.js'),
    js.outputFiles[0].text +
      '\n/*\n' +
      read('THREE-LICENSE.txt') +
      '\n' +
      read('node_modules/peerjs/LICENSE') +
      '*/',
  )
})().catch((e) => {
  console.error(e.message)
  process.exitCode = 1
})
