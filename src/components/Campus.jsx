import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { campus } from '../data/content.js'
import PhotoLens from './PhotoLens.jsx'

const GROUPS = ['All', 'Buildings', 'Student life']

export default function Campus() {
  const [group, setGroup] = useState('All')
  const [current, setCurrent] = useState(0)
  const trackRef = useRef(null)
  const pinRef = useRef(null)
  const [travel, setTravel] = useState(0) // how far the strip has to move sideways, in px
  const [free, setFree] = useState(false) // reduced motion: plain sideways scroller, no pinning

  const shots = useMemo(
    () => (group === 'All' ? campus : campus.filter((c) => c.group === group)),
    [group],
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setFree(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const pinned = !free && travel > 0

  // How far the strip can travel. This is the extra page height the section
  // reserves, so one page-scroll distance equals one trip through the photos.
  useLayoutEffect(() => {
    const track = trackRef.current
    const measure = () => setTravel(Math.max(0, track.scrollWidth - track.clientWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [shots])

  // Page scroll -> sideways position. While the section is pinned, progress
  // through its extra height is progress through the strip.
  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!pinned) return
    let raf = 0
    const update = () => {
      raf = 0
      const head = parseFloat(getComputedStyle(pin.firstChild).top) || 0
      const done = head - pin.getBoundingClientRect().top
      const t = Math.min(1, Math.max(0, done / travel))
      track.scrollLeft = t * (track.scrollWidth - track.clientWidth)
      pin.firstChild.style.setProperty('--p', t.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pinned, travel])

  // Which photo is closest to the left edge of the strip (drives the counter).
  useEffect(() => {
    const track = trackRef.current
    const onScroll = () => {
      const cards = [...track.children]
      const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).paddingLeft)
      let best = 0
      cards.forEach((c, i) => {
        if (Math.abs(c.getBoundingClientRect().left - left) < Math.abs(cards[best].getBoundingClientRect().left - left)) best = i
      })
      // At the very end the last card can't reach the left edge; count it as current.
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = cards.length - 1
      setCurrent(best)
    }
    onScroll()
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [shots])

  // A new filter starts the strip over from the first photo.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    trackRef.current.scrollLeft = 0
    setCurrent(0)
    if (pinRef.current && pinned) {
      const top = pinRef.current.getBoundingClientRect().top + window.scrollY
      const head = parseFloat(getComputedStyle(pinRef.current.firstChild).top) || 0
      window.scrollTo({ top: top - head, behavior: 'instant' })
    }
  }, [shots]) // eslint-disable-line react-hooks/exhaustive-deps

  // Arrow buttons: when pinned, move the page, and the page moves the strip.
  const go = (dir) => {
    const track = trackRef.current
    const next = Math.max(0, Math.min(shots.length - 1, current + dir))
    const card = track.children[next]
    if (!pinned) {
      card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
      return
    }
    const pad = parseFloat(getComputedStyle(track).paddingLeft)
    const max = track.scrollWidth - track.clientWidth
    const x = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - pad
    const head = parseFloat(getComputedStyle(pinRef.current.firstChild).top) || 0
    const pinTop = pinRef.current.getBoundingClientRect().top + window.scrollY - head
    window.scrollTo({ top: pinTop + (Math.min(x, max) / max) * travel, behavior: 'smooth' })
  }

  return (
    <section id="campus" className={`campus${pinned ? ' is-pinned' : ''}`} aria-labelledby="campus-title">
      <div className="campus-pin" ref={pinRef} style={{ '--travel': `${travel}px` }}>
      <div className="campus-stage">
      <div className="section-head row">
        <div>
          <h2 id="campus-title" className="display">Sampaloc, up close.</h2>
        </div>
        <div className="campus-controls">
          <div className="chips" role="group" aria-label="Filter photos">
            {GROUPS.map((g) => (
              <button
                key={g}
                className={`chip${group === g ? ' is-on' : ''}`}
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="campus-nav">
            <button className="icon-btn" onClick={() => go(-1)} disabled={current === 0} aria-label="Previous photo">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <span className="campus-count" aria-live="polite">
              {String(current + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
            </span>
            <button className="icon-btn" onClick={() => go(1)} disabled={current === shots.length - 1} aria-label="Next photo">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>

      <ul className="campus-track" ref={trackRef} tabIndex={0} aria-label="Campus photos">
        {shots.map((s, i) => (
          <li key={s.src} className={`shot${s.tall ? ' is-tall' : ''}${i === current ? ' is-current' : ''}`}>
            <figure>
              <div className="shot-img">
                <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                <PhotoLens src={s.src} />
              </div>
              <figcaption>
                <span className="shot-group">{s.group}</span>
                <strong>{s.title}</strong>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="campus-rail" aria-hidden="true"><span className="campus-rail-fill" /></div>
      <p className="photo-credit">Photos: University of Manila, um.edu.ph</p>
      </div>
      </div>
    </section>
  )
}
