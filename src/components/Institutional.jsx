import { useEffect, useRef, useState } from 'react'
import { researchData, communityData, linkagesData } from '../data/institutional.js'
import { useMotion } from '../hooks/useMotion.js'
import { Icon, Lightbox, PageBanner, Reveal, SlidingTabs } from './UI.jsx'
import LinkageMap from './LinkageMap.jsx'
import VisionMission from './VisionMission.jsx'

const PREP_STAGES = [
  {
    roman: 'I',
    steps: [
      { idx: 0, title: 'Syllabus & Course Rationale' },
      { idx: 1, title: 'Expectations & Student Responsibilities' },
    ],
  },
  {
    roman: 'II',
    steps: [
      { idx: 2, title: 'Community Partner in Class' },
    ],
  },
  {
    roman: 'III',
    steps: [
      { idx: 3, title: 'Partner Site Orientation' },
      { idx: 4, title: 'Cultural Competency' },
    ],
  },
]

function BlendedLeader({ leader, onOpen }) {
  return (
    <figure className="inst-blended-leader">
      <button
        type="button"
        className="inst-blended-btn"
        onClick={onOpen}
        aria-label={`Enlarge portrait of ${leader.name}`}
      >
        <div className="inst-blended-media">
          <img src={leader.photo} alt={leader.name} />
          <span className="inst-blended-fade" aria-hidden="true" />
        </div>
        <span className="inst-blended-caption">
          <strong>{leader.name}</strong>
          <small>{leader.role}</small>
        </span>
      </button>
    </figure>
  )
}

