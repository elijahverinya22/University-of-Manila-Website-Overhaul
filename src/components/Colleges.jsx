import { useEffect, useMemo, useRef, useState } from 'react'
import { colleges } from '../data/colleges.js'
import { offices } from '../data/explore.js'
import { useIndicator } from '../hooks/useMotion.js'
import { FilterStatus, Icon, Lightbox, PageBanner, SlidingTabs } from './UI.jsx'
import ProgramExplorer from './ProgramExplorer.jsx'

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

function UnitSwitch({ units, unitIdx, onPick, label, className }) {
  const refs = useRef([])
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? units.length - 1 : (unitIdx + d + units.length) % units.length
    onPick(n)
    refs.current[n]?.focus()
  }
  return (
    <div className={`cp-unit-switch${className ? ' ' + className : ''}`} role="tablist" aria-label={label} onKeyDown={onKey}>
      {units.map((u, idx) => (
        <button
          key={u.id}
          ref={(el) => { refs.current[idx] = el }}
          type="button"
          role="tab"
          aria-selected={unitIdx === idx}
          tabIndex={unitIdx === idx ? 0 : -1}
          className={`cp-unit-btn${unitIdx === idx ? ' is-active' : ''}`}
          onClick={() => onPick(idx)}
        >
          {u.title}
        </button>
      ))}
    </div>
  )
}

