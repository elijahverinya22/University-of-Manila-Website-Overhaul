import { useId, useRef, useState } from 'react'

export default function ListDetail({ items, label, tone = 'light', className = '' }) {
  const [sel, setSel] = useState(0)
  const refs = useRef([])
  const uid = useId()
  const total = items.length

  const pick = (i) => { setSel(i); refs.current[i]?.focus() }
  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (step === undefined && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    pick(e.key === 'Home' ? 0 : e.key === 'End' ? total - 1 : (sel + step + total) % total)
  }

  return (
    <div className={`ld ld-${tone}${total === 1 ? ' is-single' : ''} ${className}`.trim()}>
      {total > 1 && (
        <div className="ld-list" role="tablist" aria-orientation="vertical" aria-label={label} onKeyDown={onKey}>
          {items.map((it, i) => (
            <button
              key={it.id}
              ref={(el) => { refs.current[i] = el }}
              type="button"
              role="tab"
              id={`${uid}-t${i}`}
              aria-selected={sel === i}
              aria-controls={`${uid}-p${i}`}
              tabIndex={sel === i ? 0 : -1}
              className={sel === i ? 'is-active' : ''}
              onClick={() => setSel(i)}
            >
              {it.meta && <span className="ld-meta">{it.meta}</span>}
              <span className="ld-label">{it.label}</span>
            </button>
          ))}
        </div>
      )}
      <div className="ld-panels">
        {items.map((it, i) => (
          <div
            key={it.id}
            id={`${uid}-p${i}`}
            role={total > 1 ? 'tabpanel' : undefined}
            aria-labelledby={total > 1 ? `${uid}-t${i}` : undefined}
            className={`ld-panel${sel === i ? ' is-on' : ''}`}
            inert={sel !== i}
          >
            {it.body}
          </div>
        ))}
      </div>
    </div>
  )
}
