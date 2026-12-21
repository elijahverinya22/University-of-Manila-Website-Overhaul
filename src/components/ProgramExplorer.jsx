import { useState } from 'react'
import { Icon } from './UI.jsx'

function duration(deg) {
  if (deg.years?.length > 0) return `${deg.years.length} Years`
  if (deg.note && /^2-year program$/i.test(deg.note.trim())) return '2 Years'
  if (deg.note && /^other programs$/i.test(deg.note.trim())) return 'Short Course'
  return ''
}

function description(deg) {
  if (/^(2-year program|other programs)$/i.test((deg.note || '').trim())) return ''
  return deg.note || ''
}

function ProgramPlaque({ deg, index, onExplore, canExplore }) {
  const [q, setQ] = useState('')
  const majors = deg.majors || []
  const hits = q.trim() ? majors.filter((m) => m.toLowerCase().includes(q.trim().toLowerCase())) : majors
  const len = duration(deg)
  const note = description(deg)

  return (
    <article className={`pex-plaque${majors.length > 0 ? ' has-majors' : ''}`}>
      <span className="pex-watermark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>

      <div className="pex-plaque-top">
        <span className="pex-crest" aria-hidden="true"><Icon name="cap" size={18} /></span>
        <div className="pex-plaque-tags">
          {len && <span className="pex-duration">{len}</span>}
          {deg.unitTitle && <span className="pex-unit-tag">{deg.unitTitle}</span>}
        </div>
      </div>

      <h3 className="pex-plaque-title">{deg.name}</h3>
      {note && <p className="pex-plaque-note">{note}</p>}

      {majors.length > 0 && (
        <div className="pex-majors-tray">
          <div className="pex-majors-head">
            <h4>Areas of Specialization <span>({majors.length})</span></h4>
            {majors.length >= 8 && (
              <label className="pex-search">
                <span className="sr-only">Filter majors</span>
                <Icon name="search" size={14} />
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
        <div className="pex-plaque-foot">
          <button type="button" className="pex-plaque-action" onClick={onExplore}>
            Explore Objectives &amp; Outcomes <Icon name="down" size={16} />
          </button>
        </div>
      )}
    </article>
  )
}

export default function ProgramExplorer({ programs, onExplore, hasDetailTabs }) {
  return (
    <div className={`pex-showcase${programs.length === 1 ? ' is-single' : ''}`}>
      {programs.map((deg, i) => (
        <ProgramPlaque
          key={`${deg.unitTitle || ''}-${deg.name}-${i}`}
          deg={deg}
          index={i}
          canExplore={hasDetailTabs(deg.unitIdx)}
          onExplore={() => onExplore(deg.unitIdx)}
        />
      ))}
    </div>
  )
}
