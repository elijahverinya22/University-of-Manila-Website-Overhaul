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

function ProgramRow({ deg, index, onExplore, canExplore }) {
  const [q, setQ] = useState('')
  const majors = deg.majors || []
  const hits = q.trim() ? majors.filter((m) => m.toLowerCase().includes(q.trim().toLowerCase())) : majors
  const len = duration(deg)
  const note = description(deg)

  return (
    <li className="pex-band-row">
      <div className="pex-band-idx">
        <span className="pex-band-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        {len && <span className="pex-duration">{len}</span>}
      </div>

      <div className="pex-band-main">
        {deg.unitTitle && <span className="pex-unit-tag">{deg.unitTitle}</span>}
        <h3 className="pex-band-title">{deg.name}</h3>
        {note && <p className="pex-band-note">{note}</p>}

        {majors.length > 0 && (
          <div className="pex-band-majors">
            <div className="pex-band-majors-head">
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
      </div>

      {canExplore && (
        <div className="pex-band-action">
          <button type="button" className="pex-plaque-action" onClick={onExplore}>
            Objectives &amp; Outcomes <Icon name="down" size={16} />
          </button>
        </div>
      )}
    </li>
  )
}

export default function ProgramExplorer({ programs, onExplore, hasDetailTabs }) {
  return (
    <ol className="pex-band-list">
      {programs.map((deg, i) => (
        <ProgramRow
          key={`${deg.unitTitle || ''}-${deg.name}-${i}`}
          deg={deg}
          index={i}
          canExplore={hasDetailTabs(deg.unitIdx)}
          onExplore={() => onExplore(deg.unitIdx)}
        />
      ))}
    </ol>
  )
}
