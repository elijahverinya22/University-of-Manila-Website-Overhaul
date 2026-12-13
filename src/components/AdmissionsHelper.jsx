import { useEffect, useMemo, useState } from 'react'
import { admissionSteps, applicantTypes, scholarships, tuitionRange } from '../data/content.js'

const STORAGE_KEY = 'um-admissions-v1'
const peso = (n) => `₱${n.toLocaleString('en-PH')}`

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

export default function AdmissionsHelper() {
  const saved = useMemo(loadSaved, [])
  const [typeId, setTypeId] = useState(saved.typeId ?? 'freshman')
  const [checked, setChecked] = useState(saved.checked ?? {}) // { [typeId]: number[] }
  const [perks, setPerks] = useState(saved.perks ?? [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ typeId, checked, perks }))
  }, [typeId, checked, perks])

  const type = applicantTypes.find((t) => t.id === typeId) ?? applicantTypes[0]
  const done = checked[typeId] ?? []
  const progress = done.length / type.requirements.length

  const toggleReq = (i) =>
    setChecked((c) => {
      const cur = c[typeId] ?? []
      return { ...c, [typeId]: cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i] }
    })

  const togglePerk = (id) =>
    setPerks((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const matches = scholarships.filter((s) => perks.includes(s.id))
  const bestPct = Math.max(0, ...matches.map((s) => s.pct ?? 0))
  const est = {
    min: Math.round(tuitionRange.min * (1 - bestPct / 100)),
    max: Math.round(tuitionRange.max * (1 - bestPct / 100)),
  }

  const R = 34
  const C = 2 * Math.PI * R

  return (
    <section id="admissions" className="admissions" aria-labelledby="admissions-title">
      <div className="section-head">
        <h2 id="admissions-title" className="display">Admissions,<br />step by step.</h2>
        <p className="lede">Tell us who you are. We&rsquo;ll build your checklist and estimate your tuition. Your progress is saved in this browser.</p>
      </div>

      <ol className="steps-rail" aria-label="UM admission process">
        {admissionSteps.map((s, i) => (
          <li key={s}><span>{i + 1}</span>{s}</li>
        ))}
      </ol>

      <div className="adm-grid">
        {/* 1. Who are you */}
        <div className="panel">
          <h3 className="panel-title"><b>1</b> I am a…</h3>
          <div className="type-list" role="radiogroup" aria-label="Applicant type">
            {applicantTypes.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={t.id === typeId}
                className={`type-card${t.id === typeId ? ' is-on' : ''}`}
                onClick={() => setTypeId(t.id)}
              >
                <strong>{t.label}</strong>
                <span>{t.blurb}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Checklist */}
        <div className="panel">
          <div className="panel-title-row">
            <h3 className="panel-title"><b>2</b> Your checklist</h3>
            <svg className="ring" viewBox="0 0 80 80" role="img" aria-label={`${Math.round(progress * 100)} percent complete`}>
              <circle cx="40" cy="40" r={R} className="ring-bg" />
              <circle
                cx="40" cy="40" r={R} className="ring-fg"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - progress)}
              />
              <text x="40" y="46" textAnchor="middle">{Math.round(progress * 100)}%</text>
            </svg>
          </div>
          <ul className="checklist">
            {type.requirements.map((r, i) => (
              <li key={r}>
                <label className={done.includes(i) ? 'is-done' : ''}>
                  <input type="checkbox" checked={done.includes(i)} onChange={() => toggleReq(i)} />
                  <span className="box" aria-hidden="true" />
                  <span>{r}</span>
                </label>
              </li>
            ))}
          </ul>
          {type.notes.map((n) => <p key={n} className="note">ⓘ {n}</p>)}
          {progress === 1 && <p className="celebrate">All set! Bring everything to the Admissions Office. 🎓</p>}
        </div>

        {/* 3. Tuition */}
        <div className="panel panel-dark">
          <h3 className="panel-title"><b>3</b> What will it cost?</h3>
          <p className="small">Tap everything that applies to you:</p>
          <div className="perk-list">
            {scholarships.map((s) => (
              <button
                key={s.id}
                aria-pressed={perks.includes(s.id)}
                className={`perk${perks.includes(s.id) ? ' is-on' : ''}`}
                onClick={() => togglePerk(s.id)}
              >
                {s.q}
              </button>
            ))}
          </div>

          <div className="estimate" aria-live="polite">
            <span className="small">Estimated tuition per semester</span>
            <strong className="estimate-num">
              {est.max === 0 ? 'Free' : `${peso(est.min)} – ${peso(est.max)}`}
            </strong>
            {bestPct > 0 && <span className="small">after up to {bestPct}% off (was {peso(tuitionRange.min)} – {peso(tuitionRange.max)})</span>}
          </div>

          {matches.length > 0 && (
            <ul className="match-list">
              {matches.map((s) => (
                <li key={s.id}><strong>{s.name}</strong><span>{s.benefit}</span></li>
              ))}
            </ul>
          )}
          <p className="fineprint">
            Base range is UM&rsquo;s published figure for many programs. Discounts don&rsquo;t stack automatically. The Scholarship Committee and Accounting Office give the final amount.
          </p>
        </div>
      </div>
    </section>
  )
}
