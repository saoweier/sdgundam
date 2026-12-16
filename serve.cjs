// Only expose the standalone game on the selected LAN adapter.
const http = require('node:http'),
  os = require('node:os'),
  fs = require('node:fs')
let qr
try {
  qr = require('qrcode')
} catch (err) {
  if (err.code !== 'MODULE_NOT_FOUND') throw err
}
const ports = [5178, 5179, 5180]
const options = Object.entries(os.networkInterfaces()).flatMap(([name, ips]) =>
  ips
    .filter(
      (t) =>
        !t.internal &&
        t.family === 'IPv4' &&
        /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(t.address) &&
        !/virtual|WSL|Hyper-V|docker|VMware|vEthernet/i.test(name),
    )
    .map((t) => ({ name, ip: t.address })),
)
options.sort((a, b) => Number(/WLAN|Wi-Fi|无线/i.test(b.name)) - Number(/WLAN|Wi-Fi|无线/i.test(a.name)))
const host = process.argv[2] || options[0]?.ip || '127.0.0.1'
if (host !== '127.0.0.1' && !options.some((a) => a.ip === host)) throw Error('请选择本机的局域网地址')
const page = fs.readFileSync(__dirname + '/index.html')
const server = http.createServer((req, res) => {
  if (!['HEAD', 'GET'].includes(req.method) || !['/', '/index.html'].includes(req.url)) {
    res.writeHead(404)
    res.end()
    return
  }
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': page.length,
  })
  res.end(req.method === 'HEAD' ? '' : page)
})
function launch() {
  let port = ports.shift()
  server.listen(port, host, async () => {
    const url = 'http://' + host + ':' + port + '/'
    console.log('轨道突袭  /  ORBIT RUSH')
    if (host === '127.0.0.1') console.log('没有适用的局域网地址，请检查电脑 Wi-Fi。当前仅供本机使用。')
    else console.log('使用同一局域网的手机打开下方网址。')
    console.log(url)
    if (qr) console.log(await qr.toString(url, { type: 'terminal', small: true, margin: 2 }))
    console.log('按 Ctrl+C 或关闭窗口停止分享。')
  })
}
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE' && ports.length) {
    server.removeAllListeners('listening')
    launch()
  } else throw e
})
launch()
