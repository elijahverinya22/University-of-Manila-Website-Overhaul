import { useEffect, useMemo, useState } from 'react'
import { colleges } from '../data/colleges.js'
import { offices } from '../data/explore.js'
import { useIndicator } from '../hooks/useMotion.js'
import { Icon, Lightbox, PageTitle, Reveal, SlidingTabs } from './UI.jsx'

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
    <div className="cp-phones">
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

function PortraitCard({ leader, photoIndex, onOpen, compact }) {
  return (
    <figure className={`cp-portrait-frame${compact ? ' is-compact' : ''}`}>
      {leader.photo ? (
        <button
          type="button"
          className="cp-portrait-btn"
          onClick={() => onOpen(photoIndex)}
          aria-label={`Enlarge portrait of ${leader.name}`}
        >
          <img src={leader.photo} alt={leader.name} />
          <span className="cp-portrait-scrim" aria-hidden="true" />
          <span className="photo-cue cp-portrait-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
          <span className="cp-portrait-caption">
            <strong>{leader.name}</strong>
            <small>{leader.role}</small>
          </span>
        </button>
      ) : (
        <div className="cp-portrait-monogram" aria-hidden="true">
          <span>{initials(leader.name)}</span>
          <div className="cp-portrait-caption">
            <strong>{leader.name}</strong>
            <small>{leader.role}</small>
          </div>
        </div>
      )}
    </figure>
  )
}

function formatDuration(deg) {
  if (deg.years?.length > 0) return { label: `${deg.years.length} Years`, description: deg.note || '' }
  if (deg.note && /^2-year program$/i.test(deg.note.trim())) return { label: '2 Years', description: '' }
  if (deg.note && /^other programs$/i.test(deg.note.trim())) return { label: 'Special Program', description: '' }
  return { label: '', description: deg.note || '' }
}

