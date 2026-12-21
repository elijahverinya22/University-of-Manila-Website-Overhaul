import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView.js'
import { useIndicator } from '../hooks/useMotion.js'

const paths = {
  right:'M4 12h16m-7-7 7 7-7 7', left:'M20 12H4m7-7-7 7 7 7',
  up:'M5 12l7-7 7 7m-7-7v15', out:'M5 19 19 5M6 5h13v13',
  down:'m6 9 6 6 6-6', search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  close:'M5 5l14 14M5 19 19 5', menu:'M3 6h18M3 12h18M3 18h18',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  phone:'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z',
  book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
  cap:'m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
  list:'M8 5H4v17h16V5h-4M8 3h8v4H8zM8 12l1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3',
  wallet:'M21 9V6H4a2 2 0 0 1 0-4h13v4M2 4v15q0 2 2 2h17v-5m1-6h-6a3 3 0 0 0 0 6h6zM16 13h.5',
  calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1',
  hall:'m2 8 10-6 10 6H2Zm2 11h16M2 22h20M6 11v5m4-5v5m4-5v5m4-5v5',
  chat:'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4v-4a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
  check:'m4 12 5 5L20 6', plus:'M4 12h16M12 4v16',
  copy:'M9 9h10v12H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  zoomIn:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35M11 8v6M8 11h6',
  zoomOut:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35M8 11h6',
  expand:'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',
  access:'M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM3 8l9 2 9-2m-9 2v5m-5 7 5-7 5 7',
}

export function Icon({ name = 'right', size = 20 }) {
  return <svg data-icon={name} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength={name==='check'?1:undefined} d={paths[name]} /></svg>
}

export function Modal({ title, close, children, origin, onKeyDown }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    const trigger = origin && document.querySelector(origin)
    if (trigger) {
      const from = trigger.getBoundingClientRect()
      const to = el.getBoundingClientRect()
      el.style.setProperty('--origin', (from.x+from.width/2-to.x)+'px '+(from.y+from.height/2-to.y)+'px')
    }
    el.querySelector('input[type=search]')?.focus()
    return () => el.close()
  }, [origin])
  return <dialog onKeyDown={onKeyDown} ref={ref} className="overlay" aria-label={title} onCancel={e=>{e.preventDefault();close()}}
    onClick={e => { if (e.target === ref.current || e.target.closest('a')) close() }}>
    <div className="dialog-body">
      <div className="split"><h2>{title}</h2><button className="icon-btn" aria-label="Close" onClick={close}><Icon name="close"/></button></div>
      {children}
    </div>
  </dialog>
}

export function Lightbox({ photos, index, onChange, onClose }) {
  const ref = useRef(null)
  const stageRef = useRef(null)
  const zoomedRef = useRef(false)
  const photo = photos[index]
  const move = d => {
    zoomedRef.current = false
    stageRef.current?.classList.remove('is-zoomed')
    onChange((index + d + photos.length) % photos.length)
  }
  const toggleZoom = () => {
    zoomedRef.current = !zoomedRef.current
    stageRef.current?.classList.toggle('is-zoomed', zoomedRef.current)
    const btn = ref.current?.querySelector('.lightbox-zoom')
    if (btn) {
      btn.setAttribute('aria-pressed', String(zoomedRef.current))
      btn.querySelector('span').textContent = zoomedRef.current ? 'Reset Zoom' : 'Zoom In'
    }
  }
  useLayoutEffect(() => {
    const el = ref.current
    if (!el.open) el.showModal()
    return () => { if (el.open) el.close() }
  }, [])
  useLayoutEffect(() => {
    zoomedRef.current = false
    stageRef.current?.classList.remove('is-zoomed')
    const btn = ref.current?.querySelector('.lightbox-zoom')
    if (btn) {
      btn.setAttribute('aria-pressed', 'false')
      btn.querySelector('span').textContent = 'Zoom In'
    }
  }, [index])
  if (!photo) return null
  return <dialog ref={ref} className="lightbox" aria-label={photo.title}
    onCancel={e => { e.preventDefault(); onClose() }}
    onKeyDown={e => {
      if (e.key === 'ArrowRight' && photos.length > 1) move(1)
      if (e.key === 'ArrowLeft' && photos.length > 1) move(-1)
      if (e.key === '+' || e.key === '=') toggleZoom()
    }}
    onClick={e => { if (e.target === ref.current || e.target === stageRef.current) onClose() }}>
    <div className="lightbox-topbar">
      <div className="lightbox-meta">
        <strong className="lightbox-label">{photo.title}</strong>
        {photos.length > 1 && <span className="lightbox-count" aria-live="polite">{index + 1} / {photos.length}</span>}
      </div>
      <div className="lightbox-actions">
        <button type="button" className="lightbox-btn lightbox-zoom" aria-pressed="false" onClick={toggleZoom}>
          <Icon name="zoomIn" size={18} /><span>Zoom In</span>
        </button>
        <button type="button" className="lightbox-close" aria-label="Close photo" onClick={onClose}>
          <Icon name="close" size={22} />
        </button>
      </div>
    </div>
    <div ref={stageRef} className="lightbox-stage">
      {photos.length > 1 && <button type="button" className="lightbox-arrow prev" aria-label="Previous photo" onClick={() => move(-1)}>
        <Icon name="left" size={24} />
      </button>}
      <img key={photo.src} src={photo.src} alt={photo.alt || photo.title} onClick={toggleZoom} />
      {photos.length > 1 && <button type="button" className="lightbox-arrow next" aria-label="Next photo" onClick={() => move(1)}>
        <Icon name="right" size={24} />
      </button>}
    </div>
  </dialog>
}

