import { useMemo, useState } from 'react'
import { programs } from '../data/content.js'
import CollegeMark, { COLLEGES } from './CollegeMark.jsx'

export default function Programs() {
  const [level, setLevel] = useState('Undergraduate')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const results = useMemo(() => {
    if (!q) return programs.filter((p) => p.level === level)
    // While searching, look across every level.
    return programs
      .map((p) => ({ ...p, items: p.items.filter((i) => i.toLowerCase().includes(q)) }))
      .filter((p) => p.items.length)
  }, [level, q])

  return (
    <section id="programs" className="programs" aria-labelledby="programs-title">
      <div className="section-head row">
        <div>
          <h2 id="programs-title" className="display">Programs</h2>
        </div>
        <label className="search">
          <span className="sr-only">Search programs</span>
          <input
            type="search"
            placeholder="Search: engineering, law, MBA…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {!q && (
        <div className="tabs" role="tablist" aria-label="Level">
          {programs.map((p) => (
            <button
              key={p.level}
              role="tab"
              aria-selected={level === p.level}
              className={`tab${level === p.level ? ' is-on' : ''}`}
              onClick={() => setLevel(p.level)}
            >
              {p.level}
              <sup>{p.items.length}</sup>
            </button>
          ))}
        </div>
      )}

      {results.length === 0 && (
        <p className="empty">No program matches “{query}”. Try the campus assistant in the corner.</p>
      )}

      {results.map((p) => (
        <div key={p.level} className={`program-block${p.figure && !q ? ' has-figure' : ''}`}>
          {q && <h3 className="program-level">{p.level}</h3>}
          <p className="program-note">{p.note}</p>
          {p.figure && !q && (
            <figure className={`program-figure${p.figure.emblem ? ' is-emblem' : ''}`}>
              {p.figure.emblem
                ? <CollegeMark name="School of Graduate Studies" className="graduate-mark" label="School of Graduate Studies mark" draw />
                : <img src={p.figure.src} alt={p.figure.alt} loading="lazy" decoding="async" />}
              <figcaption>{p.figure.caption}</figcaption>
            </figure>
          )}
          <ul className="program-list">
            {p.items.map((name, i) => (
              <li key={name} style={{ '--i': i }}>
                {COLLEGES[name] ? (
                  <CollegeMark name={name} variant="compact" className="pl-emblem" draw />
                ) : (
                  <span className="pl-index">{String(i + 1).padStart(2, '0')}</span>
                )}
                <span className="pl-name">{name}</span>
                <span className="pl-arrow" aria-hidden="true">→</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