export function Research() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const dir = researchData.director

  return (
    <section className="page inst-page inst-has-hero">
      <header className="inst-cinema-hero">
        <img
          className="inst-cinema-bg"
          src={`${import.meta.env.BASE_URL}photos/c-library.webp`}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <span className="inst-cinema-scrim" aria-hidden="true" />
        <div className="inst-cinema-grid">
          <div className="inst-cinema-copy">
            <span className="tab-hero-eyebrow">Research &amp; Development Center</span>
            <h1 className="display">Research</h1>
            <div className="inst-cinema-prose">
              {researchData.about.map((para, i) => <p key={i}>{para}</p>)}
            </div>
          </div>
          <BlendedLeader leader={dir} onOpen={() => setLightboxOpen(true)} />
        </div>
      </header>

      <div className="inst-band inst-band-green">
        <Reveal><VisionMission tone="dark" name="Research" vision={researchData.vision} mission={researchData.mission} /></Reveal>
      </div>

      <div className="inst-block">
        <div className="about-section-head">
          <h2>Goals of the Center</h2>
          <p>{researchData.goalsIntro}</p>
        </div>
        <div className="research-folio" aria-label="Goals of the Research and Development Center">
          {(() => {
            const half = Math.ceil(researchData.goals.length / 2)
            const leftGoals = researchData.goals.slice(0, half)
            const rightGoals = researchData.goals.slice(half)
            return (
              <>
                <ol className="research-folio-col">
                  {leftGoals.map((g, k) => {
                    const num = k + 1
                    return (
                      <li className="research-folio-slip" key={num}>
                        <span className="research-folio-num" aria-hidden="true">{num}</span>
                        <div className="research-folio-body">
                          <span className="research-folio-tag">Mandate {num}</span>
                          <p>{g}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
                <ol className="research-folio-col is-offset" start={half + 1}>
                  {rightGoals.map((g, k) => {
                    const num = half + k + 1
                    return (
                      <li className="research-folio-slip is-alt" key={num}>
                        <span className="research-folio-num" aria-hidden="true">{num}</span>
                        <div className="research-folio-body">
                          <span className="research-folio-tag">Mandate {num}</span>
                          <p>{g}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </>
            )
          })()}
        </div>
      </div>

      <div className="inst-block inst-band inst-band-parchment inst-block-flush">
        <div className="about-section-head">
          <h2>Research Publications</h2>
        </div>
        <Reveal className="inst-pub-grid reveal-stagger">
          {researchData.publications.map((pub, i) => (
            <JournalCard pub={pub} tone={i % 3} key={pub.title} />
          ))}
        </Reveal>
      </div>

      {lightboxOpen && (
        <Lightbox
          photos={[{ src: dir.photo, title: `${dir.name} — ${dir.role}`, alt: `${dir.name}, ${dir.role}` }]}
          index={0}
          onChange={() => {}}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </section>
  )
}

export function CommunityDevelopment() {
  const mode = useMotion()
  const [slide, setSlide] = useState(0)
  const thumbRefs = useRef([])
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const dir = communityData.director
  const outreach = communityData.outreachSpotlight
  const total = outreach.photos.length
  const go = (next) => setSlide((next + total) % total)

  const lightboxPhotos = [
    { src: dir.photo, title: `${dir.name} — ${dir.role}`, alt: `${dir.name}, ${dir.role}` },
    ...outreach.photos,
  ]

  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (slide + d + total) % total
    go(n)
    thumbRefs.current[n]?.focus()
  }

  return (
    <section className="page inst-page inst-has-hero">
      <header className="inst-cinema-hero">
        <img
          className="inst-cinema-bg"
          src={`${import.meta.env.BASE_URL}photos/events/blood1.jpg`}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <span className="inst-cinema-scrim" aria-hidden="true" />
        <div className="inst-cinema-grid">
          <div className="inst-cinema-copy">
            <span className="tab-hero-eyebrow">Community Extension Services &amp; Development</span>
            <h1 className="display">Community Development</h1>
            <VisionMission tone="dark" name="CESDEV" vision={communityData.vision} mission={communityData.mission} stacked />
          </div>
          <BlendedLeader leader={dir} onOpen={() => setLightboxIdx(0)} />
        </div>
      </header>

      <div className="inst-band inst-band-green">
        <div className="about-section-head about-head-light">
          <h2>{outreach.title}</h2>
        </div>
        <article className="event-card is-square inst-exhibition-card" onKeyDown={onKey}>
          <div className="event-media">
            <div className="event-viewport">
              <div className="event-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                {outreach.photos.map((ph, idx) => (
                  <button
                    key={ph.src}
                    type="button"
                    className="event-slide"
                    onClick={() => setLightboxIdx(idx + 1)}
                    aria-label={`Open ${ph.title} (${idx + 1} of ${total})`}
                  >
                    <img src={ph.src} alt={ph.alt} loading={idx === 0 ? 'eager' : 'lazy'} decoding="async" />
                    <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
                  </button>
                ))}
              </div>
              <button type="button" className="event-slide-arrow prev" aria-label="Previous outreach photo" onClick={() => go(slide - 1)}>
                <Icon name="left" size={20} />
              </button>
              <button type="button" className="event-slide-arrow next" aria-label="Next outreach photo" onClick={() => go(slide + 1)}>
                <Icon name="right" size={20} />
              </button>
            </div>
            <div className="event-dots-row">
              <div className="event-thumbs" role="group" aria-label="Choose an outreach photo (left and right arrow keys also work)">
                {outreach.photos.map((ph, idx) => (
                  <button
                    key={ph.src}
                    type="button"
                    className="event-thumb"
                    ref={(el) => { thumbRefs.current[idx] = el }}
                    aria-label={`Show photo ${idx + 1} of ${total}`}
                    aria-current={idx === slide ? 'true' : undefined}
                    onClick={() => go(idx)}
                  >
                    <img src={ph.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="event-copy">
            <span className="event-meta-count">{slide + 1} / {total} Photos</span>
            <h3>Botolan, Zambales Outreach</h3>
            <p>{outreach.description}</p>
            <p>Click any photo to enlarge and zoom into the full gallery of outreach activities.</p>
          </div>
        </article>
      </div>

      <div className="inst-block">
        <div className="about-section-head">
          <h2>CESDEV Objectives</h2>
        </div>
        <ol className="obj-sketch-grid" aria-label="CESDEV Objectives">
          {communityData.objectives.map((o, i) => (
            <li className="obj-sketch-card" key={i}>
              <span className="obj-sketch-num" aria-hidden="true">{i + 1}</span>
              <p>{o}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="inst-band inst-band-parchment is-tight-band">
        <div className="benefits-compact">
          <header className="benefits-compact-head">
            <span className="benefits-compact-num" aria-hidden="true">{communityData.benefits.length}</span>
            <div className="benefits-compact-title">
              <h2>Benefits of Outreach and Engagement</h2>
              <p>How sustained community service strengthens both students and partner communities.</p>
            </div>
          </header>
          <ol className="benefits-compact-grid" aria-label="Benefits of Outreach and Engagement">
            {communityData.benefits.map((b, i) => (
              <li className="benefits-compact-item" key={b}>
                <span className="benefits-compact-idx" aria-hidden="true">{i + 1}</span>
                <p>{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="inst-block prep-triptych-block">
        <div className="prep-triptych-intro">
          <h2>Preparing Students for Service-Learning Projects</h2>
          <p>{communityData.serviceLearningIntro}</p>
        </div>

        <div className="prep-triptych" aria-label="Service-learning preparation stages">
          {PREP_STAGES.map((stage) => (
            <section className="prep-stage" key={stage.roman} aria-label={`Stage ${stage.roman}`}>
              <span className="prep-stage-watermark" aria-hidden="true">{stage.roman}</span>
              <ul className="prep-stage-steps">
                {stage.steps.map(({ idx, title }) => {
                  const text = communityData.preparationStrategies[idx]
                  if (!text) return null
                  return (
                    <li className="prep-stage-item" key={idx}>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="inst-band inst-band-pine inst-block-flush no-seal-watermark">
        <div className="four-cs-head">
          <span className="four-cs-eyebrow">Service-Learning Framework</span>
          <h2>The 4 <span>C’s</span> of Reflection</h2>
        </div>
        <div className="four-cs-showcase" aria-label="The 4 C's of Reflection">
          {communityData.fourCs.map((c, idx) => (
            <article className="four-c-pillar" key={c.title}>
              <span className="four-c-ghost" aria-hidden="true">{c.letter}</span>
              <span className="four-c-index" aria-hidden="true">{idx + 1}</span>
              <h3 className="four-c-word">
                <span className="four-c-initial">{c.letter}</span>
                <span className="four-c-rest">{c.title.slice(1)}</span>
              </h3>
              <span className="four-c-rule" aria-hidden="true" />
              <p>{c.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          photos={lightboxPhotos}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </section>
  )
}

function JournalCard({ pub, tone }) {
  return (
    <article className={`jcard-static tone-${tone}`}>
      <div className="jcard-static-head">
        <span className="inst-journal-pill">{pub.type}</span>
        <h3>{pub.title}</h3>
      </div>
      <div className="jcard-static-body">
        <p>{pub.summary}</p>
        {pub.href && (
          <a className="cp-inline-link" href={pub.href} target="_blank" rel="noreferrer">
            Open PDF issue <Icon name="out" size={15} />
          </a>
        )}
      </div>
    </article>
  )
}

function AlumniStage({ stories, onOpen }) {
  const [i, setI] = useState(0)
  const n = stories.length
  const a = stories[i]
  return (
    <div className="astage" role="group" aria-roledescription="carousel" aria-label="Alumni success stories">
      <div className="astage-main">
        <button type="button" className="astage-img" onClick={() => onOpen(i + 1)} aria-label={`Enlarge ${a.title}`}>
          <img key={a.src} src={a.src} alt={a.title} />
          <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
        </button>
      </div>
      <ul className="astage-thumbs">
        {stories.map((s, k) => (
          <li key={s.src}>
            <button type="button" className={k === i ? 'is-active' : ''} aria-pressed={k === i} aria-label={`Show ${s.title}`} onClick={() => setI(k)}>
              <img src={s.src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Linkages() {
  const [tab, setTab] = useState('international')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const tabs = [
    { id: 'international', label: 'International Linkages' },
    { id: 'local', label: `Local & Industry Partners (${linkagesData.industryPartners.length})` },
    { id: 'memberships', label: `Memberships (${linkagesData.memberships.length})` },
  ]

  const lightboxPhotos = [
    { src: linkagesData.ojt.image, title: 'On-the-Job Training Program — University of Manila', alt: 'University of Manila OJT experience' },
    ...linkagesData.alumniStories.map((a) => ({ src: a.src, title: a.title, alt: a.title })),
  ]

  return (
    <section className="page inst-page inst-has-hero">
      <PageBanner
        title="Linkages"
        eyebrow="Global & Industry Partnerships"
        image="photos/c-quadrangle.webp"
      >
        <div className="linkages-hero-intro">
          {linkagesData.intro.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </PageBanner>

      <SlidingTabs
        tabs={tabs}
        active={tab}
        onChange={setTab}
        label="Partnership categories"
      />

      <div className="cp-tabpanel" role="tabpanel" key={tab} style={{ marginBottom: 56 }}>
        {tab === 'international' && (
          <div>
            <h2>Sisterhood Agreements &amp; Academic Exchanges</h2>
            <LinkageMap schools={linkagesData.sisterSchools} />
          </div>
        )}

        {tab === 'local' && (
          <div>
            <h2>Industry &amp; Government Partners</h2>
            <div className="inst-logo-grid">
              {linkagesData.industryPartners.map((p) => (
                <figure className="inst-logo-tile" key={p.name}>
                  <img src={p.src} alt={p.name} loading="lazy" />
                  <figcaption>{p.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {tab === 'memberships' && (
          <div>
            <h2>Membership with Professional &amp; Academic Organizations</h2>
            <div className="inst-logo-grid">
              {linkagesData.memberships.map((m) => (
                <figure className="inst-logo-tile" key={m.name}>
                  <img src={m.src} alt={m.name} loading="lazy" />
                  <figcaption>{m.name}</figcaption>
                </figure>
              ))}
            </div>
            <ul className="inst-benefit-grid" style={{ marginTop: 28 }}>
              {linkagesData.otherMemberships.map((om) => (
                <li key={om}>
                  <span className="inst-check-badge" aria-hidden="true"><Icon name="check" size={15} /></span>
                  <span>{om}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="inst-band inst-band-parchment is-tight-band">
        <div className="inst-ojt-grid">
          <figure className="inst-ojt-media">
            <button type="button" onClick={() => setLightboxIdx(0)} aria-label="Enlarge On-the-Job Training poster">
              <img src={linkagesData.ojt.image} alt="University of Manila On-the-Job Training Program" loading="lazy" />
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
          </figure>
          <div>
            <h2 className="inst-display-sub">{linkagesData.ojt.title}</h2>
            <img className="inst-seemesol" src={linkagesData.ojt.seemesolLogo} alt="SEEMESOL career partner logo" />
            <div className="cp-prose">
              {linkagesData.ojt.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="inst-faculty-banner">
              <h3>{linkagesData.facultyHighlight.title}</h3>
              <p>{linkagesData.facultyHighlight.body}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="inst-block">
        <div className="about-section-head">
          <h2>Alumni Success Stories</h2>
        </div>
        <AlumniStage stories={linkagesData.alumniStories} onOpen={setLightboxIdx} />
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          photos={lightboxPhotos}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </section>
  )
}
