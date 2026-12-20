import { useEffect, useMemo, useState } from 'react'
import { colleges } from '../data/colleges.js'
import { offices } from '../data/explore.js'
import { useIndicator } from '../hooks/useMotion.js'
import { Icon, Lightbox, PageTitle } from './UI.jsx'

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
    ['college-about', 'Overview', unit.about?.length > 0],
    ['college-objectives', 'Objectives', !!(unit.generalObjectives || unit.specificObjectivesGroups?.length)],
    ['college-attributes', 'Attributes', unit.attributes?.length > 0],
    ['college-peo', 'PEO', unit.peo?.length > 0],
    ['college-pilo', 'Outcomes', unit.pilo?.length > 0],
    ['college-careers', 'Careers', unit.careers?.length > 0],
  ].filter(([, , show]) => show)
  if (links.length < 2) return null
  return (
    <nav className="college-jumps" aria-label="Jump to section">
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
    </nav>
  )
}

function OfficeEditorial({ office, officeIndex, founded, level, degreeCount }) {
  if (!office) return null
  return (
    <aside className="office-editorial" aria-label="College office and facts">
      <span className="eyebrow">College Office</span>
      <h2>{office.title}</h2>
      <dl className="office-facts">
        <div>
          <dt>Location</dt>
          <dd><Icon name="pin" size={20} /><span>{office.location}</span></dd>
        </div>
        <div>
          <dt>Direct Telephone</dt>
          <dd><PhoneLinks phone={office.phone} /></dd>
        </div>
        <div>
          <dt>Academic Unit</dt>
          <dd>{level}{founded ? ` · Established ${founded}` : ''} · {degreeCount} {degreeCount === 1 ? 'Program' : 'Programs'}</dd>
        </div>
      </dl>
      <a className="text-btn office-dir-link" href={`#directory/${officeIndex}`}>
        Open Full Directory Entry <Icon size={18} />
      </a>
    </aside>
  )
}

