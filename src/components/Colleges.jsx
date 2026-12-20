import { useEffect, useState } from 'react'
import { colleges } from '../data/colleges.js'
import { offices } from '../data/explore.js'
import { useIndicator } from '../hooks/useMotion.js'
import { Icon, PageTitle } from './UI.jsx'

function initials(name) {
  return name
    .replace(/\b(Dr|Atty|Prof|Engr)\.\s*/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .filter((w) => !['de', 'del', 'los', 'of', 'the', 'and'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

function PhoneLinks({ phone }) {
  return (
    <div className="numbers">
      {phone.split(' / ').map((n) =>
        n.length === 9 ? (
          <a key={n} href={'tel:+632' + n.replaceAll('-', '')}>(02) {n}</a>
        ) : (
          <span key={n}>{n}</span>
        ),
      )}
    </div>
  )
}

function UnitJump({ unit }) {
  const links = [
    ['college-about', 'About', unit.about?.length > 0],
    ['college-objectives', 'Objectives', !!(unit.generalObjectives || unit.specificObjectivesGroups?.length)],
    ['college-attributes', 'Attributes', unit.attributes?.length > 0],
    ['college-peo', 'PEO', unit.peo?.length > 0],
    ['college-pilo', 'Outcomes', unit.pilo?.length > 0],
    ['college-careers', 'Careers', unit.careers?.length > 0],
  ].filter(([, , show]) => show)
  if (links.length < 2) return null
  return (
    <div className="college-jumps" role="navigation" aria-label="Jump to section">
      {links.map(([id, label]) => (
        <button
          key={id}
          type="button"
          className="college-jump"
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function CollegeDetail({ college }) {
  const [unitIdx, setUnitIdx] = useState(0)
  const [showAllPilo, setShowAllPilo] = useState(false)
  useEffect(() => {
    setUnitIdx(0)
    setShowAllPilo(false)
  }, [college.slug])

  const unit = college.units[unitIdx] || college.units[0]
  const office = offices[college.officeIndex]
  const pos = colleges.findIndex((c) => c.slug === college.slug)
  const prev = colleges[(pos - 1 + colleges.length) % colleges.length]
  const next = colleges[(pos + 1) % colleges.length]
  const visiblePilo = showAllPilo || unit.pilo.length <= 6 ? unit.pilo : unit.pilo.slice(0, 6)

  return (
    <section className="page college-detail">
      <div className="college-hero">
        <img className="college-hero-bg" src={college.banner} alt="" aria-hidden="true" />
        <div className="college-hero-scrim" aria-hidden="true" />
        <div className="college-hero-inner">
          <div className="college-hero-top">
            <img className="college-hero-logo" src={college.logo} alt="" width="68" height="68" />
            <div className="college-hero-badges">
              <span className="college-pill">{college.level}</span>
              {college.founded && <span className="college-pill">Est. {college.founded}</span>}
              {college.recognition && <span className="college-pill is-gold">{college.recognition.title}</span>}
            </div>
          </div>
          <h1>{college.name}</h1>
          <p className="college-hero-summary">{college.summary}</p>
          <div className="actions">
            {college.level === 'Basic Education' ? (
              <a className="btn btn-solid hero-cta-primary" href={`#directory/${college.officeIndex}`}>Contact the Principal <Icon size={18} /></a>
            ) : (
              <a className="btn btn-solid hero-cta-primary" href="#admissions">Plan Enrollment <Icon size={18} /></a>
            )}
            <a className="btn btn-ghost hero-cta-secondary" href={`#directory/${college.officeIndex}`}>College Office</a>
          </div>
          <UnitJump unit={unit} />
        </div>
      </div>

      <div className="college-meta-grid">
        <div className="college-leaders-panel">
          <span className="eyebrow">Academic Leadership</span>
          <div className="leader-list">
            {college.leaders.map((leader) => (
              <div className="leader-card" key={leader.name}>
                {leader.photo ? (
                  <img src={leader.photo} alt={leader.name} width="64" height="64" />
                ) : (
                  <div className="leader-monogram" aria-hidden="true">{initials(leader.name)}</div>
                )}
                <div>
                  <strong>{leader.name}</strong>
                  <small>{leader.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {college.recognition && (
          <div className="college-recognition-panel">
            <span className="eyebrow">Program Recognition</span>
            <div className="recognition-row">
              <img src={college.recognition.badge} alt="" width="64" height="64" />
              <div>
                <strong>{college.recognition.title}</strong>
                <small>{college.recognition.body}</small>
              </div>
            </div>
          </div>
        )}

        {office && (
          <div className="college-office-panel">
            <span className="eyebrow">College Office</span>
            <strong>{office.title}</strong>
            <div className="college-office-line"><Icon name="pin" size={16} />{office.location}</div>
            <PhoneLinks phone={office.phone} />
          </div>
        )}
      </div>

      {college.units.length > 1 && (
        <div className="unit-switcher" role="tablist" aria-label="Academic units">
          {college.units.map((u, idx) => (
            <button
              key={u.id}
              type="button"
              role="tab"
              aria-selected={unitIdx === idx}
              className={'unit-tab' + (unitIdx === idx ? ' is-active' : '')}
              onClick={() => { setUnitIdx(idx); setShowAllPilo(false) }}
            >
              {u.title}
            </button>
          ))}
        </div>
      )}

      <div className="college-body-grid" id="college-about">
        <article className="college-about-col">
          <span className="eyebrow"><i /> About {college.units.length > 1 ? unit.title : ''}</span>
          <h2>Overview & Heritage</h2>
          <div className="college-prose">
            {unit.about.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </article>

        <aside className="college-programs-card" aria-label="Degrees offered">
          <span className="eyebrow">Degrees & Programs</span>
          <h3>Programs Offered</h3>
          <div className="degree-list">
            {unit.degrees.map((deg) => (
              <div className="degree-item" key={deg.name}>
                <strong>{deg.name}</strong>
                {deg.note && <small className="degree-note">{deg.note}</small>}
                {deg.majors?.length > 0 && (
                  <div className="degree-majors">
                    <span className="degree-sub">Majors:</span>
                    <ul>
                      {deg.majors.map((m) => <li key={m}>{m}</li>)}
                    </ul>
                  </div>
                )}
                {deg.years?.length > 0 && (
                  <div className="degree-years" aria-label="Program duration">
                    {deg.years.map((y, i) => <span key={y}>Year {i + 1}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>

      {(unit.generalObjectives || unit.specificObjectivesGroups?.length > 0) && (
        <section className="college-section" id="college-objectives">
          <div className="college-sec-head">
            <span className="eyebrow"><i /> Mission & Goals</span>
            <h2>Program Objectives</h2>
          </div>
          {unit.generalObjectives && (
            <div className="general-obj-card">
              <span className="obj-label">General Objectives</span>
              <p>{unit.generalObjectives}</p>
            </div>
          )}
          {unit.specificObjectivesGroups?.map((group, gi) => (
            <div className="specific-obj-block" key={group.heading || gi}>
              {group.heading && <h3>{group.heading}</h3>}
              <ol className="obj-card-grid">
                {group.items.map((item, i) => (
                  <li className="obj-card" key={i}>
                    <span className="obj-num">0{i + 1}</span>
                    <p>{item}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      )}

      {unit.attributes?.length > 0 && (
        <section className="college-section" id="college-attributes">
          <div className="college-sec-head">
            <span className="eyebrow"><i /> Identity</span>
            <h2>Graduate Attributes</h2>
          </div>
          <div className="attr-stack">
            {unit.attributes.map((attr) => (
              <div className="attr-block" key={attr.heading}>
                <div className="attr-head">
                  <h3>{attr.heading}</h3>
                  {attr.intro && <p className="attr-intro">{attr.intro}</p>}
                </div>
                <div className="attr-grid">
                  {attr.letters.map((item, i) => (
                    <div className="attr-card" key={`${attr.acronym}-${i}`}>
                      <span className="attr-letter">{item.letter}</span>
                      <div>
                        <strong>{item.title}</strong>
                        {item.detail && <p>{item.detail}</p>}
                      </div>
                    </div>
                  ))}
                </div>
                {attr.statement && (
                  <blockquote className="attr-statement">
                    <span className="obj-label">Graduate Attribute Statement</span>
                    <p>{attr.statement}</p>
                  </blockquote>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {unit.peo?.length > 0 && (
        <section className="college-section" id="college-peo">
          <div className="college-sec-head">
            <span className="eyebrow"><i /> Graduate Milestones</span>
            <h2>Program Educational Objectives</h2>
          </div>
          <div className="peo-grid">
            {unit.peo.map((p, i) => (
              <article className="peo-card" key={p.title}>
                <span className="pillar-index">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {unit.pilo?.length > 0 && (
        <section className="college-section" id="college-pilo">
          <div className="college-sec-head split">
            <div>
              <span className="eyebrow"><i /> Learning Competencies</span>
              <h2>Program Intended Learning Outcomes</h2>
              {unit.piloIntro && <p className="hint" style={{ marginTop: 8 }}>{unit.piloIntro}</p>}
            </div>
            {unit.pilo.length > 6 && (
              <button
                type="button"
                className="btn btn-ghost"
                aria-expanded={showAllPilo}
                onClick={() => setShowAllPilo((v) => !v)}
              >
                {showAllPilo ? 'Show Less' : `Show All ${unit.pilo.length} Outcomes`}
              </button>
            )}
          </div>
          <ol className="pilo-grid">
            {visiblePilo.map((item, i) => (
              <li className="pilo-item" key={i}>
                <span className="pilo-num">{String(i + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {unit.careers?.length > 0 && (
        <section className="college-section" id="college-careers">
          <div className="college-sec-head">
            <span className="eyebrow"><i /> Future Pathways</span>
            <h2>Career Opportunities</h2>
          </div>
          <ul className="career-grid">
            {unit.careers.map((career) => (
              <li className="career-chip" key={career}>{career}</li>
            ))}
          </ul>
        </section>
      )}

      <nav className="college-pager" aria-label="Browse other colleges">
        <a className="college-pager-link" href={`#colleges/${prev.slug}`}>
          <span className="eyebrow"><Icon name="left" size={14} /> Previous College</span>
          <strong>{prev.shortName}</strong>
        </a>
        <a className="btn btn-ghost" href="#colleges">All Colleges & Schools</a>
        <a className="college-pager-link is-next" href={`#colleges/${next.slug}`}>
          <span className="eyebrow">Next College <Icon name="right" size={14} /></span>
          <strong>{next.shortName}</strong>
        </a>
      </nav>
    </section>
  )
}

export default function Colleges({ college }) {
  const [level, setLevel] = useState('All')
  const filters = useIndicator(level)

  if (college) return <CollegeDetail college={college} />

  const levels = ['All', 'Undergraduate', 'Graduate', 'Basic Education']
  const list = level === 'All' ? colleges : colleges.filter((c) => c.level === level)

  return (
    <section className="page">
      <PageTitle title="Colleges & Schools">
        Explore all 10 academic units of the University of Manila — their heritage, leadership, graduate attributes, outcomes, and degree offerings.
      </PageTitle>
      <div className="split finder">
        <div ref={filters} className="chips" role="group" aria-label="Filter colleges by level">
          {levels.map((lv) => (
            <button
              key={lv}
              type="button"
              className={'chip ' + (level === lv ? 'is-on' : '')}
              aria-pressed={level === lv}
              onClick={() => setLevel(lv)}
            >
              {lv}
            </button>
          ))}
        </div>
        <a className="text-btn" href="#programs">Program Finder <Icon /></a>
      </div>
      <div className="college-grid">
        {list.map((c) => {
          const degreeCount = c.units.reduce((sum, u) => sum + u.degrees.length, 0)
          return (
            <a className="college-card" key={c.slug} href={`#colleges/${c.slug}`}>
              <div className="college-card-media">
                <img src={c.banner} alt="" loading="lazy" />
                <img className="college-card-logo" src={c.logo} alt="" width="48" height="48" />
                <span className="college-card-level">{c.level}</span>
              </div>
              <div className="college-card-body">
                <div className="college-card-meta">
                  {c.founded && <span>Est. {c.founded}</span>}
                  {c.recognition && <span>{c.recognition.title.replace(/–.*$/, '').trim()} Level IV</span>}
                </div>
                <h2>{c.name}</h2>
                <p>{c.summary}</p>
                <div className="college-card-foot">
                  <span>{c.leaders[0]?.name} · {degreeCount} {degreeCount === 1 ? 'Program' : 'Programs'}</span>
                  <span className="college-card-cta">View Profile <Icon size={16} /></span>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
