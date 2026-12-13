import { useEffect, useRef } from 'react'

// The page's scrollbar: just a thumb, starting below the navbar.
// A native scrollbar always runs the full height of the window, so the native
// one is hidden (see the html rules in index.css) and this draws the thumb.
// The page still scrolls natively, so wheel, touch and keyboard are untouched.
const MIN = 48 // shortest thumb, in px

export default function ScrollThumb() {
  const zone = useRef(null)
  const thumb = useRef(null)

  useEffect(() => {
    const el = zone.current
    const th = thumb.current
    const ink = th.querySelector('.scroll-thumb-ink')
    const header = document.querySelector('.site-header')
    let raf = 0
    let dark = [] // { el, band } for every page section with a dark background
    let drag = null

    const metrics = () => {
      const top = header ? header.getBoundingClientRect().bottom : 0
      const trackH = window.innerHeight - Math.max(0, top)
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const thumbH = Math.max(MIN, Math.min(trackH, (trackH * window.innerHeight) / doc.scrollHeight))
      return { top: Math.max(0, top), trackH, scrollable, thumbH }
    }

    // A section counts as dark when its own background is opaque and dark.
    const isDark = (el) => {
      const c = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)
      if (!c || c.length < 3 || (c[3] !== undefined && +c[3] < 0.5)) return false
      return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255 < 0.4
    }
    const findDark = () => {
      dark.forEach((d) => d.band.remove())
      dark = [...document.querySelectorAll('main > *, footer')].filter(isDark).map((el) => {
        const band = document.createElement('div')
        ink.appendChild(band)
        return { el, band }
      })
    }

    // Where a dark section overlaps the thumb, paint that slice light. The
    // slice ends exactly on the section's edge, so the thumb splits in two colours.
    const paintBands = (thumbTop, thumbH) => {
      for (const { el, band } of dark) {
        const r = el.getBoundingClientRect()
        const a = Math.max(r.top, thumbTop)
        const b = Math.min(r.bottom, thumbTop + thumbH)
        band.style.display = b > a ? '' : 'none'
        if (b > a) { band.style.top = `${a - thumbTop}px`; band.style.height = `${b - a}px` }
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

    const onDown = (e) => {
      e.preventDefault()
      th.setPointerCapture(e.pointerId)
      drag = { y: e.clientY, scroll: window.scrollY }
      th.classList.add('is-drag')
      document.documentElement.style.scrollBehavior = 'auto' // dragging must not be eased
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
    window.addEventListener('resize', schedule)
    const ro = new ResizeObserver(() => { findDark(); schedule() }) // the page grows as sections lay out
    ro.observe(document.body)
    th.addEventListener('pointerdown', onDown)
    th.addEventListener('pointermove', onMove)
    th.addEventListener('pointerup', onUp)
    th.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(raf)
      dark.forEach((d) => d.band.remove()) // StrictMode mounts twice in dev; leave no stray bands
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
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
