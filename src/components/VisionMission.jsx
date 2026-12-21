import { useId, useRef, useState } from 'react'

export default function VisionMission({ vision, mission, name = '', tone = 'light' }) {
  const [side, setSide] = useState(0)
  const uid = useId()
  const refs = useRef([])
  const items = [
    { k: 'Vision', text: vision },
    { k: 'Mission', text: mission },
  ]
  const onKey = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - side
    setSide(next)
    refs.current[next]?.focus()
  }
  return (
    <div className={`vm vm-${tone}`} data-side={side}>
      <div className="vm-switch" role="tablist" aria-label={`${name} vision and mission`.trim()} onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.k}
            ref={(el) => { refs.current[i] = el }}
            type="button"
            role="tab"
            id={`${uid}-t${i}`}
            aria-selected={side === i}
            aria-controls={`${uid}-p${i}`}
            tabIndex={side === i ? 0 : -1}
            onClick={() => setSide(i)}
          >
            {name ? `${name} ${it.k}` : it.k}
          </button>
        ))}
        <span className="vm-thumb" aria-hidden="true" />
      </div>
      <div className="vm-stage">
        {items.map((it, i) => (
          <p
            key={it.k}
            id={`${uid}-p${i}`}
            role="tabpanel"
            aria-labelledby={`${uid}-t${i}`}
            className={`vm-text${side === i ? ' is-on' : ''}`}
            inert={side !== i}
          >
            {it.text}
          </p>
        ))}
      </div>
    </div>
  )
}
