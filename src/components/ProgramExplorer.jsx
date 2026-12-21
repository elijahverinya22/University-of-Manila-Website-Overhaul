import { useState } from 'react'
import { Icon } from './UI.jsx'
import ListDetail from './ListDetail.jsx'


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

function ProgramBody({ deg, onExplore, canExplore }) {
  const [q, setQ] = useState('')
  const majors = deg.majors || []
  const hits = q.trim() ? majors.filter((m) => m.toLowerCase().includes(q.trim().toLowerCase())) : majors
  const len = duration(deg)
  const note = description(deg)
  return (
    <>
      <h3>{deg.name}</h3>
      {(deg.unitTitle || len) && (
        <p className="pex-meta">
          {len && <span className="pex-pill">{len}</span>}
          {deg.unitTitle && <span className="pex-unit">{deg.unitTitle}</span>}
        </p>
      )}
      {note && <p className="pex-note">{note}</p>}

      {deg.years?.length > 0 && (
        <ol className="pex-years" aria-label="Years of study">
          {deg.years.map((y, i) => <li key={y}><span>{i + 1}</span>{y}</li>)}
        </ol>
      )}

      {majors.length > 0 && (
        <div className="pex-majors">
          <div className="pex-majors-head">
            <h4>Majors <span>({majors.length})</span></h4>
            {majors.length >= 6 && (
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
        <button type="button" className="pex-go" onClick={onExplore}>
          See objectives and outcomes
          <Icon name="down" size={16} />
        </button>
      )}
    </>
  )
}

export default function ProgramExplorer({ programs, onExplore, hasDetailTabs }) {
  const items = programs.map((deg, i) => ({
    id: `${deg.unitTitle || ''}-${deg.name}-${i}`,
    label: deg.name,
    meta: duration(deg),
    body: <ProgramBody deg={deg} canExplore={hasDetailTabs(deg.unitIdx)} onExplore={() => onExplore(deg.unitIdx)} />,
  }))
  return <ListDetail items={items} label="Programs offered" className="pex" />
}