function CollegeDetail({ college }) {
  const [unitIdx, setUnitIdx] = useState(0)
  const [tab, setTab] = useState('overview')
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [openMajors, setOpenMajors] = useState({})
  const [activeAttr, setActiveAttr] = useState(0)

  useEffect(() => {
    setUnitIdx(0)
    setTab('overview')
    setLightboxIdx(null)
    setOpenMajors({})
    setActiveAttr(0)
  }, [college.slug])

  useEffect(() => {
    setActiveAttr(0)
  }, [unitIdx])

  const toggleMajors = (key) => {
    setOpenMajors((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const hasSharedCore =
    college.units.length > 1 &&
    college.units.every(
      (u) =>
        u.about.join('\n') === college.units[0].about.join('\n') &&
        (u.generalObjectives || '') === (college.units[0].generalObjectives || ''),
    )

  const unit = college.units[unitIdx] || college.units[0]
  const office = offices[college.officeIndex]
  const pos = colleges.findIndex((c) => c.slug === college.slug)
  const prev = colleges[(pos - 1 + colleges.length) % colleges.length]
  const next = colleges[(pos + 1) % colleges.length]

  const allPrograms = useMemo(() => {
    const items = []
    college.units.forEach((u) => {
      u.degrees.forEach((deg) => {
        items.push({
          ...deg,
          unitTitle: college.units.length > 1 && !hasSharedCore ? u.title : null,
        })
      })
    })
    return items
  }, [college, hasSharedCore])

  const contentTabs = useMemo(() => {
    const t = [{ id: 'overview', label: 'Overview & Heritage' }]
    if (unit.generalObjectives || unit.specificObjectivesGroups?.length > 0) {
      t.push({ id: 'objectives', label: 'Objectives' })
    }
    if (unit.attributes?.length > 0) {
      t.push({ id: 'attributes', label: 'Graduate Attributes' })
    }
    if (unit.peo?.length > 0 || unit.pilo?.length > 0) {
      t.push({ id: 'outcomes', label: 'Outcomes (PEO & PILO)' })
    }
    if (unit.careers?.length > 0) {
      t.push({ id: 'careers', label: 'Career Pathways' })
    }
    return t
  }, [unit])

  const activeTab = contentTabs.some((t) => t.id === tab) ? tab : 'overview'
  const isProgramSpecificTab = ['attributes', 'outcomes', 'careers'].includes(activeTab)
  const showTopUnitSwitch = college.units.length > 1 && !hasSharedCore
  const showInlineProgramSwitch = college.units.length > 1 && hasSharedCore && isProgramSpecificTab

  const { mediaPhotos, bannerIndex, leaderPhotoIndex, recognitionIndex } = useMemo(() => {
    const list = []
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
    const bIdx = list.length
    list.push({
      src: college.banner,
      title: `${college.name} — Official Banner`,
      alt: `${college.name} official banner`,
    })
    return { mediaPhotos: list, bannerIndex: bIdx, leaderPhotoIndex: lMap, recognitionIndex: rIdx }
  }, [college])

  const leaderCount = college.leaders.length
  const isOpaqueLogo = /\.(jpe?g)$/i.test(college.logo)
  const isOfficialBanner = /\/banner-/i.test(college.banner)

  return (
    <div className="cp-page-wrap">
      {/* Full-bleed uncropped top banner with subtle green atmospheric left scrim */}
      <div className="cp-top-banner">
        <button
          type="button"
          className={`cp-top-banner-btn${isOfficialBanner ? '' : ' is-photo'}`}
          onClick={() => setLightboxIdx(bannerIndex)}
          aria-label={`Enlarge ${college.name} official banner`}
        >
          <img src={college.banner} alt={`${college.name} official banner`} fetchPriority="high" />
          <span className="cp-top-banner-scrim" aria-hidden="true" />
          <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
        </button>
      </div>

      <nav className="crumb" aria-label="Breadcrumb">
        <a href="#top">Home</a><span>/</span>
        <a href="#colleges">Colleges & Schools</a><span>/</span>
        {college.name}
      </nav>

      <section className="page cp-page">
      {/* Above-the-Fold Split Hero — Logo beside title, Established below title, editorial portraits right */}
      <header className={`cp-hero${leaderCount >= 2 ? ' is-multi' : ''}`}>
        <div className="cp-hero-main">
          <div className="cp-title-row">
            <img
              className={`cp-logo${isOpaqueLogo ? ' is-opaque' : ''}`}
              src={college.logo}
              alt=""
              width="90"
              height="90"
            />
            <div className="cp-title-group">
              <h1 className={college.name.length > 36 ? 'is-long-title' : undefined}>{college.name}</h1>
              <p className="cp-meta-line">
                <span>{college.level}</span>
                {college.founded && <><span className="cp-meta-dot" aria-hidden="true">·</span><span>Established {college.founded}</span></>}
              </p>
            </div>
          </div>

          <div className="cp-facts">
            {college.recognition && (
              <div className="cp-fact cp-fact-card">
                <button
                  type="button"
                  className="cp-badge-btn"
                  onClick={() => setLightboxIdx(recognitionIndex)}
                  aria-label={`Enlarge ${college.recognition.title} seal`}
                >
                  <img src={college.recognition.badge} alt={`${college.recognition.title} seal`} />
                </button>
                <div className="cp-fact-body">
                  <span className="cp-fact-label">Program Recognition</span>
                  <strong>{college.recognition.title}</strong>
                  <small>{college.recognition.body}</small>
                </div>
              </div>
            )}

            {office && (
              <div className="cp-fact cp-fact-card cp-fact-office">
                <div className="cp-fact-body">
                  <span className="cp-fact-label">College Office</span>
                  <strong>{office.title}</strong>
                  <div className="cp-office-row"><Icon name="pin" size={18} /><span>{office.location}</span></div>
                  <div className="cp-office-row"><Icon name="phone" size={18} /><PhoneLinks phone={office.phone} /></div>
                  <a className="cp-inline-link" href={`#directory/${college.officeIndex}`}>
                    Office Directory <Icon size={16} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={`cp-hero-leaders count-${Math.min(leaderCount, 3)}`} aria-label="Academic leadership">
          {leaderCount === 1 && (
            <PortraitCard
              leader={college.leaders[0]}
              photoIndex={leaderPhotoIndex[0]}
              onOpen={setLightboxIdx}
            />
          )}
          {leaderCount === 2 && (
            <div className="cp-leaders-pair">
              {college.leaders.map((leader, i) => (
                <PortraitCard
                  key={leader.name}
                  leader={leader}
                  photoIndex={leaderPhotoIndex[i]}
                  onOpen={setLightboxIdx}
                />
              ))}
            </div>
          )}
          {leaderCount >= 3 && (
            <div className="cp-leaders-trio">
              {college.leaders[0].photo ? (
                <PortraitCard
                  leader={college.leaders[0]}
                  photoIndex={leaderPhotoIndex[0]}
                  onOpen={setLightboxIdx}
                />
              ) : (
                <div className="cp-leader-bar">
                  <div className="cp-leader-bar-badge" aria-hidden="true">{initials(college.leaders[0].name)}</div>
                  <div>
                    <strong>{college.leaders[0].name}</strong>
                    <small>{college.leaders[0].role}</small>
                  </div>
                </div>
              )}
              <div className="cp-leaders-sub">
                {college.leaders.slice(1).map((leader, idx) => (
                  <PortraitCard
                    key={leader.name}
                    leader={leader}
                    photoIndex={leaderPhotoIndex[idx + 1]}
                    onOpen={setLightboxIdx}
                    compact
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Priority Section: Program(s) Offered — structured stationary course blocks BEFORE Overview & Heritage */}
      {allPrograms.length > 0 && (
        <div className="cp-programs-section" aria-label={allPrograms.length === 1 ? 'Program offered' : 'Programs offered'}>
          <div className="cp-programs-head">
            <span className="eyebrow">{allPrograms.length === 1 ? 'Academic Program' : 'Academic Programs'}</span>
            <h2>{allPrograms.length === 1 ? 'Program Offered' : 'Programs Offered'}</h2>
          </div>
          <div className={`cp-program-grid ${allPrograms.length === 1 ? 'count-1' : allPrograms.length === 2 ? 'count-2' : 'count-multi'}`}>
            {allPrograms.map((deg, idx) => {
              const { label, description } = formatDuration(deg)
              const key = `${deg.unitTitle || ''}-${deg.name}`
              const hasMajors = (deg.majors?.length || 0) > 0
              const hasManyMajors = (deg.majors?.length || 0) >= 5
              const isExpanded = !!openMajors[key]
              return (
                <article className={`cp-program-card${hasMajors ? ' has-majors' : ''}${isExpanded ? ' is-open' : ''}`} key={key}>
                  <div className="cp-program-top">
                    <div className="cp-program-id">
                      <span className="cp-program-icon" aria-hidden="true"><Icon name="cap" size={18} /></span>
                      <span className="cp-program-num">{String(idx + 1).padStart(2, '0')}</span>
                      {deg.unitTitle && <span className="cp-program-unit">{deg.unitTitle}</span>}
                    </div>
                    {label && <span className="cp-duration-pill">{label}</span>}
                  </div>
                  <h3>{deg.name}</h3>
                  {description && <p className="cp-program-note">{description}</p>}
                  {hasMajors && (
                    <div className="cp-majors-wrap">
                      <button
                        type="button"
                        className="cp-majors-toggle"
                        aria-expanded={isExpanded}
                        onClick={() => toggleMajors(key)}
                      >
                        <span>{isExpanded ? 'Hide Majors' : `View Majors (${deg.majors.length})`}</span>
                        <Icon name="down" size={16} />
                      </button>
                      <div className={`cp-majors-drawer${isExpanded ? ' is-open' : ''}`}>
                        <div className="cp-majors-inner">
                          <ul className={hasManyMajors ? 'is-two-col' : undefined}>
                            {deg.majors.map((m) => <li key={m}>{m}</li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      )}

      {/* Part 2: Clean Tabbed Content Workspace */}
      <div className="cp-workspace">
        {showTopUnitSwitch && (
          <div className="cp-unit-switch" role="tablist" aria-label="Academic units">
            {college.units.map((u, idx) => (
              <button
                key={u.id}
                type="button"
                role="tab"
                aria-selected={unitIdx === idx}
                className={`cp-unit-btn${unitIdx === idx ? ' is-active' : ''}`}
                onClick={() => { setUnitIdx(idx); setTab('overview') }}
              >
                {u.title}
              </button>
            ))}
          </div>
        )}

        {contentTabs.length > 1 && (
          <SlidingTabs
            tabs={contentTabs}
            active={activeTab}
            onChange={setTab}
            label="College sections"
          />
        )}

        {showInlineProgramSwitch && (
          <div className="cp-unit-switch cp-program-switch" role="tablist" aria-label="Select program">
            {college.units.map((u, idx) => (
              <button
                key={u.id}
                type="button"
                role="tab"
                aria-selected={unitIdx === idx}
                className={`cp-unit-btn${unitIdx === idx ? ' is-active' : ''}`}
                onClick={() => setUnitIdx(idx)}
              >
                {u.title}
              </button>
            ))}
          </div>
        )}

        <div className="cp-tabpanel" role="tabpanel" key={`${hasSharedCore && !isProgramSpecificTab ? 'shared' : unit.id}-${activeTab}`}>
          {activeTab === 'overview' && (
            <article className="cp-prose-col">
              <h2>Overview & Heritage</h2>
              <div className={`cp-prose cp-prose-card${unit.about.length >= 2 ? ' is-two-col' : ''}`}>
                {unit.about.map((para, i) => <p key={i}>{para}</p>)}
              </div>
            </article>
          )}

          {activeTab === 'objectives' && (
            <div className="cp-section-body">
              {unit.generalObjectives && (
                <blockquote className="cp-general-obj">
                  <span className="eyebrow">General Objectives</span>
                  <p>{unit.generalObjectives}</p>
                </blockquote>
              )}
              {unit.specificObjectivesGroups?.map((group, gi) => (
                <div className="cp-spec-group" key={group.heading || gi}>
                  <h3>{group.heading || 'Specific Objectives'}</h3>
                  <ol className="cp-rule-grid">
                    {group.items.map((item, i) => (
                      <li className="cp-rule-item" key={i}>
                        <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'attributes' && (
            <div className="cp-section-body cp-attr-stack">
              {unit.attributes.map((attr, aIdx) => (
                <div className="cp-acrostic-layout" key={attr.heading}>
                  <div className="cp-acrostic-summary">
                    <span className="eyebrow">{attr.heading.includes('—') ? attr.heading.split('—')[0].trim() : 'Graduate Attributes'}</span>
                    <div className="cp-acrostic-word" aria-label={attr.acronym}>
                      {(() => {
                        let letterIdx = -1
                        return attr.acronym.split('').map((ch, ci) => {
                          const isLetter = /[A-Za-z]/.test(ch)
                          if (isLetter) letterIdx++
                          const match = aIdx === 0 && isLetter && letterIdx === activeAttr
                          return <span key={ci} className={match ? 'is-lit' : undefined}>{ch}</span>
                        })
                      })()}
                    </div>
                    {attr.intro && <p className="cp-acrostic-intro">{attr.intro}</p>}
                    {attr.statement && <p className="cp-acrostic-statement">{attr.statement}</p>}
                  </div>
                  <ol className="cp-acrostic-spine" aria-label={`${attr.acronym} attributes`}>
                    {attr.letters.map((item, i) => {
                      const isLit = aIdx === 0 && activeAttr === i
                      return (
                        <li
                          key={`${attr.acronym}-${i}`}
                          className={isLit ? 'is-active' : undefined}
                          onMouseEnter={() => { if (aIdx === 0) setActiveAttr(i) }}
                          onClick={() => { if (aIdx === 0) setActiveAttr(i) }}
                        >
                          <span className="cp-acrostic-letter" aria-hidden="true">{item.letter}</span>
                          <div className="cp-acrostic-copy">
                            <strong>{item.title}</strong>
                            {item.detail && <p>{item.detail}</p>}
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'outcomes' && (
            <div className="cp-section-body">
              {unit.peo?.length > 0 && (
                <div className="cp-outcomes-block">
                  <h2>Program Educational Objectives</h2>
                  <div className="cp-rule-grid">
                    {unit.peo.map((p, i) => (
                      <article className="cp-peo-item" key={p.title}>
                        <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <h3>{p.title}</h3>
                          <p>{p.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {unit.pilo?.length > 0 && (
                <div className="cp-outcomes-block">
                  <h2>Program Intended Learning Outcomes</h2>
                  {unit.piloIntro && <p className="cp-outcomes-intro">{unit.piloIntro}</p>}
                  <ol className="cp-rule-grid">
                    {unit.pilo.map((item, i) => (
                      <li className="cp-rule-item" key={i}>
                        <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {activeTab === 'careers' && (
            <div className="cp-section-body">
              <h2>Career Opportunities</h2>
              <ul className="cp-career-grid">
                {unit.careers.map((career) => (
                  <li key={career}>{career}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <nav className="college-pager" aria-label="Browse other colleges">
        <a className="college-pager-link" href={`#colleges/${prev.slug}`} title={prev.name}>
          <span className="eyebrow"><Icon name="left" size={14} /> Previous College</span>
          <strong>{prev.name}</strong>
        </a>
        <a className="btn btn-ghost college-pager-all" href="#colleges">All Colleges & Schools</a>
        <a className="college-pager-link is-next" href={`#colleges/${next.slug}`} title={next.name}>
          <span className="eyebrow">Next College <Icon name="right" size={14} /></span>
          <strong>{next.name}</strong>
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
    </div>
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
      <div className="colleges-page-head">
        <PageTitle title="Colleges & Schools">
          Explore all 10 academic units of the University of Manila — their heritage, leadership, graduate attributes, outcomes, and degree offerings.
        </PageTitle>
        <div className="colleges-count-badge" aria-label={`${colleges.length} academic units`}>
          <strong>{colleges.length}</strong>
          <span>Academic Units</span>
        </div>
      </div>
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
        <span className="hint" style={{ margin: 0 }}>{list.length} {list.length === 1 ? 'unit' : 'units'} shown</span>
      </div>
      <Reveal key={level} className="college-grid reveal-stagger">
        {list.map((c) => {
          const degreeCount = c.units.reduce((sum, u) => sum + u.degrees.length, 0)
          const isOpaque = /\.(jpe?g)$/i.test(c.logo)
          return (
            <a className="college-card" key={c.slug} href={`#colleges/${c.slug}`}>
              <div className="college-card-media">
                <img src={c.banner} alt="" loading="lazy" />
                <span className="college-card-scrim" aria-hidden="true" />
                <span className="college-card-level">{c.level}</span>
              </div>
              <div className="college-card-crest" aria-hidden="true">
                <img className={isOpaque ? 'is-opaque' : undefined} src={c.logo} alt="" width="44" height="44" />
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
      </Reveal>
    </section>
  )
}
