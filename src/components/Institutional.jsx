import { useEffect, useState } from 'react'
import { researchData, communityData, linkagesData } from '../data/institutional.js'
import { useMotion } from '../hooks/useMotion.js'
import { Icon, Lightbox, PageTitle, Reveal, SlidingTabs } from './UI.jsx'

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
          <PageTitle title="Research">
            Scholarly inquiry, institutional publications, and research collaboration led by the Research and Development Center.
          </PageTitle>
          <div className="cp-prose cp-prose-card inst-monograph">
            {researchData.about.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
        <LeaderFeature leader={dir} onOpen={() => setLightboxOpen(true)} />
      </div>

      {/* Full-bleed Deep Seal Green Vision & Mission Band */}
      <div className="inst-band inst-band-green">
        <Reveal className="inst-vm-split reveal-stagger">
          <article className="inst-vm-col">
            <span className="eyebrow">Research Vision</span>
            <p>{researchData.vision}</p>
          </article>
          <article className="inst-vm-col">
            <span className="eyebrow">Research Mission</span>
            <p>{researchData.mission}</p>
          </article>
        </Reveal>
      </div>

      <div className="inst-block">
        <div className="about-section-head">
          <span className="eyebrow about-eyebrow-dark">Research &amp; Development Center</span>
          <h2>Goals of the Center</h2>
          <p>{researchData.goalsIntro}</p>
        </div>
        <Reveal as="ol" className="cp-rule-grid reveal-stagger">
          {researchData.goals.map((g, i) => (
            <li className="cp-rule-item" key={i}>
              <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
              <p>{g}</p>
            </li>
          ))}
        </Reveal>
      </div>

      <div className="inst-block inst-band inst-band-parchment inst-block-flush">
        <div className="about-section-head">
          <span className="eyebrow about-eyebrow-dark">Scholarly Output</span>
          <h2>Research Publications</h2>
        </div>
        <Reveal className="inst-pub-grid reveal-stagger">
          {researchData.publications.map((pub) => (
            <article className="inst-pub-card inst-journal-card" key={pub.title}>
              <span className="cp-duration-pill">{pub.type}</span>
              <h3>{pub.title}</h3>
              <p>{pub.summary}</p>
              {pub.href && (
                <a className="cp-inline-link" href={pub.href} target="_blank" rel="noreferrer">
                  Open PDF Issue <Icon name="out" size={15} />
                </a>
              )}
            </article>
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
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [activeC, setActiveC] = useState(0)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const dir = communityData.director
  const outreach = communityData.outreachSpotlight
  const total = outreach.photos.length
  const go = (next) => setSlide((next + total) % total)

  const lightboxPhotos = [
    { src: dir.photo, title: `${dir.name} — ${dir.role}`, alt: `${dir.name}, ${dir.role}` },
    ...outreach.photos,
  ]

  useEffect(() => {
    if (paused || hovered || lightboxIdx !== null || mode === 'still' || total < 2) return
    const timer = setInterval(() => setSlide((i) => (i + 1) % total), 4500)
    return () => clearInterval(timer)
  }, [paused, hovered, lightboxIdx, mode, total])

  return (
    <section className="page inst-page">
      <div className="inst-hero-split">
        <div className="inst-hero-copy">
          <PageTitle title="Community Development">
            Community Extension Services and Development (CESDEV) Program — extending education, literacy, and service beyond campus.
          </PageTitle>
          <div className="inst-vm-grid" style={{ marginTop: 18 }}>
            <article className="inst-vm-card is-accent">
              <span className="eyebrow">CESDEV Vision</span>
              <p>{communityData.vision}</p>
            </article>
            <article className="inst-vm-card is-parchment">
              <span className="eyebrow">CESDEV Mission</span>
              <p>{communityData.mission}</p>
            </article>
          </div>
        </div>
        <LeaderFeature leader={dir} onOpen={() => setLightboxIdx(0)} />
      </div>

      {/* Outreach Spotlight — Full-bleed Deep Emerald Exhibition Band */}
      <div className="inst-band inst-band-green">
        <div className="about-section-head about-head-light">
          <span className="eyebrow">Community Development Activities</span>
          <h2>{outreach.title}</h2>
        </div>
        <article
          className="event-card is-square inst-exhibition-card"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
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
            <div className="event-progress-rail" aria-hidden="true">
              <i style={{ transform: `scaleX(${(slide + 1) / total})` }} />
            </div>
            <div className="event-dots-row">
              <div className="event-dots" role="group" aria-label="Outreach slides">
                {outreach.photos.map((ph, idx) => (
                  <button
                    key={ph.src}
                    type="button"
                    className="event-dot"
                    aria-label={`Show photo ${idx + 1} of ${total}`}
                    aria-current={idx === slide ? 'true' : undefined}
                    onClick={() => go(idx)}
                  />
                ))}
              </div>
              <button type="button" className="event-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
                {paused ? 'Auto-Play' : 'Pause'}
              </button>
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

      {/* Objectives & Excellence Pillars (Tonal Triad) */}
      <div className="inst-block">
        <div className="about-section-head">
          <span className="eyebrow about-eyebrow-dark">Program Direction</span>
          <h2>CESDEV Objectives</h2>
        </div>
        <Reveal as="ol" className="cp-rule-grid reveal-stagger">
          {communityData.objectives.map((item, i) => (
            <li className="cp-rule-item" key={i}>
              <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </li>
          ))}
        </Reveal>
        <h3 className="sch-subhead" style={{ marginTop: 42 }}>Attaining Excellence in Community Service</h3>
        <Reveal className="inst-triad-grid reveal-stagger">
          {communityData.excellencePillars.map((p, i) => (
            <article className={`inst-triad-card tone-${i}`} key={p}>
              <span className="inst-triad-num">0{i + 1}</span>
              <p>{p}</p>
            </article>
          ))}
        </Reveal>
      </div>

      {/* Benefits of Outreach & Engagement */}
      <div className="inst-band inst-band-parchment">
        <div className="about-section-head">
          <span className="eyebrow about-eyebrow-dark">Community Impact</span>
          <h2>Benefits of Outreach and Engagement</h2>
        </div>
        <Reveal as="ul" className="inst-benefit-grid reveal-stagger">
          {communityData.benefits.map((b) => (
            <li key={b}>
              <span className="inst-check-badge" aria-hidden="true"><Icon name="check" size={15} /></span>
              <span>{b}</span>
            </li>
          ))}
        </Reveal>
      </div>

      {/* Service-Learning */}
      <div className="inst-block">
        <div className="about-section-head">
          <span className="eyebrow about-eyebrow-dark">Three Phase Development Model</span>
          <h2>Preparing Students for Service-Learning Projects</h2>
          <p>{communityData.serviceLearningIntro}</p>
        </div>
        <Reveal as="ol" className="cp-rule-grid reveal-stagger">
          {communityData.preparationStrategies.map((s, i) => (
            <li className="cp-rule-item" key={i}>
              <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
              <p>{s}</p>
            </li>
          ))}
        </Reveal>

        <div className="inst-reflect-strip">
          <h3 className="sch-subhead" style={{ marginTop: 0 }}>Reflection Exercises Help Students To</h3>
          <ul className="inst-bullet-list">
            {communityData.reflectionBenefits.map((rb) => <li key={rb}>{rb}</li>)}
          </ul>
        </div>
      </div>

      {/* The 4 C's of Reflection — Full-bleed ACE-Inspired Interactive Deck */}
      <div className="inst-band inst-band-pine inst-block-flush">
        <div className="about-section-head about-head-light">
          <span className="eyebrow">Service-Learning Reflection</span>
          <h2>The 4 C’s of Reflection</h2>
        </div>
        <div className="about-pillars-deck" role="group" aria-label="The 4 C's of Reflection">
          {communityData.fourCs.map((c, i) => {
            const isOpen = activeC === i
            return (
              <button
                type="button"
                key={c.title}
                aria-pressed={isOpen}
                className={`about-pillar-card${isOpen ? ' is-open' : ''}`}
                onClick={() => setActiveC(i)}
                onMouseEnter={() => setActiveC(i)}
              >
                <span className="about-pillar-glyph" aria-hidden="true">{c.letter}</span>
                <div className="about-pillar-top">
                  <span className="about-pillar-num">0{i + 1}</span>
                  <h3>{c.title}</h3>
                </div>
                <p>{c.detail}</p>
              </button>
            )
          })}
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
      <PageTitle title="Linkages">
        Educational, cultural, government, and industry partnerships connecting University of Manila students to local and global opportunities.
      </PageTitle>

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
            <div className="inst-sisters-grid">
              {linkagesData.sisterSchools.map((s) => (
                <article className="inst-sister-card inst-charter-card" key={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.location}</span>
                </article>
              ))}
            </div>
            <h3 className="sch-subhead">International Partner Institutions</h3>
            <div className="inst-logo-grid">
              {linkagesData.internationalLogos.map((l) => (
                <figure className="inst-logo-tile" key={l.src}>
                  <img src={l.src} alt={l.name} loading="lazy" />
                </figure>
              ))}
            </div>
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

      {/* Faculty + OJT & SEEMESOL — Full-bleed Warm Parchment Band */}
      <div className="inst-band inst-band-parchment">
        <div className="inst-ojt-grid">
          <figure className="inst-ojt-media">
            <button type="button" onClick={() => setLightboxIdx(0)} aria-label="Enlarge On-the-Job Training poster">
              <img src={linkagesData.ojt.image} alt="University of Manila On-the-Job Training Program" loading="lazy" />
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
          </figure>
          <div>
            <span className="eyebrow about-eyebrow-dark">{linkagesData.ojt.tagline}</span>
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

      {/* Alumni Success Stories */}
      <div className="inst-block">
        <div className="about-section-head">
          <span className="eyebrow about-eyebrow-dark">Career Outcomes</span>
          <h2>Alumni Success Stories</h2>
          <p>Prepare for a successful future with programs designed by educators and industry experts. Click any spotlight to enlarge.</p>
        </div>
        <Reveal className="inst-alumni-grid reveal-stagger">
          {linkagesData.alumniStories.map((a, idx) => (
            <button
              key={a.src}
              type="button"
              className="inst-alumni-card"
              onClick={() => setLightboxIdx(idx + 1)}
              aria-label={`Enlarge ${a.title}`}
            >
              <img src={a.src} alt={a.title} loading="lazy" />
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
          ))}
        </Reveal>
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
