import { useEffect, useRef, useState } from 'react'
import { useMotion, useReorder } from '../hooks/useMotion.js'
import { useSaved } from '../hooks/useSaved.js'
import {
  offices, matches, studentServices, studentPrograms, campusEvents, alumniData,
} from '../data/explore.js'
import { contact } from '../data/content.js'
import { Field, Icon, Lightbox, PageTitle, Reveal } from './UI.jsx'

function PhoneLinks({ phone, iconSize = 18 }) {
  return <div className="numbers"><Icon name="phone" size={iconSize} /><div className="number-list">{phone.split(' / ').map(n => n.length === 9
    ? <a key={n} href={'tel:+632' + n.replaceAll('-', '')}>(02) {n}</a>
    : <span key={n}>{n}</span>)}</div></div>
}

export function Office({ office }) {
  return <article className="office">
    <h2>{office.title}</h2><p>{office.topic}</p>
    <div><Icon name="pin" size={18} />{office.location}</div>
    <PhoneLinks phone={office.phone} />
  </article>
}

const SERVICE_META = [
  { icon: 'list', tone: 'emerald' },
  { icon: 'wallet', tone: 'gold' },
  { icon: 'cap', tone: 'sage' },
  { icon: 'book', tone: 'forest' },
  { icon: 'chat', tone: 'emerald' },
  { icon: 'pin', tone: 'gold' },
  { icon: 'calendar', tone: 'forest' },
  { icon: 'hall', tone: 'sage' },
]

export function Directory({ detail }) {
  const [q, setQ] = useState('')
  const list = useReorder(q + '|' + detail)
  const office = /^\d+$/.test(detail) ? offices[detail] : undefined
  const rows = office ? [office] : offices.filter(o => matches(q, o.title, o.location, o.topic))
  return <section className="page">
    <PageTitle title="Office Directory" />
    {office ? <a className="text-btn" href="#directory" onClick={() => setQ('')}><Icon name="left" /> All Offices</a> :
      <Field label="Search offices" value={q} setValue={setQ} placeholder="Registrar, tuition, library…" />}
    <p className="hint" role="status">{rows.length} {rows.length === 1 ? 'office' : 'offices'} · <a href="#services">View all student services</a></p>
    {!rows.length && <button className="text-btn" onClick={() => setQ('')}>Clear Search</button>}
    <div className="dir-table-wrap">
      <div className="dir-table-head" aria-hidden="true">
        <span>#</span><span>Office</span><span>Handles</span><span>Location</span><span>Direct Line</span>
      </div>
      <div ref={list} className="dir-table">
        {rows.map(o => {
          const idx = offices.indexOf(o)
          return <article className="dir-row" key={o.title}>
            <span className="dir-num" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
            <div className="dir-office"><h2>{o.title}</h2></div>
            <div className="dir-topic"><span className="dir-label">Handles</span>{o.topic}</div>
            <div className="dir-loc"><span className="dir-label">Location</span><Icon name="pin" size={16} /><span>{o.location}</span></div>
            <div className="dir-phone"><span className="dir-label">Direct Line</span><PhoneLinks phone={o.phone} iconSize={16} /></div>
          </article>
        })}
      </div>
    </div>
    <p className="hint">For seven-digit local numbers, call <a href="tel:+63287355085">(02) 8735-5085</a> and ask to be connected to the office.</p>
    <a href="#contact" className="btn btn-solid">Campus Directions <Icon /></a>
  </section>
}

export function Services() {
  const [q, setQ] = useState('')
  const grid = useReorder(q)
  const items = studentServices
    .map((s, i) => ({ ...s, office: offices[s.officeIndex], visual: SERVICE_META[i % SERVICE_META.length] }))
    .filter(s => matches(q, s.office.title, s.tag, s.summary, s.office.location, s.office.topic))
  return <section className="page">
    <PageTitle title="Student Services" />
    <div className="split finder">
      <Field label="Filter student services" value={q} setValue={setQ} placeholder="Filter: library, tuition, clinic, guidance…" />
      <a href="#students" className="text-btn">Student Life &amp; Programs <Icon /></a>
    </div>
    <p className="hint" role="status">{items.length} {items.length === 1 ? 'service' : 'services'} shown</p>
    {!items.length && <button className="text-btn" onClick={() => setQ('')}>Clear Filter</button>}
    <div ref={grid} className="service-cards hub-mosaic">
      {items.map(s => <article className={`service-card hub-card tone-${s.visual.tone}`} key={s.office.title}>
        <div className="hub-card-top">
          <span className="hub-icon" aria-hidden="true"><Icon name={s.visual.icon} size={22} /></span>
          <div className="hub-title-group">
            <span className="hub-tag">{s.tag}</span>
            <h2>{s.office.title}</h2>
          </div>
        </div>
        <div className="hub-card-body">
          <p className="service-summary">{s.summary}</p>
          <dl className="service-meta">
            <div><dt>Location</dt><dd><Icon name="pin" size={16} />{s.office.location}</dd></div>
            <div><dt>Hours</dt><dd>{s.hours}</dd></div>
            <div><dt>Contact</dt><dd><PhoneLinks phone={s.office.phone} iconSize={16} /></dd></div>
          </dl>
        </div>
      </article>)}
    </div>
    <div className="actions">
      <a className="btn btn-solid" href="#students">Students <Icon /></a>
      <a className="btn btn-ghost" href="#directory">Full Office Directory</a>
    </div>
  </section>
}