function CollegeDetail({ college }) {
  const [unitIdx, setUnitIdx] = useState(0)
  const [showAllPilo, setShowAllPilo] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  useEffect(() => {
    setUnitIdx(0)
    setShowAllPilo(false)
    setLightboxIdx(null)
  }, [college.slug])

  const unit = college.units[unitIdx] || college.units[0]
  const office = offices[college.officeIndex]
  const pos = colleges.findIndex((c) => c.slug === college.slug)
  const prev = colleges[(pos - 1 + colleges.length) % colleges.length]
  const next = colleges[(pos + 1) % colleges.length]
  const visiblePilo = showAllPilo || unit.pilo.length <= 6 ? unit.pilo : unit.pilo.slice(0, 6)
  const totalDegrees = college.units.reduce((sum, u) => sum + u.degrees.length, 0)

  const { mediaPhotos, bannerIndex, leaderPhotoIndex, recognitionIndex } = useMemo(() => {
    const list = []
    const bIdx = list.length
    list.push({
      src: college.banner,
      title: `${college.name} — Official Banner`,
      alt: `${college.name} official banner`,
    })
    const lMap = {}
    college.leaders.forEach((leader, i) => {
      if (leader.photo) {
        lMap[i] = list.length
        list.push({
          src: leader.photo,
          title: `${leader.name} — ${leader.role}`,
          alt: `${leader.name}, ${leader.role}`,
        })
      }
    })
    let rIdx = null
    if (college.recognition?.badge) {
      rIdx = list.length
      list.push({
        src: college.recognition.badge,
        title: college.recognition.title,
        alt: `${college.recognition.title} accreditation seal`,
      })
    }
    return { mediaPhotos: list, bannerIndex: bIdx, leaderPhotoIndex: lMap, recognitionIndex: rIdx }
  }, [college])

  const isMultiLeader = college.leaders.length >= 2
  const isTwoColShowcase = college.leaders.length === 1 && !college.recognition

  const recognitionFigure = college.recognition && (
    <figure className="recognition-figure">
      <button
        type="button"
        className="showcase-media-btn is-badge"
        onClick={() => setLightboxIdx(recognitionIndex)}
        aria-label={`Enlarge ${college.recognition.title} seal`}
      >
        <img src={college.recognition.badge} alt={`${college.recognition.title} accreditation seal`} />
        <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
      </button>
      <figcaption>
        <span className="eyebrow">Program Recognition</span>
        <strong>{college.recognition.title}</strong>
        <small>{college.recognition.body}</small>
      </figcaption>
    </figure>
  )

  return (
    <section className="page college-detail">
      <header className="college-masthead">
        <div className="college-meta-line">
          <img className="college-masthead-logo" src={college.logo} alt="" width="64" height="64" />
          <div className="college-meta-text">
            <span>{college.level}</span>
            {college.founded && <><span aria-hidden="true">·</span><span>Est. {college.founded}</span></>}
            {college.recognition && <><span aria-hidden="true">·</span><span>{college.recognition.title}</span></>}
          </div>
        </div>
        <h1>{college.name}</h1>
        <p className="college-masthead-summary">{college.summary}</p>
        <div className="college-masthead-bar">
          <div className="actions">
            {college.level === 'Basic Education' ? (
              <a className="btn btn-solid" href={`#directory/${college.officeIndex}`}>Contact the Principal <Icon size={18} /></a>
            ) : (
              <a className="btn btn-solid" href="#admissions">Plan Enrollment <Icon size={18} /></a>
            )}
            <a className="btn btn-ghost" href={`#directory/${college.officeIndex}`}>College Office</a>
          </div>
          <UnitJump unit={unit} />
        </div>
      </header>

      <button
        type="button"
        className="college-banner-btn"
        onClick={() => setLightboxIdx(bannerIndex)}
        aria-label={`Enlarge ${college.name} banner`}
      >
        <img src={college.banner} alt={`${college.name} official banner`} />
        <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
      </button>

      {isMultiLeader ? (
        <section className="college-showcase-multi" aria-label="Academic leadership, recognition, and office">
          <div className="college-leaders-row">
            {college.leaders.map((leader, i) => (
              <figure className="leader-figure" key={leader.name}>
                {leader.photo ? (
                  <button
                    type="button"
                    className="showcase-media-btn"
                    onClick={() => setLightboxIdx(leaderPhotoIndex[i])}
                    aria-label={`Enlarge portrait of ${leader.name}`}
                  >
                    <img src={leader.photo} alt={leader.name} />
                    <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
                  </button>
                ) : (
                  <div className="leader-monogram-plate" aria-hidden="true">{initials(leader.name)}</div>
                )}
                <figcaption>
                  <span className="eyebrow">Academic Leadership</span>
                  <strong>{leader.name}</strong>
                  <small>{leader.role}</small>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className={`college-info-row${college.recognition ? ' has-badge' : ''}`}>
            {recognitionFigure}
            <OfficeEditorial
              office={office}
              officeIndex={college.officeIndex}
              founded={college.founded}
              level={college.level}
              degreeCount={totalDegrees}
            />
          </div>
        </section>
      ) : (
        <section
          className={`college-showcase${isTwoColShowcase ? ' is-two-col' : ' is-three-col'}`}
          aria-label="Academic leadership, recognition, and office"
        >
          {college.leaders.map((leader, i) => (
            <figure className="leader-figure" key={leader.name}>
              {leader.photo ? (
                <button
                  type="button"
                  className="showcase-media-btn"
                  onClick={() => setLightboxIdx(leaderPhotoIndex[i])}
                  aria-label={`Enlarge portrait of ${leader.name}`}
                >
                  <img src={leader.photo} alt={leader.name} />
                  <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
                </button>
              ) : (
                <div className="leader-monogram-plate" aria-hidden="true">{initials(leader.name)}</div>
              )}
              <figcaption>
                <span className="eyebrow">Academic Leadership</span>
                <strong>{leader.name}</strong>
                <small>{leader.role}</small>
              </figcaption>
            </figure>
          ))}
          {recognitionFigure}
          <OfficeEditorial
            office={office}
            officeIndex={college.officeIndex}
            founded={college.founded}
            level={college.level}
            degreeCount={totalDegrees}
          />
        </section>
      )}

      {college.units.length > 1 && (
        <div className="unit-tabs" role="tablist" aria-label="Academic units">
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

        <aside className="college-programs-aside" aria-label="Degrees offered">
          <span className="eyebrow">Degrees & Programs</span>
          <h3>Programs Offered</h3>
          <div className="degree-list">
            {unit.degrees.map((deg) => (
              <div className="degree-item" key={deg.name}>
                <strong>{deg.name}</strong>
                {deg.note && <small className="degree-note">{deg.note}</small>}
                {deg.majors?.length > 0 && (
                  <div className="degree-majors">
                    <span className="degree-sub">Majors</span>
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
            <blockquote className="general-obj-pull">
              <span className="obj-label">General Objectives</span>
              <p>{unit.generalObjectives}</p>
            </blockquote>
          )}
          {unit.specificObjectivesGroups?.map((group, gi) => (
            <div className="specific-obj-block" key={group.heading || gi}>
              {group.heading && <h3>{group.heading}</h3>}
              <ol className="obj-rule-grid">
                {group.items.map((item, i) => (
                  <li className="obj-rule-item" key={i}>
                    <span className="obj-num">{String(i + 1).padStart(2, '0')}</span>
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
                <div className="attr-matrix">
                  {attr.letters.map((item, i) => (
                    <div className="attr-entry" key={`${attr.acronym}-${i}`}>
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
          <div className="peo-rule-grid">
            {unit.peo.map((p, i) => (
              <article className="peo-rule-item" key={p.title}>
                <span className="pillar-index">{String(i + 1).padStart(2, '0')}</span>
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
              {unit.piloIntro && <p className="college-sec-intro">{unit.piloIntro}</p>}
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
          <ol className="pilo-rule-grid">
            {visiblePilo.map((item, i) => (
              <li className="pilo-rule-item" key={i}>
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
          <ul className="career-directory">
            {unit.careers.map((career) => (
              <li key={career}>{career}</li>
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

      {lightboxIdx !== null && (
        <Lightbox
          photos={mediaPhotos}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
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
