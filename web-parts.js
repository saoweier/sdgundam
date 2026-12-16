import { webTransform } from './web-codec.js'
// Retry a failed response or body independently of the other cached resources.
async function readResource(path, read, retry, cache = 'default') {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(path, { cache: attempt ? 'reload' : cache })
      if (!response.ok) throw Error('HTTP ' + response.status)
      return await read(response)
    } catch (err) {
      if (attempt >= 2) throw Error('资源下载失败，请重试 · ' + err.message)
      retry(attempt + 1)
      await new Promise((resolve) => setTimeout(resolve, 500 * 3 ** attempt))
    }
  }
}
export async function openOnline(report = () => {}, retry = () => {}) {
  const data = await readResource(
    './hangar.bin',
    (result) => new Response(result.body.pipeThrough(new DecompressionStream('gzip'))).json(),
    retry,
    'no-cache',
  )
  const { names, rows, files, urls, fxTable, sizes, deps } = data
  const catalog = new Map()
  for (const card of rows) if (!catalog.has(card.code)) catalog.set(card.code, card)
  catalog.byId = new Map(rows.map((row) => [row.id, row]))
  const active = new Map(),
    cached = new Map()
  let total = 0
  async function download(id) {
    const bytes = await readResource(
      './parts/' + urls[id],
      async (file) => {
        const data = new Uint8Array(await file.arrayBuffer())
        if (data.length !== sizes[id]) throw Error('未下载完整')
        return data
      },
      retry,
    )
    total += bytes.length
    cached.set(id, bytes)
    while (total > 32 * 1024 * 1024 && cached.size > 1) {
      const first = cached.keys().next().value
      total -= cached.get(first).length
      cached.delete(first)
    }
    report(id, bytes.length)
    return bytes
  }
  function chunk(id) {
    if (cached.has(id)) {
      const bytes = cached.get(id)
      cached.delete(id)
      cached.set(id, bytes)
      return bytes
    }
    if (!active.has(id))
      active.set(
        id,
        download(id).finally(() => active.delete(id)),
      )
    return active.get(id)
  }
  function preload(name) {
    if (!Object.hasOwn(deps, name)) throw Error('缺少资源 ' + name)
    return Promise.all(deps[name].map(chunk))
  }
  function sizeOf(names) {
    return [...new Set(names.flatMap((n) => deps[n]))].reduce((s, i) => s + sizes[i], 0)
  }
  return {
    online: true,
    names,
    catalog,
    fxTable,
    preload,
    sizeOf,
    async read(key) {
      if (!Object.hasOwn(files, key)) throw Error('缺少 ' + key)
      const [id, start, length] = files[key]
      const bytes = (await chunk(id)).subarray(start, start + length)
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
      const bytesOut = new Uint8Array(await new Response(stream).arrayBuffer())
      return /\.(ani|mod)$/.test(key) ? webTransform(bytesOut) : bytesOut
    },
  }
}
