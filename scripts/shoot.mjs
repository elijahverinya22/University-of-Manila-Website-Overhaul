// Screenshot the running site at desktop and phone sizes, one viewport per image,
// using Edge/Chrome's DevTools protocol (no extra npm packages).
// Usage: node scripts/shoot.mjs [url]   (start `npm run preview` first)
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const URL_ = process.argv[2] ?? 'http://localhost:4173/'
const OUT = join(import.meta.dirname, '..', 'docs', 'screenshots')
const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
]
const SIZES = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
]
const PORT = 9333
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const exe = BROWSERS.find(existsSync)
if (!exe) throw new Error('No Edge/Chrome found')
mkdirSync(OUT, { recursive: true })
const browser = spawn(exe, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(OUT, '.profile')}`, 'about:blank',
])

try {
  let target
  for (let i = 0; i < 40 && !target; i++) {
    await sleep(250)
    try {
      target = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === 'page')
    } catch { /* browser still starting */ }
  }
  if (!target) throw new Error('Browser did not start')

  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r, { once: true }))
  let id = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data)
    if (pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
    }
  })
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
  const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result.value

  for (const s of SIZES) {
    await send('Emulation.setDeviceMetricsOverride', { width: s.width, height: s.height, deviceScaleFactor: 1, mobile: s.mobile })
    await send('Page.navigate', { url: URL_ })
    await sleep(2500)
    const total = await evaluate('document.documentElement.scrollHeight')
    const overflow = await evaluate('document.documentElement.scrollWidth - window.innerWidth')
    console.log(`${s.name}: page height ${total}px, horizontal overflow ${overflow}px`)
    let n = 0
    for (let y = 0; y < total && n < 40; y += s.height, n++) {
      await evaluate(`window.scrollTo({ top: ${y}, behavior: 'instant' })`)
      await sleep(900) // let reveal animations settle
      const { data } = await send('Page.captureScreenshot', { format: 'png' })
      writeFileSync(join(OUT, `${s.name}-${String(n).padStart(2, '0')}.png`), Buffer.from(data, 'base64'))
    }
    // Open the campus assistant and ask the first suggested question.
    await evaluate(`document.querySelector('.fab').click()`)
    await sleep(400)
    await evaluate(`document.querySelector('.chat-suggest .chip').click()`)
    await sleep(1200)
    const { data } = await send('Page.captureScreenshot', { format: 'png' })
    writeFileSync(join(OUT, `${s.name}-chat.png`), Buffer.from(data, 'base64'))
    console.log(`  saved ${n} shots + chat`)
  }
  ws.close()
} finally {
  browser.kill()
}
