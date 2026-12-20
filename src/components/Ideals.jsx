import { useState, useEffect, useRef } from 'react'
import { university, whyUM, seal } from '../data/content.js'
import { aboutUsData } from '../data/institutional.js'
import { useInView } from '../hooks/useInView.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'
import { Icon, Lightbox } from './UI.jsx'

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

  const activeGroup =
    aboutUsData.administrationGroups.find((g) => g.id === adminTab) ||
    aboutUsData.administrationGroups[0]

  const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="about-page">
      {/* Preserved Signature Vision, Mission (ACE), Core Values Marquee & Why UM */}
      <section id="ideals" className={`ideals${inView ? ' in-view' : ''}`} ref={ref} aria-labelledby="ideals-title">
        <div className="section-head">
          <span className="eyebrow" style={{ color: '#f0df9e', marginBottom: 12 }}>About the University of Manila</span>
          <h1 id="ideals-title" className="display">We ACE<br />it together.</h1>
          <p className="lede" ref={ledeRef}>{highlighted(university.vision, ['accessible to all'], true)}</p>
          <div className="about-quick-nav" role="navigation" aria-label="About Us sections">
            <button type="button" onClick={() => jumpTo('about-philosophy')}>Philosophy & Motto</button>
            <button type="button" onClick={() => jumpTo('about-seal')}>University Seal</button>
            <button type="button" onClick={() => jumpTo('about-objectives')}>Objectives</button>
            <button type="button" onClick={() => jumpTo('about-policy')}>Quality Policy & Map</button>
            <button type="button" onClick={() => jumpTo('about-admin')}>Administration</button>
          </div>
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
            <article key={w.title} className="why-card" style={{ '--d': `${i * 120}ms` }}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
          <article className="why-card accred" style={{ '--d': '360ms' }}>
            <h3>Accredited</h3>
            <p>{university.accreditation.join(' and ')}</p>
          </article>
        </div>
      </section>

      {/* Philosophy of Education & Motto */}
      <section className="page about-section" id="about-philosophy">
        <div className="about-philo-grid">
          <div className="about-philo-card">
            <span className="eyebrow">Philosophy of Education</span>
            <blockquote>{aboutUsData.philosophy}</blockquote>
          </div>
          <div className="about-motto-card">
            <span className="eyebrow">University Motto</span>
            <strong>{aboutUsData.motto}</strong>
            <div className="about-motto-meta">
              <a className="cp-inline-link" href="#story">Explore Our History <Icon size={16} /></a>
              <a className="cp-inline-link" href="#research">Research & Publications <Icon size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* University Seal & Symbolism */}
      <section className="page about-section" id="about-seal">
        <div className="about-seal-grid">
          <div className="about-seal-lead">
            <span className="eyebrow">Emblem & Heritage</span>
            <h2>The University Seal</h2>
            <div className="about-seal-img-wrap">
              <img src={seal} alt="Official seal of the University of Manila" width="180" height="180" />
            </div>
            <p>{aboutUsData.sealIntro}</p>
          </div>
          <div className="about-symbol-grid">
            {aboutUsData.sealSymbols.map((item, i) => (
              <article className="about-symbol-card" key={item.symbol}>
                <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.symbol}</h3>
                  <p>{item.meaning}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Objectives */}
      <section className="page about-section" id="about-objectives">
        <div className="about-section-head">
          <span className="eyebrow">Direction & Purpose</span>
          <h2>Institutional Objectives</h2>
          <p>{aboutUsData.objectivesIntro}</p>
        </div>
        <ol className="cp-rule-grid">
          {aboutUsData.objectives.map((item, i) => (
            <li className="cp-rule-item" key={i}>
              <span className="cp-rule-num">{String(i + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Core Values Breakdown */}
      <section className="page about-section" id="about-values">
        <div className="about-section-head">
          <span className="eyebrow">Patria · Scientia · Virtus</span>
          <h2>Our Core Values</h2>
          <p>{aboutUsData.coreValuesIntro}</p>
        </div>
        <div className="sch-card-grid cols-2">
          {aboutUsData.coreValues.map((cv, i) => (
            <article className="sch-card" key={cv.title}>
              <span className="cp-program-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{cv.title}</h3>
              <p>{cv.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Quality Policy & Campus Map */}
      <section className="page about-section" id="about-policy">
        <div className="about-media-grid">
          <figure className="about-doc-card">
            <button type="button" className="about-doc-btn is-portrait" onClick={() => setLightboxIdx(2)} aria-label="Enlarge Quality Policy">
              <img src={aboutUsData.qualityPolicyImage} alt="University of Manila Quality Policy" loading="lazy" />
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
            <figcaption>
              <span className="eyebrow">Standards</span>
              <h3>Quality Policy</h3>
              <p>Click to view and zoom the official University of Manila Quality Policy document.</p>
            </figcaption>
          </figure>

          <figure className="about-doc-card">
            <button type="button" className="about-doc-btn is-landscape" onClick={() => setLightboxIdx(3)} aria-label="Enlarge Campus Map">
              <img src={aboutUsData.campusMapImage} alt="University of Manila Campus Map" loading="lazy" />
              <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
            </button>
            <figcaption>
              <span className="eyebrow">Sampaloc, Manila</span>
              <h3>Campus Map</h3>
              <p>Locate the Main Building, Annex Building, Noli-Fili Building, ABE Building, and campus facilities.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* University Administration */}
      <section className="page about-section" id="about-admin">
        <div className="about-section-head">
          <span className="eyebrow">Governance & Leadership</span>
          <h2>The University of Manila Administration</h2>
        </div>

        <div className="about-leaders-duo">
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
        </div>

        <div className="cp-tabs" role="tablist" aria-label="Administration directory categories" style={{ marginTop: 34 }}>
          {aboutUsData.administrationGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={adminTab === g.id}
              className={`cp-tab${adminTab === g.id ? ' is-active' : ''}`}
              onClick={() => setAdminTab(g.id)}
            >
              {g.label} ({g.members.length})
            </button>
          ))}
        </div>

        <div className="about-admin-grid" role="tabpanel" key={activeGroup.id}>
          {activeGroup.members.map((m) => (
            <article className="about-admin-card" key={`${m.name}-${m.role}`}>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </article>
          ))}
        </div>

        <div className="about-contact-strip">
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
