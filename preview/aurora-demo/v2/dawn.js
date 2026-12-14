// Keep the original delegated data-v2="chat" handler and its role/context gate.
const root = document.querySelector('#app')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const canvas = document.createElement('canvas')
const poster = new Image()
poster.alt = ''
poster.src = '../../sundi-engine/model-2.webp'
canvas.hidden = true
canvas.setAttribute('aria-hidden', 'true')
let touring = false
let button,
  renderer,
  pending = false,
  failed = false,
  last = 0,
  frame = 0,
  previous = 0,
  faded = false
const position = () =>
  Math.max(
    0,
    Math.min(
      window.scrollY,
      document.documentElement.scrollHeight - innerHeight,
    ),
  )
function paint(ms) {
  renderer.draw(ms, {
    calm: calm.matches,
    wave: 0,
    sleep: false,
    floating: true,
    x: 0,
    y: 0,
    angle: 0,
    scale: 114,
    puzzled: false,
    smile: false,
    blink: 0,
  })
}
function loop(ms) {
  frame = 0
  if (!renderer || !button || document.hidden || faded || calm.matches) return
  if (ms - last >= 1000 / 20) {
    paint(ms)
    last = ms
  }
  frame = requestAnimationFrame(loop)
}
function refresh() {
  cancelAnimationFrame(frame)
  if (!renderer || !button || faded || document.hidden || touring) return
  paint(performance.now())
  if (!calm.matches) frame = requestAnimationFrame(loop)
}
function dispose() {
  cancelAnimationFrame(frame)
  renderer?.dispose()
  renderer = null
  canvas.hidden = true
  poster.hidden = false
}
async function start() {
  if (
    !button ||
    renderer ||
    pending ||
    failed ||
    document.hidden ||
    navigator.connection?.saveData
  )
    return
  pending = true
  try {
    const context = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
    })
    if (!context) {
      failed = true
      return
    }
    const { createRenderer } = await import('./dawn-engine.js')
    if (!button || document.hidden || context.isContextLost()) return
    renderer = createRenderer(
      canvas,
      refresh,
      context,
      'assets/brand/sunday-logo-mark.png',
    )
    renderer.select(2)
    canvas.hidden = false
    renderer.resize(Math.min(devicePixelRatio, 2))
    refresh()
    poster.hidden = true
  } catch {
    failed = true
    dispose()
  } finally {
    pending = false
  }
}
function sync() {
  const next = root.querySelector('button.v2-ai-launch[data-v2="chat"]')
  if (next === button) return
  button = next
  if (!button) {
    dispose()
    return
  }
  button.classList.add('dawn')
  button.setAttribute('aria-label', 'SunDi · เปิดผู้ช่วย AI')
  button.setAttribute('aria-haspopup', 'dialog')
  button.replaceChildren(poster, canvas)
  previous = position()
  if (previous <= 1) faded = false
  button.toggleAttribute('data-faded', faded)
  if (renderer) refresh()
  else if ('requestIdleCallback' in window)
    requestIdleCallback(start, { timeout: 1200 })
  else setTimeout(start, 100)
}
function fade(value) {
  if (value === faded) return
  faded = value
  button?.toggleAttribute('data-faded', value)
  refresh()
}
window.addEventListener(
  'scroll',
  () => {
    const y = position()
    if (y <= 1) fade(false)
    else if (Math.abs(y - previous) < 3) return
    else fade(y > previous)
    previous = y
  },
  { passive: true },
)
window.addEventListener('hashchange', () => {
  previous = position()
  fade(false)
})
window.addEventListener('resize', () => {
  if (renderer) {
    renderer.resize(Math.min(devicePixelRatio, 2))
    refresh()
  }
})
calm.addEventListener('change', refresh)
document.addEventListener('visibilitychange', () => {
  refresh()
  if (!document.hidden) start()
})
window.addEventListener('pagehide', dispose)
window.addEventListener('pageshow', (e) => {
  if (e.persisted) start()
})
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  dispose()
})
canvas.addEventListener('webglcontextrestored', start)
new MutationObserver(sync).observe(root, { subtree: true, childList: true })
sync()

// The tour owns its own visible canvas. Suspend the hidden launcher until close.
new MutationObserver(() => {
  const open = !!document.querySelector('dialog.se-tour[open]')
  if (open === touring) return
  touring = open
  refresh()
}).observe(document.body, { childList: true, attributes: true, attributeFilter: ['open'], subtree: true })