function CollegeDetail({ college }) {
  const [unitIdx, setUnitIdx] = useState(0)
  const [tab, setTab] = useState('overview')
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [activeAttr, setActiveAttr] = useState(0)

  useEffect(() => {
    setUnitIdx(0)
    setTab('overview')
    setLightboxIdx(null)
    setActiveAttr(0)
  }, [college.slug])

  useEffect(() => {
    setActiveAttr(0)
  }, [unitIdx])

  const workspaceRef = useRef(null)
  const bannerImgRef = useRef(null)

  useEffect(() => {
    const img = bannerImgRef.current
    if (!img) return
    let raf = 0
    const sync = () => {
      raf = 0
      const y = Math.max(0, Math.min(window.scrollY, 460))
      img.style.transform = `translate3d(0, ${(y * 0.36).toFixed(1)}px, 0)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync) }
    sync()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      img.style.transform = ''
    }
  }, [college.slug])
  const exploreProgram = (idx) => {
    setUnitIdx(idx)
    setTab('objectives')
    requestAnimationFrame(() => workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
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
    college.units.forEach((u, unitIdx) => {
      u.degrees.forEach((deg) => {
        items.push({
          ...deg,
          unitIdx,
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
      <div className="cp-top-banner">
        <div className="cp-top-banner-clip">
          <button
            type="button"
            className={`cp-top-banner-btn${isOfficialBanner ? '' : ' is-photo'}`}
            onClick={() => setLightboxIdx(bannerIndex)}
            aria-label={`Enlarge ${college.name} official banner`}
          >
            <img ref={bannerImgRef} src={college.banner} alt={`${college.name} official banner`} fetchPriority="high" />
            <span className="cp-top-banner-scrim" aria-hidden="true" />
            <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
          </button>
        </div>
      </div>

      <nav className="crumb" aria-label="Breadcrumb">
        <a href="#top">Home</a><span>/</span>
        <a href="#colleges">Colleges & Schools</a><span>/</span>
        <span className="crumb-current" aria-current="page">{college.name}</span>
      </nav>

      <section className="page cp-page">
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

          {(college.recognition || office) && (
            <div className={`cp-dossier-bar${college.recognition && office ? ' is-split' : ''}`}>
              {college.recognition && (
                <div className="cp-dossier-col is-accred">
                  <button
                    type="button"
                    className="cp-dossier-seal"
                    onClick={() => setLightboxIdx(recognitionIndex)}
                    aria-label={`Enlarge ${college.recognition.title} seal`}
                  >
                    <img src={college.recognition.badge} alt={`${college.recognition.title} seal`} />
                  </button>
                  <div className="cp-dossier-copy">
                    <span className="cp-dossier-kicker">Program Recognition</span>
                    <strong>{college.recognition.title}</strong>
                    <small>{college.recognition.body}</small>
                  </div>
                </div>
              )}

              {office && (
                <div className="cp-dossier-col is-office">
                  <div className="cp-dossier-copy">
                    <span className="cp-dossier-kicker">College Office</span>
                    <strong>{office.title}</strong>
                    <div className="cp-dossier-meta">
                      <span><Icon name="pin" size={15} />{office.location}</span>
                      <span><Icon name="phone" size={15} /><PhoneLinks phone={office.phone} /></span>
                    </div>
                    <a className="cp-dossier-link" href={`#directory/${college.officeIndex}`}>
                      View in Office Directory <Icon size={15} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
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

      {allPrograms.length > 0 && (
        <div className="cp-programs-band" aria-label={allPrograms.length === 1 ? 'Program offered' : 'Programs offered'}>
          <div className="cp-programs-band-head">
            <span className="tab-hero-eyebrow">Academic Offerings</span>
            <h2>{allPrograms.length === 1 ? 'Program Offered' : 'Programs Offered'}</h2>
          </div>
          <ProgramExplorer
            programs={allPrograms}
            hasDetailTabs={(i) => { const u = college.units[i]; return !!(u && (u.generalObjectives || u.specificObjectivesGroups?.length > 0)) }}
            onExplore={exploreProgram}
          />
        </div>
      )}

      <div className="cp-workspace" ref={workspaceRef}>
        {showTopUnitSwitch && (
          <UnitSwitch units={college.units} unitIdx={unitIdx} label="Academic units" onPick={(idx) => { setUnitIdx(idx); setTab('overview') }} />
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
          <UnitSwitch units={college.units} unitIdx={unitIdx} label="Select program" className="cp-program-switch" onPick={setUnitIdx} />
        )}

        <div className="tab-stack">
          {contentTabs.map((t) => (
            <div key={t.id} role="tabpanel" aria-label={t.label} className={`tab-pane${activeTab === t.id ? ' is-on' : ''}`} inert={activeTab !== t.id}>
          {t.id === 'overview' && (
            <article className="cp-prose-col">
              <h2>Overview & Heritage</h2>
              <div className={`cp-prose cp-prose-card${unit.about.length >= 2 ? ' is-two-col' : ''}`}>
                {unit.about.map((para, i) => <p key={i}>{para}</p>)}
              </div>
            </article>
          )}

          {t.id === 'objectives' && (
            <div className="cp-section-body">
              {unit.generalObjectives && (
                <blockquote className="cp-general-obj">
                  <p>{unit.generalObjectives}</p>
                </blockquote>
              )}
              {unit.specificObjectivesGroups?.map((group, gi) => (
                <div className="cp-spec-group" key={group.heading || gi}>
                  <h3>{group.heading || 'Specific Objectives'}</h3>
                  <ol className="cp-rule-grid">
                    {group.items.map((item, i) => (
                      <li className="cp-rule-item" key={i}>
                        <span className="cp-rule-num">{i + 1}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}

          {t.id === 'attributes' && (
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

          {t.id === 'outcomes' && (
            <div className="cp-section-body">
              {unit.peo?.length > 0 && (
                <div className="cp-outcomes-block">
                  <h2>Program Educational Objectives</h2>
                  <div className="cp-rule-grid">
                    {unit.peo.map((p, i) => (
                      <article className="cp-peo-item" key={p.title}>
                        <span className="cp-rule-num">{i + 1}</span>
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
                        <span className="cp-rule-num">{i + 1}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {t.id === 'careers' && (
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
          ))}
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

const GRADUATE_ATTRIBUTES = [
  {
    ideal: 'Patria',
    title: 'Love of Country',
    body: 'True love of country goes beyond sentiment—UM molds students into law-abiding, alert, and God-fearing citizens committed to uplifting the nation.',
  },
  {
    ideal: 'Scientia',
    title: 'Love of Science',
    body: 'Students seek truth through reading, research, and seminars, guided by modern pedagogy so graduates stand globally competitive in their fields.',
  },
  {
    ideal: 'Virtus',
    title: 'Love of Virtue',
    body: 'Professional mastery must be paired with moral character—a harmonious blending of ethical values and academic expertise for effective living.',
  },
]

export default function Colleges({ college }) {
  const [level, setLevel] = useState('All')
  const filters = useIndicator(level)

  if (college) return <CollegeDetail college={college} />

  const levels = ['All', 'Undergraduate', 'Graduate', 'Basic Education']
  const count = (lv) => (lv === 'All' ? colleges.length : colleges.filter((c) => c.level === lv).length)
  const visibleColleges = level === 'All' ? colleges : colleges.filter((c) => c.level === level)
  const yearsOfExcellence = new Date().getFullYear() - 1913

  return (
    <section className="page inst-page inst-has-hero">
      <header className="tab-hero is-compact acad-hero">
        <img
          className="tab-hero-bg"
          src={`${import.meta.env.BASE_URL}photos/c-main.webp`}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <span className="tab-hero-scrim" aria-hidden="true" />
        <div className="acad-hero-grid">
          <div className="acad-hero-copy">
            <span className="tab-hero-eyebrow">Academics · Est. 1913</span>
            <h1 className="display">Colleges &amp; Schools</h1>
            <p className="acad-hero-intro">
              The University of Manila offers a diverse range of academic programs designed to equip students with the knowledge, skills, and values needed to succeed in a rapidly changing world. From undergraduate to graduate studies, our programs are grounded in academic excellence, industry relevance, and a strong commitment to nation-building—preparing students to become competent, ethical, and globally competitive professionals.
            </p>
          </div>
          <div className="acad-hero-stat" aria-label={`${yearsOfExcellence} Years of Educational Excellence`}>
            <strong>{yearsOfExcellence}</strong>
            <span>Years of Educational Excellence</span>
          </div>
        </div>
      </header>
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
              {lv} <span className="lmap-n" aria-hidden="true">{count(lv)}</span>
            </button>
          ))}
        </div>
        <FilterStatus shown={visibleColleges.length} total={colleges.length} noun="academic units" />
      </div>
      <div className="college-grid">
        {visibleColleges.map((c) => {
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
      </div>

      <div className="inst-band inst-band-green acad-attrs-band" style={{ marginTop: 56 }}>
        <div className="about-section-head about-head-light">
          <h2>Attributes of University of Manila Graduates</h2>
          <p>The University of Manila experience turns out well-grounded graduates anchored in three enduring ideals.</p>
        </div>
        <div className="acad-attrs-grid" aria-label="Attributes of University of Manila graduates">
          {GRADUATE_ATTRIBUTES.map((attr) => (
            <article className="acad-attr-card" key={attr.ideal}>
              <span className="acad-attr-ideal">{attr.ideal}</span>
              <h3>{attr.title}</h3>
              <p>{attr.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
