import { useState } from 'react'
import { Icon } from './UI.jsx'

function durationInfo(deg) {
  if (deg.years?.length > 0) return { num: String(deg.years.length), unit: deg.years.length === 1 ? 'Year' : 'Years' }
  if (deg.note && /^2-year program$/i.test(deg.note.trim())) return { num: '2', unit: 'Years' }
  if (deg.note && /^other programs$/i.test(deg.note.trim())) return { num: '', unit: 'Short Course' }
  return null
}

function description(deg) {
  if (/^(2-year program|other programs)$/i.test((deg.note || '').trim())) return ''
  return deg.note || ''
}

function ProgramRow({ deg, index }) {
  const [q, setQ] = useState('')
  const majors = deg.majors || []
  const hits = q.trim() ? majors.filter((m) => m.toLowerCase().includes(q.trim().toLowerCase())) : majors
  const dur = durationInfo(deg)
  const note = description(deg)

  return (
    <li className="pex-band-row">
      <div className="pex-band-idx">
        <span className="pex-band-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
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

      {dur && (
        <div className="pex-band-duration" aria-label={dur.num ? `${dur.num} ${dur.unit}` : dur.unit}>
          {dur.num && <span className="pex-dur-num">{dur.num}</span>}
          <span className="pex-dur-unit">{dur.unit}</span>
        </div>
      )}
    </li>
  )
}

export default function ProgramExplorer({ programs }) {
  return (
    <ol className="pex-band-list">
      {programs.map((deg, i) => (
        <ProgramRow
          key={`${deg.unitTitle || ''}-${deg.name}-${i}`}
          deg={deg}
          index={i}
        />
      ))}
    </ol>
  )
}