export function PageTitle({ title, children }) {
  return <div className="page-title"><h1 className="display">{title}</h1>{children && <p className="lede">{children}</p>}</div>
}

export function PageBanner({ title, image, eyebrow, children, compact = false, className = '' }) {
  return (
    <header className={`tab-hero${compact ? ' is-compact' : ''}${className ? ` ${className}` : ''}`}>
      {image && (
        <img
          className="tab-hero-bg"
          src={`${import.meta.env.BASE_URL}${image}`}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
      )}
      <span className="tab-hero-scrim" aria-hidden="true" />
      <div className="tab-hero-inner">
        {eyebrow && <span className="tab-hero-eyebrow">{eyebrow}</span>}
        <h1 className="display">{title}</h1>
        {children && <div className="tab-hero-extra">{children}</div>}
      </div>
    </header>
  )
}

export function Field({ label, value, setValue, placeholder, focus }) {
  return <label className="find-field">
    <Icon name="search" size={23}/><span className="sr-only">{label}</span>
    <input type="search" autoFocus={focus} value={value} onChange={e=>setValue(e.target.value)} placeholder={placeholder}/>
  </label>
}

export function FilterStatus({ shown, total, noun = 'results', className = '' }) {
  return (
    <p className={`filter-status${className ? ` ${className}` : ''}`} role="status" aria-live="polite">
      Showing <strong>{shown}</strong> of {total} {noun}
    </p>
  )
}

export function EmptyState({ message, suggestions = [], onPick, onClear, clearLabel = 'Clear search' }) {
  return (
    <div className="empty-state" role="status">
      <p className="empty-state-msg">{message}</p>
      {suggestions.length > 0 && (
        <div className="empty-state-chips" role="group" aria-label="Suggested searches">
          {suggestions.map((s) => <button key={s} type="button" className="chip" onClick={() => onPick(s)}>{s}</button>)}
        </div>
      )}
      <button type="button" className="btn btn-ghost" onClick={onClear}>{clearLabel}</button>
    </div>
  )
}

export function useTween(target, still) {
  const [value, setValue] = useState(target)
  const shown = useRef(target)
  useEffect(() => {
    if (still || shown.current === target) { shown.current = target; setValue(target); return }
    const from = shown.current
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 260)
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)))
      shown.current = v
      setValue(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, still])
  return value
}

export function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...props }) {
  const [ref, inView] = useInView({ threshold: 0.08 })
  const mergedStyle = delay ? { ...style, '--reveal-delay': `${delay}ms` } : style
  return (
    <Tag ref={ref} className={`reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`} style={mergedStyle} {...props}>
      {children}
    </Tag>
  )
}

export function SlidingTabs({ tabs, active, onChange, label, className = '', style }) {
  const ref = useIndicator(active, '.is-active')
  const focusTab = (el) => {
    if (!el) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('still')
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' })
  }
  const onKeyDown = (e) => {
    const idx = tabs.findIndex((t) => t.id === active)
    if (idx < 0) return
    let next = -1
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    if (next >= 0) {
      e.preventDefault()
      onChange(tabs[next].id)
      const el = ref.current?.children[next]
      el?.focus()
      focusTab(el)
    }
  }
  return (
    <div ref={ref} className={`cp-tabs h-scroll-lock${className ? ` ${className}` : ''}`} role="tablist" aria-label={label} style={style} onKeyDown={onKeyDown}>
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={active === t.id}
          tabIndex={active === t.id ? 0 : -1}
          className={`cp-tab${active === t.id ? ' is-active' : ''}`}
          onClick={(e) => {
            onChange(t.id)
            focusTab(e.currentTarget)
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
