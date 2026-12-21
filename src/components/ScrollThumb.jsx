import { useEffect, useRef } from 'react'

const MIN = 48

function luminance(r, g, b) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

function isDarkSurface(node) {
  const cs = getComputedStyle(node)
  if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.1) {
    return false
  }
  const c = cs.backgroundColor.match(/[\d.]+/g)
  if (c && c.length >= 3 && (c[3] === undefined || +c[3] >= 0.5)) {
    return luminance(+c[0], +c[1], +c[2]) < 0.42
  }
  const bgImg = cs.backgroundImage
  if (bgImg && bgImg.includes('gradient(')) {
    const stops = [...bgImg.matchAll(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/g)]
    const opaque = stops.filter((m) => m[4] === undefined || +m[4] >= 0.85)
    if (opaque.length > 0) {
      const avg = opaque.reduce((sum, m) => sum + luminance(+m[1], +m[2], +m[3]), 0) / opaque.length
      return avg < 0.42
    }
  }
  return false
}

export default function ScrollThumb() {
  const zone = useRef(null)
  const thumb = useRef(null)

  useEffect(() => {
    const el = zone.current
    const th = thumb.current
    const ink = th.querySelector('.scroll-thumb-ink')
    let raf = 0
    let refreshRaf = 0
    let dark = []
    let drag = null

    const metrics = () => {
      const header = document.querySelector('.mast')
      const top = header ? header.getBoundingClientRect().bottom : 0
      const footer = document.querySelector('footer')
      const footerTop = footer ? footer.getBoundingClientRect().top : window.innerHeight
      const bottom = Math.min(window.innerHeight, footerTop)
      const trackH = Math.max(MIN, bottom - Math.max(0, top))
      const contentH = footer ? footerTop + window.scrollY : document.documentElement.scrollHeight
      const scrollable = contentH - window.innerHeight
      const thumbH = Math.max(MIN, Math.min(trackH, (trackH * window.innerHeight) / contentH))
      return { top: Math.max(0, top), trackH, scrollable, thumbH }
    }

    const findDark = () => {
      dark.forEach((d) => d.band.remove())
      const thumbX = window.innerWidth - 8
      const candidates = [...document.querySelectorAll('main *, footer, .hero')].filter((node) => {
        if (node.offsetHeight < 24 || node.offsetWidth < 40) return false
        const r = node.getBoundingClientRect()
        if (r.left > thumbX || r.right < thumbX) return false
        return isDarkSurface(node)
      })
      const kept = candidates.filter((node) => !candidates.some((other) => other !== node && other.contains(node)))
      dark = kept.map((node) => {
        const band = document.createElement('div')
        ink.appendChild(band)
        return { el: node, band }
      })
    }

    const paintBands = (thumbTop, thumbH) => {
      for (const { el: node, band } of dark) {
        if (!node.isConnected) { band.style.display = 'none'; continue }
        const r = node.getBoundingClientRect()
        const a = Math.max(r.top, thumbTop)
        const b = Math.min(r.bottom, thumbTop + thumbH)
        band.style.display = b > a ? '' : 'none'
        if (b > a) {
          band.style.top = `${a - thumbTop}px`
          band.style.height = `${b - a}px`
        }
      }
    }

    const draw = () => {
      raf = 0
      const m = metrics()
      el.hidden = m.scrollable <= 1
      if (el.hidden) return
      el.style.top = `${m.top}px`
      th.style.height = `${m.thumbH}px`
      const t = Math.min(1, Math.max(0, window.scrollY / m.scrollable))
      const y = t * (m.trackH - m.thumbH)
      th.style.transform = `translateY(${y}px)`
      paintBands(m.top + y, m.thumbH)
    }

    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const scheduleRefresh = () => {
      if (refreshRaf) return
      refreshRaf = requestAnimationFrame(() => {
        refreshRaf = 0
        findDark()
        draw()
      })
    }

    const onDown = (e) => {
      e.preventDefault()
      th.setPointerCapture(e.pointerId)
      drag = { y: e.clientY, scroll: window.scrollY }
      th.classList.add('is-drag')
      document.documentElement.style.scrollBehavior = 'auto'
    }
    const onMove = (e) => {
      if (!drag) return
      const m = metrics()
      const room = m.trackH - m.thumbH
      if (room <= 0) return
      window.scrollTo(0, drag.scroll + ((e.clientY - drag.y) / room) * m.scrollable)
    }
    const onUp = () => {
      drag = null
      th.classList.remove('is-drag')
      document.documentElement.style.scrollBehavior = ''
    }

    findDark()
    draw()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', scheduleRefresh)
    window.addEventListener('hashchange', scheduleRefresh)
    window.addEventListener('load', scheduleRefresh)
    const ro = new ResizeObserver(scheduleRefresh)
    ro.observe(document.body)
    const mainEl = document.getElementById('main')
    const mo = new MutationObserver(scheduleRefresh)
    if (mainEl) {
      mo.observe(mainEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] })
    }
    const htmlMo = new MutationObserver(scheduleRefresh)
    htmlMo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    th.addEventListener('pointerdown', onDown)
    th.addEventListener('pointermove', onMove)
    th.addEventListener('pointerup', onUp)
    th.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(refreshRaf)
      dark.forEach((d) => d.band.remove())
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', scheduleRefresh)
      window.removeEventListener('hashchange', scheduleRefresh)
      window.removeEventListener('load', scheduleRefresh)
      ro.disconnect()
      mo.disconnect()
      htmlMo.disconnect()
      th.removeEventListener('pointerdown', onDown)
      th.removeEventListener('pointermove', onMove)
      th.removeEventListener('pointerup', onUp)
      th.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div className="scroll-zone" ref={zone} aria-hidden="true" hidden>
      <div className="scroll-thumb" ref={thumb}>
        <div className="scroll-thumb-ink" />
      </div>
    </div>
  )
}
