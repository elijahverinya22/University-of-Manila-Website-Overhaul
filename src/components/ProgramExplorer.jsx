import { useState } from 'react'
import { Icon } from './UI.jsx'

function duration(deg) {
  if (deg.years?.length > 0) return `${deg.years.length} years`
  if (deg.note && /^2-year program$/i.test(deg.note.trim())) return '2 years'
  if (deg.note && /^other programs$/i.test(deg.note.trim())) return 'Short course'
  return ''
}

function description(deg) {
  if (/^(2-year program|other programs)$/i.test((deg.note || '').trim())) return ''
  return deg.note || ''
}

function ProgramCard({ deg, onExplore, canExplore }) {
  const [q, setQ] = useState('')
  const majors = deg.majors || []
  const hits = q.trim() ? majors.filter((m) => m.toLowerCase().includes(q.trim().toLowerCase())) : majors
  const len = duration(deg)
  const note = description(deg)

  return (
    <article className="pex-card">
      <div className="pex-card-head">
        <div>
          {deg.unitTitle && <span className="pex-unit">{deg.unitTitle}</span>}
          <h3>{deg.name}</h3>
        </div>
        {len && <span className="pex-pill">{len}</span>}
      </div>

      {note && <p className="pex-note">{note}</p>}

      {majors.length > 0 && (
        <div className="pex-majors">
          <div className="pex-majors-head">
            <h4>Majors <span>({majors.length})</span></h4>
            {majors.length >= 8 && (
              <label className="pex-search">
                <span className="sr-only">Filter majors</span>
                <Icon name="search" size={15} />
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter majors" />
              </label>
            )}
          </div>
          {hits.length > 0 ? (
            <ul>{hits.map((m) => <li key={m}>{m}</li>)}</ul>
          ) : (
            <p className="pex-empty">No major matches “{q}”.</p>
          )}
        </div>
      )}

      {canExplore && (
        <button type="button" className="pex-link" onClick={onExplore}>
          Objectives &amp; Outcomes <Icon name="down" size={15} />
        </button>
      )}
    </article>
  )
}

export default function ProgramExplorer({ programs, onExplore, hasDetailTabs }) {
  return (
    <div className="pex-grid">
      {programs.map((deg, i) => (
        <ProgramCard
          key={`${deg.unitTitle || ''}-${deg.name}-${i}`}
          deg={deg}
          canExplore={hasDetailTabs(deg.unitIdx)}
          onExplore={() => onExplore(deg.unitIdx)}
        />
      ))}
    </div>
  )
}
