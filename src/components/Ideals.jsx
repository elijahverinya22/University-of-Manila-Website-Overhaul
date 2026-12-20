import { useState, useEffect, useRef } from 'react'
import { university, whyUM, seal } from '../data/content.js'
import { aboutUsData } from '../data/institutional.js'
import { useInView } from '../hooks/useInView.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'
import { Icon, Lightbox, Reveal, SlidingTabs } from './UI.jsx'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']
const VALUE_INITIALS = ['C', 'A', 'I', 'P']
const SEAL_IDEALS = [
  { term: 'Patria', meaning: 'Love of country and fatherland' },
  { term: 'Scientia', meaning: 'Pursuit of knowledge and wisdom' },
  { term: 'Virtus', meaning: 'Commitment to moral virtue' },
]

function initials(name) {
  return name
    .replace(/\b(Dr|Atty|Prof|Engr|Ms|Mr)\.\s*/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .filter((w) => !['de', 'del', 'los', 'of', 'the', 'and'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

export default function Ideals() {
  const marquee = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (marquee.current) io.observe(marquee.current)
    return () => io.disconnect()
  }, [])
  const [paused, setPaused] = useState(false)
  const [openLetter, setOpenLetter] = useState('A')
  const [activeValue, setActiveValue] = useState(0)
  const [adminTab, setAdminTab] = useState(aboutUsData.administrationGroups[0].id)
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [ref, inView] = useInView()
  const ledeRef = useScrollHighlight()

  const lightboxPhotos = [
    ...aboutUsData.featuredLeaders.map((l) => ({
      src: l.photo,
      title: `${l.name} — ${l.role}`,
      alt: `${l.name}, ${l.role}`,
    })),
    {
      src: aboutUsData.qualityPolicyImage,
      title: 'University of Manila — Quality Policy',
      alt: 'University of Manila Quality Policy',
    },
    {
      src: aboutUsData.campusMapImage,
      title: 'University of Manila — Campus Map',
      alt: 'University of Manila Campus Map',
    },
  ]

  const adminTabs = aboutUsData.administrationGroups.map((g) => ({
    id: g.id,
    label: `${g.label} (${g.members.length})`,
  }))

  const activeGroup =
    aboutUsData.administrationGroups.find((g) => g.id === adminTab) ||
    aboutUsData.administrationGroups[0]

  const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="about-page">
      {/* 1. Opening Editorial Masthead & Philosophy / Motto */}
      <section className="page about-opening" id="about-philosophy" aria-labelledby="about-title">
        <div className="about-masthead-grid">
          <div className="about-masthead-copy">
            <span className="eyebrow about-eyebrow-dark">About the University of Manila</span>
            <h1 id="about-title" className="display about-hero-title">About the<br />University of Manila</h1>
            <div className="about-motto-callout">
              <span className="eyebrow">University Motto</span>
              <strong>{aboutUsData.motto}</strong>
            </div>
            <div className="about-quick-nav about-quick-nav-light" role="navigation" aria-label="About Us sections">
              <button type="button" onClick={() => jumpTo('about-philosophy')}>Philosophy &amp; Motto</button>
              <button type="button" onClick={() => jumpTo('about-seal')}>University Seal</button>
              <button type="button" onClick={() => jumpTo('ideals')}>Vision &amp; Mission (ACE)</button>
              <button type="button" onClick={() => jumpTo('about-objectives')}>Objectives</button>
              <button type="button" onClick={() => jumpTo('about-values')}>Core Values</button>
              <button type="button" onClick={() => jumpTo('about-policy')}>Quality Policy &amp; Map</button>
              <button type="button" onClick={() => jumpTo('about-admin')}>Administration</button>
            </div>
          </div>

          <aside className="about-philo-monolith" aria-label="Philosophy of Education">
            <span className="about-philo-quote-mark" aria-hidden="true">“</span>
            <span className="eyebrow">Philosophy of Education</span>
            <blockquote className="about-philo-quote">
              {aboutUsData.philosophy
                .split(/(love of country \(Patria\)|Love of Science \(Scientia\)|Love of Virtue \(Virtus\))/)
                .map((part, i) => (i % 2 === 1 ? <em key={i} className="about-ideal-em">{part}</em> : part))}
            </blockquote>
            <div className="about-motto-meta">
              <a className="cp-inline-link" href="#story">Explore Our History <Icon size={16} /></a>
              <a className="cp-inline-link" href="#research">Research &amp; Publications <Icon size={16} /></a>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. University Seal & Symbolism */}
      <section className="about-band about-band-parchment" id="about-seal" aria-labelledby="about-seal-title">
        <div className="about-seal-grid">
          <div className="about-seal-lead">
            <span className="eyebrow about-eyebrow-dark">Emblem &amp; Heritage</span>
            <h2 id="about-seal-title">The University Seal</h2>
            <div className="about-seal-stage">
              <div className="about-seal-ring" aria-hidden="true" />
              <div className="about-seal-ring is-outer" aria-hidden="true" />
              <img src={seal} alt="Official seal of the University of Manila" width="210" height="210" />
            </div>
            <p className="about-seal-intro">The University of Manila seal embodies the trilogy of UM Ideals:</p>
            <dl className="about-seal-ideals">
              {SEAL_IDEALS.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="about-symbol-ledger" role="list" aria-label="Seal symbolism">
            {aboutUsData.sealSymbols.map((item, i) => (
              <article role="listitem" key={item.symbol} className="about-symbol-row">
                <span className="about-symbol-num" aria-hidden="true">{ROMAN[i]}</span>
                <div className="about-symbol-copy">
                  <strong>{item.symbol}</strong>
                  <span>{item.meaning}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Signature Vision, Mission (ACE), Core Values Marquee & Why UM */}
      <section id="ideals" className={`ideals about-ideals-center${inView ? ' in-view' : ''}`} ref={ref} aria-labelledby="ideals-title">
        <div className="section-head">
          <span className="eyebrow" style={{ color: '#f0df9e', marginBottom: 12 }}>Vision &amp; Mission</span>
          <h2 id="ideals-title" className="display">We ACE it together.</h2>
          <p className="lede" ref={ledeRef}>{highlighted(university.vision, ['accessible to all'], true)}</p>
        </div>

        <div className="ace" role="group" aria-label="Our mission">
          {university.mission.map((m) => {
            const isOpen = openLetter === m.letter
            return (
              <button
                key={m.letter}
                aria-pressed={isOpen}
                className={`ace-card${isOpen ? ' is-open' : ''}`}
                onClick={() => setOpenLetter(m.letter)}
                onMouseEnter={() => setOpenLetter(m.letter)}
              >
                <span className="ace-letter">{m.letter}</span>
                <span className="ace-text">{m.text}</span>
              </button>
            )
          })}
        </div>

        <button className="text-btn pause" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'} Core Values</button>
        <div ref={marquee} className="values-marquee" aria-label={`Core values: ${university.coreValues.join(', ')}`}>
          <div style={{ animationPlayState: paused || !visible ? 'paused' : 'running' }} className="marquee-track" aria-hidden="true">
            {[...university.coreValues, ...university.coreValues, ...university.coreValues].map((v, i) => (
              <span key={i}>{v} <b>—</b></span>
            ))}
          </div>
        </div>

        <div className="why-grid">
          {whyUM.map((w, i) => (
            <article key={w.title} className="why-card" style={{ '--d': `${i * 95}ms` }}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
          <article className="why-card accred" style={{ '--d': '285ms' }}>
            <h3>Accredited</h3>
            <p>{university.accreditation.join(' and ')}</p>
          </article>
        </div>
      </section>

      {/* 4. Institutional Objectives — Editorial Broadsheet Ledger */}
      <section className="about-band about-band-paper" id="about-objectives" aria-labelledby="about-obj-title">
        <div className="about-obj-layout">
          <div className="about-obj-lead">
            <span className="eyebrow about-eyebrow-dark">Direction &amp; Purpose</span>
            <h2 id="about-obj-title">Institutional Objectives</h2>
            <p>{aboutUsData.objectivesIntro}</p>
          </div>
          <Reveal as="ol" className="about-ledger reveal-stagger">
            {aboutUsData.objectives.map((item, i) => (
              <li className="about-ledger-row" key={i}>
                <span className="about-ledger-num">{String(i + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Our Core Values — ACE-Inspired Interactive 4-Pillar Deck */}
      <section className="about-band about-band-pine" id="about-values" aria-labelledby="about-values-title">
        <div className="about-section-head about-head-light">
          <span className="eyebrow">Patria · Scientia · Virtus</span>
          <h2 id="about-values-title">Our Core Values</h2>
          <p>{aboutUsData.coreValuesIntro}</p>
        </div>
        <div className="about-pillars-deck" role="group" aria-label="University of Manila Core Values">
          {aboutUsData.coreValues.map((cv, i) => {
            const isActive = activeValue === i
            return (
              <button
                type="button"
                key={cv.title}
                aria-pressed={isActive}
                className={`about-pillar-card${isActive ? ' is-open' : ''}`}
                onClick={() => setActiveValue(i)}
                onMouseEnter={() => setActiveValue(i)}
              >
                <span className="about-pillar-glyph" aria-hidden="true">{VALUE_INITIALS[i]}</span>
                <div className="about-pillar-top">
                  <span className="about-pillar-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{cv.title}</h3>
                </div>
                <p>{cv.detail}</p>
              </button>
            )
          })}
        </div>
      </section>

      {/* 6. Quality Policy & Campus Map — Curated Archival Folio */}
      <section className="about-band about-band-parchment" id="about-policy" aria-label="Quality Policy and Campus Map">
        <Reveal className="about-media-grid reveal-stagger">
          <figure className="about-doc-card about-folio-frame">
            <button type="button" className="about-doc-btn is-portrait" onClick={() => setLightboxIdx(2)} aria-label="Enlarge Quality Policy">
              <span className="about-folio-mat">
                <img src={aboutUsData.qualityPolicyImage} alt="University of Manila Quality Policy" loading="lazy" />
              </span>
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
            <figcaption>
              <span className="eyebrow about-eyebrow-dark">Standards</span>
              <h3>Quality Policy</h3>
              <p>Click to view and zoom the official University of Manila Quality Policy document.</p>
            </figcaption>
          </figure>

          <figure className="about-doc-card about-folio-frame is-wide">
            <button type="button" className="about-doc-btn is-landscape" onClick={() => setLightboxIdx(3)} aria-label="Enlarge Campus Map">
              <img src={aboutUsData.campusMapImage} alt="University of Manila Campus Map" loading="lazy" />
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
            <figcaption>
              <span className="eyebrow about-eyebrow-dark">Sampaloc, Manila</span>
              <h3>Campus Map</h3>
              <p>Locate the Main Building, Annex Building, Noli-Fili Building, ABE Building, and campus facilities.</p>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* 7. University Administration & Contact */}
      <section className="about-band about-band-paper about-admin-band" id="about-admin" aria-labelledby="about-admin-title">
        <div className="about-section-head about-admin-head">
          <span className="eyebrow about-eyebrow-dark">Governance &amp; Leadership</span>
          <h2 id="about-admin-title">The University of Manila Administration</h2>
        </div>

        <Reveal className="about-leaders-duo reveal-stagger">
          {aboutUsData.featuredLeaders.map((leader, idx) => (
            <figure className="cp-portrait-frame about-leader-frame" key={leader.name}>
              <button
                type="button"
                className="cp-portrait-btn"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Enlarge portrait of ${leader.name}`}
              >
                <img src={leader.photo} alt={leader.name} loading="lazy" />
                <span className="cp-portrait-scrim" aria-hidden="true" />
                <span className="photo-cue cp-portrait-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
                <span className="cp-portrait-caption">
                  <strong>{leader.name}</strong>
                  <small>{leader.role}</small>
                </span>
              </button>
            </figure>
          ))}
        </Reveal>

        <SlidingTabs
          tabs={adminTabs}
          active={adminTab}
          onChange={setAdminTab}
          label="Administration directory categories"
          className="about-admin-tabs"
          style={{ marginTop: 42 }}
        />

        <div className="about-roster-grid cp-tabpanel" role="tabpanel" key={activeGroup.id}>
          {activeGroup.members.map((m) => (
            <article className="about-roster-card" key={`${m.name}-${m.role}`}>
              <span className="about-roster-monogram" aria-hidden="true">{initials(m.name)}</span>
              <div className="about-roster-copy">
                <h3>{m.name}</h3>
                <ul>
                  {m.role.split(';').map((r) => r.trim()).filter(Boolean).map((roleLine) => (
                    <li key={roleLine}>{roleLine}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="about-contact-banner">
          <div>
            <span className="eyebrow">Contact Information</span>
            <h3>The University of Manila</h3>
          </div>
          <div className="about-contact-items">
            <div className="cp-office-row"><Icon name="pin" size={18} /><span>{aboutUsData.contact.address}</span></div>
            <div className="cp-office-row">
              <Icon name="phone" size={18} />
              <div className="cp-phones">
                {aboutUsData.contact.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/[^\d+]/g, '')}`}>{p}</a>
                ))}
              </div>
            </div>
            <a className="cp-inline-link" href={`mailto:${aboutUsData.contact.email}`}>{aboutUsData.contact.email} <Icon size={15} /></a>
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          photos={lightboxPhotos}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </div>
  )
}