function EventCard({ event, onOpen, lightboxOpen }) {
  const mode = useMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const total = event.photos.length
  const go = (next) => setIndex((next + total) % total)

  useEffect(() => {
    if (paused || hovered || lightboxOpen || mode === 'still' || total < 2) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 4500)
    return () => clearInterval(timer)
  }, [paused, hovered, lightboxOpen, mode, total])

  return (
    <article
      className="event-card"
      id={event.id}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="event-media">
        <div className="event-viewport">
          <div className="event-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {event.photos.map((ph, idx) => (
              <button
                key={ph.src}
                type="button"
                className="event-slide"
                onClick={() => onOpen(idx)}
                aria-label={`Open ${ph.title} (${idx + 1} of ${total})`}
              >
                <img src={ph.src} alt={ph.alt} loading={idx === 0 ? 'lazy' : 'eager'} decoding="async" />
                <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
              </button>
            ))}
          </div>
          {total > 1 && (
            <>
              <button
                type="button"
                className="event-slide-arrow prev"
                aria-label={`Previous ${event.title} photo`}
                onClick={() => go(index - 1)}
              >
                <Icon name="left" size={20} />
              </button>
              <button
                type="button"
                className="event-slide-arrow next"
                aria-label={`Next ${event.title} photo`}
                onClick={() => go(index + 1)}
              >
                <Icon name="right" size={20} />
              </button>
            </>
          )}
        </div>
        {total > 1 && (
          <>
            <div className="event-progress-rail" aria-hidden="true">
              <i style={{ transform: `scaleX(${(index + 1) / total})` }} />
            </div>
            <div className="event-dots-row">
              <div className="event-dots" role="group" aria-label={`${event.title} slides`}>
                {event.photos.map((ph, idx) => (
                  <button
                    key={ph.src}
                    type="button"
                    className="event-dot"
                    aria-label={`Show photo ${idx + 1} of ${total}`}
                    aria-current={idx === index ? 'true' : undefined}
                    onClick={() => go(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="event-pause"
                aria-pressed={paused}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? 'Auto-Play' : 'Pause'}
              </button>
            </div>
          </>
        )}
      </div>

      <div className="event-copy">
        <span className="event-meta-count">{index + 1} / {total} Photos</span>
        <h3>{event.title}</h3>
        {event.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </article>
  )
}

export function CurrentStudents() {
  const [lightbox, setLightbox] = useState(null)
  return <section className="page inst-page">
    <PageTitle title="Students" />
    <div className="actions" style={{ marginTop: 0, marginBottom: 40 }}>
      <a className="btn btn-solid" href="#services">All Student Services <Icon /></a>
      <button type="button" className="btn btn-ghost" onClick={() => document.getElementById('campus-events')?.scrollIntoView({ behavior: 'smooth' })}>Campus Events</button>
      <a className="btn btn-ghost" href="#events">Academic Calendar</a>
      <a className="btn btn-ghost" href="#tuition">Tuition &amp; Aid</a>
    </div>

    <div className="section-block" id="campus-events">
      <div className="events-heading">
        <h2>UManian’s Life</h2>
        <span className="heading-rule" aria-hidden="true" />
      </div>
      <div className="event-stack">
        {campusEvents.map(ev => (
          <Reveal key={ev.id}>
            <EventCard
              event={ev}
              lightboxOpen={!!lightbox}
              onOpen={(index) => setLightbox({ photos: ev.photos, index })}
            />
          </Reveal>
        ))}
      </div>
    </div>

    <div className="inst-band inst-band-green students-dev-band" style={{ marginTop: 56 }}>
      <div className="about-section-head about-head-light">
        <span className="eyebrow">Holistic Formation</span>
        <h2>Student Development Programs</h2>
      </div>
      <Reveal className="pillar-grid is-dark reveal-stagger">
        {studentPrograms.map((p, i) => <article className="pillar-card is-dark" key={p.title}>
          <span className="pillar-index">0{i + 1}</span>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </article>)}
      </Reveal>
    </div>

    <div className="section-block callout-bar" style={{ marginTop: 48 }}>
      <div>
        <h2>Need Help with Records, Health, or Guidance?</h2>
        <p>Every student service office, floor location, and phone line is listed in full — no digging required.</p>
      </div>
      <div className="actions" style={{ marginTop: 0 }}>
        <a className="btn btn-solid" href="#services">Open Student Services <Icon /></a>
        <a className="btn btn-ghost" href="#directory">Office Directory</a>
      </div>
    </div>

    {lightbox && (
      <Lightbox
        photos={lightbox.photos}
        index={lightbox.index}
        onChange={(index) => setLightbox(prev => prev ? { ...prev, index } : null)}
        onClose={() => setLightbox(null)}
      />
    )}
  </section>
}

const emptyAlumni = { fullName: '', batchYear: '', program: '', email: '', phone: '' }

export function Alumni() {
  const [form, setForm] = useState(emptyAlumni)
  const [registrations, setRegistrations] = useSaved('um-alumni-reg', [])
  const [submitted, setSubmitted] = useState(false)
  const alumniOffice = offices[17]

  const onSubmit = e => {
    e.preventDefault()
    if (!form.fullName.trim() || !form.email.trim() || !form.batchYear.trim()) return
    setRegistrations(prev => [{ ...form, id: Date.now() }, ...prev])
    setSubmitted(true)
    setForm(emptyAlumni)
  }

  return <section className="page inst-page">
    <PageTitle title="Alumni & UMAA">{alumniData.intro}</PageTitle>

    <div className="inst-band inst-band-green alumni-metrics-band">
      <Reveal className="alumni-metrics is-dark reveal-stagger">
        {alumniData.highlights.map(h => <div className="alumni-metric" key={h.label}>
          <span className="eyebrow">{h.label}</span>
          <strong>{h.value}</strong>
          <p>{h.detail}</p>
        </div>)}
      </Reveal>
    </div>

    <div className="details-grid alumni-layout" style={{ marginTop: 48 }}>
      <div>
        <h2>UMAA Objectives</h2>
        <ol className="cp-rule-grid is-single">
          {alumniData.objectives.map((o, i) => <li className="cp-rule-item" key={o}>
            <span className="cp-rule-num">0{i + 1}</span>
            <p>{o}</p>
          </li>)}
        </ol>
        <div className="office office-plaque" style={{ marginTop: 28 }}>
          <h2>Alumni Affairs Office</h2>
          <p>Membership records, alumni activities, and graduate tracer coordination.</p>
          <div><Icon name="pin" size={18} />{alumniOffice.location}</div>
          <PhoneLinks phone={alumniOffice.phone} />
        </div>
      </div>

      <div className="alumni-panel">
        <h2>Alumni Membership Registration</h2>
        <p>Join the University of Manila Alumni Association to stay connected with reunions, university initiatives, and fellow graduates.</p>
        <form className="alumni-form" onSubmit={onSubmit}>
          <label>Full Name<input required value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} placeholder="Juan Dela Cruz" /></label>
          <div className="alumni-row">
            <label>Batch / Year Graduated<input required value={form.batchYear} onChange={e => setForm({ ...form, batchYear: e.target.value })} placeholder="2024" inputMode="numeric" /></label>
            <label>College / Program<input value={form.program} onChange={e => setForm({ ...form, program: e.target.value })} placeholder="BS Computer Science" /></label>
          </div>
          <div className="alumni-row">
            <label>Email Address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" /></label>
            <label>Contact Number<input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+63 9XX XXX XXXX" /></label>
          </div>
          <button type="submit" className="btn btn-solid">Submit Registration <Icon /></button>
        </form>
        {submitted && <p className="celebrate" role="status">Registration saved. Bring a valid ID to the Alumni Affairs Office (Ground floor, Annex Building) to finalize your UMAA membership.</p>}
        {registrations.length > 0 && <p className="hint">{registrations.length} saved {registrations.length === 1 ? 'entry' : 'entries'} on this device.</p>}
      </div>
    </div>
  </section>
}

export function Visit() {
  const url = 'https://www.google.com/maps?q=' + encodeURIComponent(contact.mapQuery)
  const [map, setMap] = useState(false)
  return <section className="page visit">
    <div className="visit-card"><PageTitle title="Visit Campus">{contact.address}</PageTitle>
      <h2>General Office Hours</h2><p>Monday–Saturday, 8:00 AM–7:00 PM<br />Office hours may vary by department.</p>
      <address><a href="tel:+63287355085">(02) 8735-5085</a>
        {contact.mobiles.map(n => <a key={n} href={'tel:' + n.replaceAll(' ', '')}>{n}</a>)}
        <a href={'mailto:' + contact.email}>{contact.email}</a><a href={contact.facebook}>UM on Facebook ↗</a></address>
      <div className="actions"><a className="btn btn-solid" href={url}>Get directions <Icon name="out" /></a>
        <a href="#directory" className="text-btn">Office directory <Icon /></a></div>
    </div>
    <div className="visit-map">{map ? <iframe title="University of Manila location" src={url + '&output=embed'} /> :
      <><img src={import.meta.env.BASE_URL + 'photos/facade.webp'} alt="University of Manila entrance" />
        <button className="btn" onClick={() => setMap(true)}><Icon name="pin" /> Show Google map</button></>}</div>
  </section>
}
