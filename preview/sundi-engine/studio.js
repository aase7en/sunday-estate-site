const $ = (s) => document.querySelector(s),
  canvas = $('canvas'),
  frame = $('iframe'),
  stage = $('#stage')
const models = [...document.querySelectorAll('#models button')]
let style = 0
function select(i) {
  style = i
  models.forEach((b, j) => b.setAttribute('aria-pressed', j === i))
  $('#caption').textContent = [
    'วงอาทิตย์เรียบ · ทรงกลมคลาสสิก',
    'วงโคจรคู่ · หมวกทรงกว้าง หูฟังสีทอง',
    'แฉกแสงยามเช้า · ตัวเล็กและดวงตาโต',
  ][i]

  $('#poster').src = 'model-' + i + '.webp'
  $('#poster').alt = 'SunDi ' + models[i].textContent
  engine?.select(i)
  reset()
  invalidate()
}
const turn = $('#turn'),
  zoom = $('#zoom'),
  reduce = $('#reduce'),
  acts = [...document.querySelectorAll('#acts button')]
reduce.checked = matchMedia('(prefers-reduced-motion: reduce)').matches
let floating = true,
  moving = false,
  sleep = false,
  smile = false,
  puzzled = false,
  wave = 0,
  blink = 0,
  drag,
  x = 0,
  y = 0,
  docked = false
function reset() {
  turn.value = 0
  zoom.value = 100
  x = y = 0
}
function say(t) {
  $('#bubble').textContent = t
}
function act(i) {
  if (i !== 5) sleep = false
  if (i <= 1) {
    wave = performance.now() + 2000
    setTimeout(invalidate, 2010)
    say(i ? 'แล้วพบกันครับ' : 'สวัสดีครับ วันนี้ดูภาพรวมกันไหม?')
  }
  if (i === 2) {
    blink = performance.now() + 240
    setTimeout(invalidate, 250)
  }
  if (i === 3 || i === 4) {
    smile = i === 3
    puzzled = !smile
  }
  if (i === 5) {
    sleep = !sleep
    say(sleep ? 'พักสักครู่ครับ 💤' : 'พร้อมแล้วครับ')
  }
  if (i === 6) floating = !floating
  if (i === 7) moving = !moving
  if (i === 8) {
    reset()
    smile = puzzled = false
  }
  ;[sleep, floating, moving].forEach((v, j) =>
    acts[5 + j].setAttribute('aria-pressed', v),
  )
}
models.forEach((b, i) => (b.onclick = () => select(i)))
acts.forEach((b, i) => (b.onclick = () => act(i)))

const quality = $('#quality'),
  poster = $('#poster'),
  info = $('#quality-status')
let engine,
  ticket = 0,
  raf = 0,
  last = 0,
  dirty = true,
  idleTimer,
  automaticSleep = false
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
function invalidate() {
  dirty = true
  schedule()
}
function schedule() {
  if (engine && !raf && !document.hidden) raf = requestAnimationFrame(tick)
}
function tick(ms) {
  raf = 0
  if (!engine || document.hidden) return
  const calm = reduce.checked
  const transient = ms < wave || ms < blink
  if (
    dirty ||
    ms - last >= 1000 / (quality.value === 'high' && !docked ? 60 : 24)
  ) {
    engine.draw(ms, {
      calm,
      wave,
      sleep,
      floating,
      x,
      y,
      angle: +turn.value,
      scale: +zoom.value,
      puzzled,
      smile,
      blink,
    })
    last = ms
    dirty = false
  }
  if (!sleep && (!calm || transient)) schedule()
}
function resize() {
  engine?.resize(
    Math.min(
      devicePixelRatio,
      docked ? 1 : quality.value === 'high' ? 2 : 1.25,
    ),
  )
  invalidate()
}
function pause() {
  cancelAnimationFrame(raf)
  raf = 0
  clearTimeout(idleTimer)
}
function release() {
  ticket++
  pause()
  engine?.dispose()
  engine = null
}
function still(message) {
  release()
  canvas.hidden = true
  poster.hidden = false
  $('#controls').hidden = true
  for (const item of [turn, zoom, ...acts]) item.disabled = true
  info.textContent = message
  stage.dataset.mode = 'static'
}
async function configure() {
  still('กำลังเตรียมภาพ 3D')
  if (quality.value === 'static')
    return still('ภาพนิ่ง · เปลี่ยนแบบและเปิด Dashboard ได้')
  if (!window.WebGL2RenderingContext)
    return still('เครื่องนี้ไม่รองรับ WebGL 2 · ใช้ภาพนิ่ง')
  const request = ticket
  try {
    const context = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
    })
    if (!context || context.isContextLost())
      return still('เปิด WebGL 2 ไม่ได้ · ใช้ภาพนิ่ง')
    const { createRenderer } = await import('./engine.js')
    if (request !== ticket) return
    engine = createRenderer(canvas, invalidate, context)
    engine.select(style)
    canvas.hidden = false
    poster.hidden = true
    $('#controls').hidden = false
    for (const item of [turn, zoom, ...acts]) item.disabled = false
    stage.dataset.mode = quality.value
    info.textContent =
      quality.value === 'high'
        ? '3D ความละเอียดสูง'
        : '3D สมดุล · สูงสุด 24 เฟรมต่อวินาที'
    resize()
    activity()
  } catch {
    if (ticket === request)
      still('เปิด 3D ไม่สำเร็จ · ใช้ภาพนิ่ง เลือกโหมดใหม่เพื่อลองอีกครั้ง')
  }
}
function activity() {
  if (!engine || document.hidden) return
  if (automaticSleep) {
    automaticSleep = false
    sleep = false
    acts[5].setAttribute('aria-pressed', 'false')
  }
  clearTimeout(idleTimer)
  idleTimer = setTimeout(() => {
    if (!sleep) {
      automaticSleep = true
      sleep = true
      acts[5].setAttribute('aria-pressed', 'true')
      invalidate()
    }
  }, 45000)
  invalidate()
}
quality.value = navigator.connection?.saveData
  ? 'static'
  : matchMedia('(max-width: 800px)').matches ||
      navigator.hardwareConcurrency <= 4
    ? 'balanced'
    : 'high'
