import { useEffect, useRef, useState } from 'react'
import { researchData, communityData, linkagesData } from '../data/institutional.js'
import { useMotion } from '../hooks/useMotion.js'
import { Icon, Lightbox, PageTitle, Reveal, SlidingTabs } from './UI.jsx'
import LinkageMap from './LinkageMap.jsx'
import VisionMission from './VisionMission.jsx'

function LeaderFeature({ leader, onOpen }) {
  return (
    <figure className="cp-portrait-frame inst-leader-frame">
      <button
        type="button"
        className="cp-portrait-btn"
        onClick={onOpen}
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
    </figure>
  )
}

export function Research() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const dir = researchData.director

  return (
    <section className="page inst-page">
      <div className="inst-hero-split">
        <div className="inst-hero-copy">
          <PageTitle title="Research" />
          <div className="cp-prose cp-prose-card inst-monograph">
            {researchData.about.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
        <LeaderFeature leader={dir} onOpen={() => setLightboxOpen(true)} />
      </div>

      <div className="inst-band inst-band-green">
        <Reveal><VisionMission tone="dark" name="Research" vision={researchData.vision} mission={researchData.mission} /></Reveal>
      </div>

      <div className="inst-block">
        <div className="about-section-head">
          <h2>Goals of the Center</h2>
          <p>{researchData.goalsIntro}</p>
        </div>
        <div className="goals-dotted-map" aria-label="Goals of the Research and Development Center">
          {[researchData.goals.slice(0, 3), researchData.goals.slice(3)].map((row, rowIdx) => (
            <ol className="goals-dotted-row" key={rowIdx} start={rowIdx * 3 + 1}>
              {row.map((g, i) => {
                const num = rowIdx * 3 + i + 1
                return (
                  <li className="goals-dotted-node" key={num}>
                    <span className="goals-node-dot" aria-hidden="true">{num}</span>
                    <span className="goals-node-stem" aria-hidden="true" />
                    <p>{g}</p>
                  </li>
                )
              })}
            </ol>
          ))}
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
    <section className="page inst-page">
      <div className="inst-hero-split">
        <div className="inst-hero-copy">
          <PageTitle title="Community Development" />
          <VisionMission name="CESDEV" vision={communityData.vision} mission={communityData.mission} />
        </div>
        <LeaderFeature leader={dir} onOpen={() => setLightboxIdx(0)} />
      </div>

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
        <ol className="obj-monument-grid" aria-label="CESDEV Objectives">
          {communityData.objectives.map((o, i) => (
            <li className="obj-monument" key={i}>
              <span className="obj-monument-num" aria-hidden="true">{i + 1}</span>
              <div className="obj-monument-box">
                <p>{o}</p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="sch-subhead" style={{ marginTop: 56 }}>Attaining Excellence in Community Service</h3>
        <ol className="step-ribbon" aria-label="Attaining Excellence in Community Service">
          {communityData.excellencePillars.map((x, i) => (
            <li className="step-ribbon-item" key={i}>
              <span className="step-ribbon-dot" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <p>{x}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="inst-band inst-band-parchment">
        <div className="benefits-editorial">
          <div className="benefits-lead">
            <span className="benefits-count" aria-hidden="true">{communityData.benefits.length}</span>
            <h2>Benefits of Outreach and Engagement</h2>
            <span className="about-obj-rule" aria-hidden="true" />
            <p className="benefits-sub">How sustained community service strengthens both students and partner communities.</p>
          </div>
          <ol className="benefits-wall" aria-label="Benefits of Outreach and Engagement">
            {communityData.benefits.map((b, i) => (
              <li className="benefits-entry" key={b}>
                <span className="benefits-idx" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <p>{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="inst-block">
        <div className="prep-journey">
          <div className="prep-journey-lead">
            <h2>Preparing Students for Service-Learning Projects</h2>
            <span className="about-obj-rule" aria-hidden="true" />
            <p>{communityData.serviceLearningIntro}</p>
          </div>
          <ol className="prep-spine" aria-label="Service-learning preparation phases">
            {communityData.preparationStrategies.map((x, i) => (
              <li className="prep-step" key={i}>
                <span className="prep-step-node" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="prep-step-copy">
                  <span className="prep-step-label">Phase {i + 1}</span>
                  <p>{x}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="inst-reflect-panel">
          <div className="inst-reflect-head">
            <h3>Reflection Exercises Help Students To</h3>
          </div>
          <ol className="reflect-bento" aria-label="Reflection benefits">
            {communityData.reflectionBenefits.map((x, i) => (
              <li className="reflect-tile" key={i}>
                <span className="reflect-tile-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <p>{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="inst-band inst-band-pine inst-block-flush">
        <div className="about-section-head about-head-light">
          <h2>The 4 C’s of Reflection</h2>
        </div>
        <div className="direct-grid is-dark cols-2" aria-label="The 4 C's of Reflection">
          {communityData.fourCs.map((c) => (
            <article className="direct-card" key={c.title}>
              <span className="direct-card-meta">{c.letter}</span>
              <h3>{c.title}</h3>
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
    <section className="page inst-page">
      <PageTitle title="Linkages" />

      <div className="cp-prose cp-prose-card is-two-col inst-monograph-top" style={{ marginBottom: 40 }}>
        {linkagesData.intro.map((para, i) => <p key={i}>{para}</p>)}
      </div>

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

      <div className="inst-band inst-band-parchment">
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
