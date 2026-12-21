import { useState } from 'react'
import { university, whyUM, seal } from '../data/content.js'
import { aboutUsData } from '../data/institutional.js'
import { useInView } from '../hooks/useInView.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'
import { Icon, Lightbox, Reveal, SlidingTabs } from './UI.jsx'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']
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
  const [openLetter, setOpenLetter] = useState('A')
  const [adminTab, setAdminTab] = useState(aboutUsData.administrationGroups[0].id)
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [ref, inView] = useInView()
  const ledeRef = useScrollHighlight()

  const lightboxPhotos = aboutUsData.featuredLeaders.map((l) => ({
    src: l.photo,
    title: `${l.name} — ${l.role}`,
    alt: `${l.name}, ${l.role}`,
  }))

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
      <section className="page about-opening has-campus-bg" id="about-philosophy" aria-labelledby="about-title">
        <img
          className="about-opening-bg"
          src={`${import.meta.env.BASE_URL}photos/facade.webp`}
          alt=""
          aria-hidden="true"
        />
        <span className="about-opening-scrim" aria-hidden="true" />
        <div className="about-masthead-grid">
          <div className="about-masthead-copy">
            <h1 id="about-title" className="display about-hero-title">About the<br />University of Manila</h1>
            <div className="about-motto-callout">
              <span className="eyebrow">University Motto</span>
              <strong>{aboutUsData.motto}</strong>
            </div>
            <div className="about-quick-nav about-quick-nav-dark" role="navigation" aria-label="About Us sections">
              <button type="button" onClick={() => jumpTo('about-philosophy')}>Philosophy &amp; Motto</button>
              <button type="button" onClick={() => jumpTo('about-seal')}>University Seal</button>
              <button type="button" onClick={() => jumpTo('ideals')}>Vision &amp; Mission (ACE)</button>
              <button type="button" onClick={() => jumpTo('about-objectives')}>Objectives</button>
              <button type="button" onClick={() => jumpTo('about-values')}>Core Values</button>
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

      <section className="about-band about-band-parchment" id="about-seal" aria-labelledby="about-seal-title">
        <div className="about-seal-grid">
          <div className="about-seal-lead">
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

      <section id="ideals" className={`ideals about-ideals-center${inView ? ' in-view' : ''}`} ref={ref} aria-labelledby="ideals-title">
        <div className="section-head">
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
              >
                <span className="ace-letter">{m.letter}</span>
                <span className="ace-text">{m.text}</span>
              </button>
            )
          })}
        </div>

        <div className="why-detail">
          <div className="direct-grid is-dark cols-4" aria-label="Why the University of Manila">
            {whyUM.map((w, i) => (
              <article className="direct-card" key={w.title}>
                <span className="direct-card-meta">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            ))}
            <article className="direct-card">
              <span className="direct-card-meta">0{whyUM.length + 1}</span>
              <h3>Accredited</h3>
              <p>{university.accreditation.join(' and ')}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-band about-band-paper" id="about-objectives" aria-labelledby="about-obj-title">
        <div className="about-obj-layout">
          <div className="about-obj-lead">
            <h2 id="about-obj-title">Institutional Objectives</h2>
            <span className="about-obj-rule" aria-hidden="true" />
            <p>{aboutUsData.objectivesIntro}</p>
            <figure className="about-founder-figure">
              <img
                src={`${import.meta.env.BASE_URL}photos/mariano-statue.webp`}
                alt="Bronze statue of Dr. Mariano V. de los Santos with the University of Manila seal"
                width="260"
                height="320"
                loading="lazy"
              />
              <figcaption>Dr. Mariano V. de los Santos · Founder</figcaption>
            </figure>
          </div>
          <ol className="pillar-grid" aria-label="Institutional Objectives">
            {aboutUsData.objectives.map((o, i) => (
              <li className={`pillar-card tone-${i}`} key={i}>
                <span className="pillar-ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="pillar-tag" aria-hidden="true">Objective {String(i + 1).padStart(2, '0')}</span>
                <p>{o}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-band about-band-pine" id="about-values" aria-labelledby="about-values-title">
        <div className="about-section-head about-head-light">
          <h2 id="about-values-title">Our Core Values</h2>
          <p>{aboutUsData.coreValuesIntro}</p>
        </div>
        <div className="direct-grid is-dark cols-2" aria-label="University of Manila Core Values">
          {aboutUsData.coreValues.map((cv, i) => (
            <article className="direct-card" key={cv.title}>
              <span className="direct-card-meta">0{i + 1}</span>
              <h3>{cv.title}</h3>
              <p>{cv.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-band about-band-paper about-admin-band" id="about-admin" aria-labelledby="about-admin-title">
        <div className="about-section-head about-admin-head">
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

        <div className="tab-stack">
          {aboutUsData.administrationGroups.map((g) => (
            <div key={g.id} role="tabpanel" aria-label={g.label} className={`tab-pane${g.id === activeGroup.id ? ' is-on' : ''}`} inert={g.id !== activeGroup.id}>
              <div className="about-roster-grid">
                {g.members.map((m) => (
                  <article className="about-roster-card" key={`${m.name}-${m.role}`} tabIndex={g.id === activeGroup.id ? 0 : -1}>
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
            </div>
          ))}
        </div>

        <div className="about-contact-banner">
          <div>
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