quality.onchange = configure
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  still('การแสดงผล 3D หยุดลง · ใช้ภาพนิ่ง')
})
canvas.addEventListener('webglcontextrestored', configure)
document.addEventListener('visibilitychange', () =>
  document.hidden ? pause() : activity(),
)
window.addEventListener('pagehide', release)
window.addEventListener('pageshow', (e) => {
  if (e.persisted) configure()
})
for (const event of ['pointerdown', 'input', 'keydown', 'click'])
  document.addEventListener(event, activity)
new ResizeObserver(resize).observe(canvas)
select(0)
act(0)
configure()
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId)
  drag = { a: e.clientX, b: e.clientY, x, y, r: +turn.value }
}
canvas.onpointermove = (e) => {
  if (!drag) return
  invalidate()
  const dx = e.clientX - drag.a,
    dy = e.clientY - drag.b
  if (moving) {
    x = clamp(drag.x + (dx * 5) / canvas.clientHeight, -1, 1)
    y = clamp(drag.y - (dy * 5) / canvas.clientHeight, -0.7, 0.7)
  } else
    turn.value = ((drag.r + (dx * 360) / canvas.clientWidth + 1260) % 360) - 180
}
canvas.onlostpointercapture = () => (drag = null)
canvas.onclick = () => {
  if (sleep) act(5)
}
$('form').onsubmit = (e) => {
  e.preventDefault()
  const input = $('form input')
  act(1)
  say(
    /ยอด|เงิน/.test(input.value)
      ? 'ดูยอดรับที่กราฟกระแสเงินสดได้ครับ'
      : 'ลองกด Spotlight เพื่อดูกราฟครับ',
  )
  input.value = ''
}
function sync() {
  if (frame.contentDocument)
    frame.contentDocument.documentElement.dataset.theme =
      document.body.classList.contains('dark') ? 'dark' : 'light'
}
$('#theme').onclick = () => {
  document.body.classList.toggle('dark')
  sync()
}
const beam = $('#beam')
function highlight() {
  const card = frame.contentDocument.querySelector('.cash')
  if (!card) {
    say('เลือกบัญชีจำลองเพื่อดูภาพรวมครับ')
    return
  }
  card.scrollIntoView({ block: 'center', behavior: 'instant' })
  const r = card.getBoundingClientRect()
  Object.assign(beam.style, {
    left: r.x + 'px',
    top: r.y + 'px',
    width: r.width + 'px',
    height: r.height + 'px',
  })
  beam.hidden = false
  say('กราฟนี้เปรียบเทียบยอดรับและจ่าย · ข้อมูลสมมติ')
}
let guided = false
let opener
function dock(guide) {
  opener = document.activeElement
  reset()
  docked = true
  guided = guide
  document.body.append(stage)
  document.body.classList.add('dock')
  $('#back').focus()
  say('ข้อมูลสมมติ · Aurora V2.38')
  frame.onload = () => {
    if (!docked) return
    const doc = frame.contentDocument
    function ready() {
      if (!doc.querySelector('.cash, .login-screen')) return
      observer.disconnect()
      sync()
      if (guided) highlight()
      const update = () => {
        if (!guided) return
        const card = doc.querySelector('.cash')
        if (!card) {
          beam.hidden = true
          return
        }
        const r = card.getBoundingClientRect()
        beam.style.top = r.y + 'px'
        beam.style.left = r.x + 'px'
      }
      doc.addEventListener('scroll', update, true)
    }
    const observer = new MutationObserver(ready)
    observer.observe(doc, { subtree: true, childList: true })
    ready()
  }
  frame.src = '../aurora-demo/v2/?release=2.38#overview'
}
$('#dash').onclick = $('#mini').onclick = () => dock(false)
$('#guide').onclick = () => dock(true)
$('#back').onclick = () => {
  guided = docked = false
  beam.hidden = true
  document.body.classList.remove('dock')
  $('main').prepend(stage)
  frame.removeAttribute('src')
  opener?.focus()
  say('กลับมาที่สตูดิโอแล้วครับ')
}
window.onresize = () => {
  if (guided) highlight()
}
