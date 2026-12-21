import { useEffect, useRef, useState } from 'react'
import { useIndicator, useMotion } from '../hooks/useMotion.js'
import { useSaved } from '../hooks/useSaved.js'
import {
  offices, matches, studentServices, studentPrograms, campusEvents, alumniData,
} from '../data/explore.js'
import { contact } from '../data/content.js'
import { EmptyState, Field, FilterStatus, Icon, Lightbox, PageBanner, PageTitle } from './UI.jsx'

function PhoneLinks({ phone, iconSize = 18 }) {
  return <div className="numbers"><Icon name="phone" size={iconSize} /><div className="number-list">{phone.split(' / ').map(n => n.length === 9
    ? <a key={n} href={'tel:+632' + n.replaceAll('-', '')}>(02) {n}</a>
    : <span key={n}>{n}</span>)}</div></div>
}

const BUILDING_FILTERS = ['All Buildings', 'Annex Building', 'Noli-Fili Building', 'ABE Building', 'Other Buildings']

function officeBuilding(loc) {
  if (/Annex Building/i.test(loc)) return 'Annex Building'
  if (/Noli-Fili Building/i.test(loc)) return 'Noli-Fili Building'
  if (/ABE Building/i.test(loc)) return 'ABE Building'
  return 'Other Buildings'
}

function floorRank(loc) {
  if (/ground floor/i.test(loc)) return 0
  if (/1st floor/i.test(loc)) return 1
  if (/2nd floor/i.test(loc)) return 2
  if (/3rd floor/i.test(loc)) return 3
  if (/4th floor/i.test(loc)) return 4
  return 5
}

function floorBadge(loc, bldgGroup) {
  const m = loc.match(/^(Ground floor|1st floor|2nd floor|3rd floor|4th floor)/i)
  if (bldgGroup !== 'Other Buildings') {
    if (!m) return loc
    return m[1].replace(/floor/i, 'Floor')
  }
  if (/Acatour/i.test(loc)) return 'Acatour Cafe'
  if (/Main Building/i.test(loc)) return 'Main Bldg, 1st Fl.'
  if (/Physical Education/i.test(loc)) return 'New PE Bldg, Ground'
  if (/High School/i.test(loc)) return 'HS & Elem, Ground'
  return loc
}

function CopyNumber({ text }) {
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy') } catch {}
      ta.remove()
    }
    setDone(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 2000)
  }
  return <span className="copy-wrap">
    <button
      type="button"
      className={`dir-copy-btn${done ? ' is-done' : ''}`}
      onClick={copy}
      aria-label={`Copy number ${text}`}
      title={done ? 'Copied' : `Copy ${text}`}
    >
      <Icon name={done ? 'check' : 'copy'} size={14} />
      <span className="dir-copy-label">{done ? 'Copied' : 'Copy'}</span>
    </button>
    <span className="sr-only" role="status" aria-live="polite">{done ? `Copied ${text}` : ''}</span>
  </span>
}

function OfficeRow({ o, bldgGroup }) {
  const numbers = o.phone.split(' / ')
  const showTopic = o.topic && o.topic.trim().toLowerCase() !== o.title.trim().toLowerCase()
  const floorText = floorBadge(o.location, bldgGroup)
  const showSubLoc = bldgGroup === 'Other Buildings'
  return (
    <li className="dir-ledger-row">
      <div className="dir-ledger-floor">
        <span>{floorText}</span>
      </div>
      <div className="dir-ledger-office">
        <strong>{o.title}</strong>
        {showTopic && <span className="dir-ledger-topic">{o.topic}</span>}
        {showSubLoc && <span className="dir-ledger-subloc">{o.location}</span>}
      </div>
      <ul className="dir-ledger-phones">
        {numbers.map(n => (
          <li key={n}>
            {n.length === 9 ? <a href={'tel:+632' + n.replaceAll('-', '')}>(02) {n}</a> : <span>{n}</span>}
            <CopyNumber text={n.length === 9 ? '(02) ' + n : n} />
          </li>
        ))}
      </ul>
    </li>
  )
}

const OFFICE_SUGGESTIONS = ['Registrar', 'Clinic', 'Library']

const BUILDING_META = [
  { name: 'All Buildings', floors: 'Full campus directory' },
  { name: 'Annex Building', floors: 'Ground to 3rd Floor' },
  { name: 'Noli-Fili Building', floors: 'Ground to 4th Floor' },
  { name: 'ABE Building', floors: '2nd & 3rd Floor' },
  { name: 'Other Buildings', floors: 'Main, New PE, HS & Acatour' },
]

export function Directory({ detail }) {
  const [q, setQ] = useState('')
  const [bldg, setBldg] = useState('All Buildings')
  const [mapOpen, setMapOpen] = useState(false)
  const office = /^\d+$/.test(detail) ? offices[detail] : undefined
  const baseRows = office
    ? [office]
    : offices.filter(o => matches(q, o.title, o.location, o.topic))
  const rows = office || bldg === 'All Buildings'
    ? baseRows
    : baseRows.filter(o => officeBuilding(o.location) === bldg)
  const reset = () => { setQ(''); setBldg('All Buildings') }
  const countIn = (name) => name === 'All Buildings'
    ? baseRows.length
    : baseRows.filter(o => officeBuilding(o.location) === name).length

  const mapPhoto = [{
    src: `${import.meta.env.BASE_URL}photos/about/campus-map.jpg`,
    title: 'University of Manila: Official Campus Map. Click to zoom.',
    alt: 'University of Manila Campus Map showing building locations',
  }]

  return <section className="page inst-has-hero">
    <PageBanner title="Office Directory" eyebrow="Campus Wayfinder" image="photos/c-main.webp" compact />
    {office ? (
      <div className="dir-single-wrap">
        <a className="text-btn" href="#directory" onClick={reset}><Icon name="left" /> All Offices</a>
        <div className="dir-single-plaque">
          <span className="dir-single-wing">{officeBuilding(office.location)}</span>
          <h2>{office.title}</h2>
          {office.topic && office.topic.toLowerCase() !== office.title.toLowerCase() && <p className="dir-single-topic">{office.topic}</p>}
          <dl className="dir-single-specs">
            <div>
              <dt>Location</dt>
              <dd>{office.location}</dd>
            </div>
            <div>
              <dt>Direct Line</dt>
              <dd>
                <ul className="dir-ledger-phones is-inline">
                  {office.phone.split(' / ').map(n => (
                    <li key={n}>
                      {n.length === 9 ? <a href={'tel:+632' + n.replaceAll('-', '')}>(02) {n}</a> : <span>{n}</span>}
                      <CopyNumber text={n.length === 9 ? '(02) ' + n : n} />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    ) : (
      <div className="dir-lobby">
        <aside className="dir-rail" aria-label="Campus map and building filter">
          <button
            type="button"
            className="dir-rail-map"
            onClick={() => setMapOpen(true)}
            aria-label="Open Official Campus Map"
          >
            <img src={`${import.meta.env.BASE_URL}photos/about/campus-map.jpg`} alt="Sampaloc campus building layout" loading="lazy" />
            <span className="dir-rail-map-scrim" aria-hidden="true" />
            <span className="dir-rail-map-cap">
              <strong>Official Campus Map</strong>
              <span>Expand map</span>
            </span>
          </button>

          <div className="dir-rail-wings">
            <span className="dir-rail-label" id="dir-wing-heading">Campus Buildings</span>
            <div className="dir-wing-list" role="group" aria-labelledby="dir-wing-heading">
              {BUILDING_META.map((b) => {
                const n = countIn(b.name)
                const active = bldg === b.name
                return (
                  <button
                    key={b.name}
                    type="button"
                    className={`dir-wing-btn${active ? ' is-on' : ''}`}
                    aria-pressed={active}
                    onClick={() => setBldg(b.name)}
                  >
                    <span className="dir-wing-copy">
                      <strong>{b.name}</strong>
                      <small>{b.floors}</small>
                    </span>
                    <span className="dir-wing-count">{n}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="dir-rail-switchboard">
            <span className="dir-rail-label">Main Trunkline</span>
            <a className="dir-rail-trunk" href="tel:+63287355085">(02) 8735-5085</a>
            <p>For seven-digit local numbers, call the trunkline and ask to be connected to the office.</p>
            <a href="#contact" className="dir-rail-directions">Campus Directions <Icon size={15} /></a>
          </div>
        </aside>

        <div className="dir-board">
          <div className="dir-board-toolbar">
            <Field label="Search offices" value={q} setValue={setQ} placeholder="Search office, floor, building, or service…" />
            <FilterStatus shown={rows.length} total={offices.length} noun="offices" />
          </div>

          {!rows.length
            ? <EmptyState
                message={q ? `No office matches “${q}”${bldg !== 'All Buildings' ? ' in ' + bldg : ''}.` : `No offices are listed in ${bldg}.`}
                suggestions={OFFICE_SUGGESTIONS}
                onPick={(t) => { setQ(t); setBldg('All Buildings') }}
                onClear={reset}
                clearLabel="Clear search and filters"
              />
            : <div className="dir-ledger-groups" aria-label="Offices">
                {BUILDING_FILTERS.slice(1).map((groupName) => {
                  const groupRows = rows
                    .filter(o => officeBuilding(o.location) === groupName)
                    .sort((a, b) => floorRank(a.location) - floorRank(b.location))
                  if (!groupRows.length) return null
                  const meta = BUILDING_META.find(m => m.name === groupName)
                  return (
                    <section className="dir-ledger-section" key={groupName} aria-label={groupName}>
                      <header className="dir-ledger-head">
                        <div>
                          <h2>{groupName}</h2>
                          {meta && <small>{meta.floors}</small>}
                        </div>
                        <span className="dir-ledger-total">{groupRows.length} {groupRows.length === 1 ? 'office' : 'offices'}</span>
                      </header>
                      <ul className="dir-ledger-list">
                        {groupRows.map(o => <OfficeRow key={o.title} o={o} bldgGroup={groupName} />)}
                      </ul>
                    </section>
                  )
                })}
              </div>}

          <div className="dir-mobile-switchboard">
            <p>For seven-digit local numbers, call <a href="tel:+63287355085">(02) 8735-5085</a> and ask to be connected to the office.</p>
            <a href="#contact" className="btn btn-solid">Campus Directions <Icon /></a>
          </div>
        </div>
      </div>
    )}
    {office && (
      <>
        <p className="hint">For seven-digit local numbers, call <a href="tel:+63287355085">(02) 8735-5085</a> and ask to be connected to the office.</p>
        <a href="#contact" className="btn btn-solid">Campus Directions <Icon /></a>
      </>
    )}
    {mapOpen && <Lightbox photos={mapPhoto} index={0} onChange={() => {}} onClose={() => setMapOpen(false)} />}
  </section>
}

const SERVICE_CHAPTERS = [
  {
    id: 'academics',
    title: 'Enrollment & Academics',
    note: 'Transcripts, scholarships, tuition assessments, clearances, and library access in the Annex Building.',
    officeIndices: [0, 1, 13],
    tone: 'paper',
  },
  {
    id: 'wellbeing',
    title: 'Well-being & Guidance',
    note: 'Counseling, psychological testing, career placement, and on-campus medical and dental care.',
    officeIndices: [14, 15],
    tone: 'parchment',
  },
  {
    id: 'campus-life',
    title: 'Student Life, Sports & Alumni',
    note: 'Recognized student organizations, physical education, varsity athletics, and the UM Alumni Association.',
    officeIndices: [2, 16, 17],
    tone: 'paper',
  },
]

export function Services() {
  const [q, setQ] = useState('')
  const [chapter, setChapter] = useState('all')
  const enriched = studentServices.map((s) => ({
    ...s,
    office: offices[s.officeIndex],
    chapterId: SERVICE_CHAPTERS.find(c => c.officeIndices.includes(s.officeIndex))?.id || 'campus-life',
  }))
  const matchedByQuery = enriched.filter(s => matches(q, s.office.title, s.tag, s.summary, s.office.location, s.office.topic))
  const items = chapter === 'all' ? matchedByQuery : matchedByQuery.filter(s => s.chapterId === chapter)

  const visibleChapters = SERVICE_CHAPTERS
    .filter(c => chapter === 'all' || c.id === chapter)
    .map(c => ({
      ...c,
      entries: items.filter(s => s.chapterId === c.id),
    }))
    .filter(c => c.entries.length > 0)

  const reset = () => { setQ(''); setChapter('all') }

  return <section className="page inst-page inst-has-hero svc-handbook-page">
    <PageBanner title="Student Services" eyebrow="Campus Support & Offices" image="photos/c-library.webp" compact>
      <p className="tab-hero-lede">Records, health, library, guidance, and student life support across campus.</p>
    </PageBanner>

    <div className="svc-controls">
      <div className="svc-controls-top">
        <Field label="Filter student services" value={q} setValue={setQ} placeholder="Filter: library, tuition, clinic, guidance…" />
        <a href="#students" className="text-btn">Student Life &amp; Programs <Icon /></a>
      </div>
      <div className="svc-chapter-bar">
        <div className="svc-chapter-tabs h-scroll-lock" role="group" aria-label="Filter services by category">
          <button
            type="button"
            className={`svc-chapter-tab${chapter === 'all' ? ' is-on' : ''}`}
            aria-pressed={chapter === 'all'}
            onClick={() => setChapter('all')}
          >
            All Services <span>{matchedByQuery.length}</span>
          </button>
          {SERVICE_CHAPTERS.map(c => {
            const count = matchedByQuery.filter(s => s.chapterId === c.id).length
            const active = chapter === c.id
            return (
              <button
                key={c.id}
                type="button"
                className={`svc-chapter-tab${active ? ' is-on' : ''}`}
                aria-pressed={active}
                onClick={() => setChapter(c.id)}
              >
                {c.title} <span>{count}</span>
              </button>
            )
          })}
        </div>
        <FilterStatus shown={items.length} total={studentServices.length} noun="services" />
      </div>
    </div>

    {!items.length && <EmptyState
      message={`No student service matches “${q}”.`}
      suggestions={['Library', 'Clinic', 'Guidance']}
      onPick={(term) => { setQ(term); setChapter('all') }}
      onClear={reset}
      clearLabel="Clear filter"
    />}

    {visibleChapters.map((ch) => (
      <div
        key={ch.id}
        className={`svc-chapter${ch.tone === 'parchment' ? ' is-parchment' : ''}`}
        aria-label={ch.title}
      >
        <div className="svc-chapter-grid">
          <header className="svc-chapter-lead">
            <h2>{ch.title}</h2>
            <span className="svc-chapter-rule" aria-hidden="true" />
            <p>{ch.note}</p>
          </header>

          <ul className="svc-ledger" aria-label={`${ch.title} offices`}>
            {ch.entries.map((s) => (
              <li className="svc-entry" key={s.office.title}>
                <div className="svc-entry-head">
                  <div className="svc-entry-title">
                    <h3>{s.office.title}</h3>
                    <span className="svc-entry-rubric">{s.tag}</span>
                  </div>
                  <a
                    className="svc-entry-dir"
                    href={`#directory/${s.officeIndex}`}
                    aria-label={`View ${s.office.title} in Office Directory`}
                  >
                    Directory record
                  </a>
                </div>

                <p className="svc-entry-desc">{s.summary}</p>

                <dl className="svc-entry-specs">
                  <div>
                    <dt>Location</dt>
                    <dd>{s.office.location}</dd>
                  </div>
                  <div>
                    <dt>Hours</dt>
                    <dd>{s.hours}</dd>
                  </div>
                  <div>
                    <dt>Direct Line</dt>
                    <dd className="svc-entry-phone">
                      {s.office.phone.split(' / ').map((n, idx, arr) => (
                        <span key={n}>
                          {n.length === 9
                            ? <a href={'tel:+632' + n.replaceAll('-', '')}>(02) {n}</a>
                            : n}
                          {idx < arr.length - 1 ? ' / ' : ''}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ))}
  </section>
}

function EventCard({ event, onOpen }) {
  const mode = useMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [dipping, setDipping] = useState(false)
  const thumbRefs = useRef([])
  const dipTimer = useRef(0)
  const total = event.photos.length

  const transitionTo = (nextIdx) => {
    const target = (nextIdx + total) % total
    if (target === index) return
    if (mode === 'still') {
      setIndex(target)
      return
    }
    clearTimeout(dipTimer.current)
    setDipping(true)
    dipTimer.current = setTimeout(() => {
      setIndex(target)
      setDipping(false)
    }, 240)
  }

  useEffect(() => {
    clearTimeout(dipTimer.current)
    setDipping(false)
    setIndex(0)
    setPaused(false)
    return () => clearTimeout(dipTimer.current)
  }, [event.id])

  useEffect(() => {
    if (total < 2 || paused || hovered || mode === 'still') return
    const timer = setInterval(() => {
      clearTimeout(dipTimer.current)
      setDipping(true)
      dipTimer.current = setTimeout(() => {
        setIndex((i) => (i + 1) % total)
        setDipping(false)
      }, 240)
    }, 3000)
    return () => {
      clearInterval(timer)
      clearTimeout(dipTimer.current)
    }
  }, [total, paused, hovered, mode, event.id])

  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d || total < 2) return
    e.preventDefault()
    const n = (index + d + total) % total
    transitionTo(n)
    thumbRefs.current[n]?.focus()
  }

  const activePhoto = event.photos[index] || event.photos[0]
  const isPlaying = total > 1 && !paused && !hovered && mode !== 'still'

  return (
    <article
      className="slife-feature-card"
      id={event.id}
      onKeyDown={onKey}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="slife-cinema-stage">
        <button
          type="button"
          className="slife-cinema-frame"
          onClick={() => onOpen(index)}
          aria-label={`Open ${activePhoto.title} (${index + 1} of ${total})`}
        >
          <img
            key={`${event.id}-${index}`}
            src={activePhoto.src}
            alt={activePhoto.alt}
            className={`slife-cinema-img${mode !== 'still' ? ' is-kenburns' : ''}`}
            decoding="async"
          />
          <span className={`slife-cinema-curtain${dipping ? ' is-dip' : ''}`} aria-hidden="true" />
          <span className="slife-cinema-vignette" aria-hidden="true" />
          <span className="slife-cinema-counter" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16} /></span>
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              className="event-slide-arrow prev"
              aria-label={`Previous ${event.title} photo`}
              onClick={() => transitionTo(index - 1)}
            >
              <Icon name="left" size={20} />
            </button>
            <button
              type="button"
              className="event-slide-arrow next"
              aria-label={`Next ${event.title} photo`}
              onClick={() => transitionTo(index + 1)}
            >
              <Icon name="right" size={20} />
            </button>
            <div className="slife-cinema-progress" aria-hidden="true">
              <span
                key={`${event.id}-${index}-${isPlaying ? 'play' : 'hold'}`}
                className={isPlaying ? 'is-running' : ''}
              />
            </div>
          </>
        )}
      </div>

      <div className="slife-feature-body">
        <span className="slife-feature-cat">{LIFE_GROUPS[event.id] || 'Campus Life'}</span>
        <h3>{event.title}</h3>
        <div className="slife-feature-copy">
          {event.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {total > 1 && (
          <div className="slife-feature-controls">
            <div className="event-thumbs" role="group" aria-label={`${event.title}: choose a photo`}>
              {event.photos.map((ph, idx) => (
                <button
                  key={ph.src}
                  type="button"
                  className="event-thumb"
                  ref={(el) => { thumbRefs.current[idx] = el }}
                  aria-label={`Show photo ${idx + 1} of ${total}`}
                  aria-current={idx === index ? 'true' : undefined}
                  onClick={() => transitionTo(idx)}
                >
                  <img src={ph.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="event-pause"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

const LIFE_GROUPS = {
  'orientation': 'Start of year', 'blood-donation': 'Service', 'educ-day': 'Celebrations', 'foundation-day': 'Celebrations',
  'year-end-party': 'Celebrations', 'intramurals': 'Celebrations', 'research-seminar': 'Academics',
  'graduation-mass': 'Graduation', 'baccalaureate-mass': 'Graduation', 'commencement-exercises': 'Graduation',
}

function StudentLifeShowcase({ onOpen }) {
  const [sel, setSel] = useState(campusEvents[0].id)
  const [group, setGroup] = useState('All')
  const groups = ['All', ...new Set(campusEvents.map((e) => LIFE_GROUPS[e.id]))]
  const shown = campusEvents.filter((e) => group === 'All' || LIFE_GROUPS[e.id] === group)
  const event = shown.find((e) => e.id === sel) || shown[0] || campusEvents[0]
  return (
    <div className="slife">
      <div className="slife-bar">
        <div className="slife-filters" role="group" aria-label="Filter moments">
          {groups.map((g) => (
            <button
              type="button"
              key={g}
              className={`chip${group === g ? ' is-on' : ''}`}
              aria-pressed={group === g}
              onClick={() => {
                setGroup(g)
                const nextList = campusEvents.filter((e) => g === 'All' || LIFE_GROUPS[e.id] === g)
                if (nextList.length && !nextList.some((e) => e.id === sel)) setSel(nextList[0].id)
              }}
            >{g}</button>
          ))}
        </div>
        <FilterStatus shown={shown.length} total={campusEvents.length} noun="moments" />
      </div>

      <div className="slife-theater">
        <div className="slife-stage">
          <EventCard key={event.id} event={event} onOpen={(i) => onOpen(event.photos, i)} />
        </div>

        <aside className="slife-vreel-wrap" aria-label="Browse campus moments">
          <div className="slife-vreel-head">
            <span>All Moments</span>
            <strong>{shown.length} {shown.length === 1 ? 'Event' : 'Events'}</strong>
          </div>
          <ul className="slife-vreel">
            {shown.map((e) => {
              const active = e.id === event.id
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    className={`slife-vreel-card${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setSel(e.id)}
                  >
                    <img src={e.photos[0].src} alt="" loading="lazy" width="320" height="200" />
                    <span className="slife-vreel-scrim" aria-hidden="true" />
                    {active && <span className="slife-vreel-now" aria-hidden="true">Viewing</span>}
                    <span className="slife-vreel-meta">
                      <small>{e.photos.length} photos</small>
                      <strong>{e.title}</strong>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>
    </div>
  )
}

export function CurrentStudents() {
  const [lightbox, setLightbox] = useState(null)
  return <section className="page inst-page students-page inst-has-hero">
    <PageBanner title="Students" eyebrow="Student Experience" image="photos/c-festival.webp" compact>
      <p className="tab-hero-lede">
        The University of Manila aims to provide total development of all the students by recognizing the full potential of the individuals through various student development programs and services, supervised by the Office of the Student Affairs.
      </p>
    </PageBanner>

    <div className="section-block students-life-section" id="campus-events">
      <div className="events-heading is-centered">
        <h2>UManian’s Life</h2>
        <span className="heading-rule" aria-hidden="true" />
      </div>
      <StudentLifeShowcase onOpen={(photos, index) => setLightbox({ photos, index })} />
    </div>

    <div className="inst-band inst-band-green students-dev-band" style={{ marginTop: 48 }}>
      <div className="about-section-head about-head-light">
        <h2>Student Development Programs</h2>
      </div>
      <div className="direct-grid is-dark cols-2" aria-label="Student development programs">
        {studentPrograms.map((p, i) => (
          <article className="direct-card" key={p.title}>
            <span className="direct-card-meta">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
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

function validateAlumni(f) {
  const e = {}
  if (!f.fullName.trim()) e.fullName = 'Enter your full name.'
  if (!f.batchYear.trim()) e.batchYear = 'Enter the year you graduated, for example 2024.'
  else if (!/^\d{4}$/.test(f.batchYear.trim())) e.batchYear = 'Use a four-digit year, for example 2024.'
  if (!f.email.trim()) e.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Use an email like name@example.com.'
  return e
}

function AlumniField({ id, label, error, children }) {
  return <label htmlFor={id}>{label}
    {children}
    <span id={id + '-err'} className={`field-error${error ? ' is-shown' : ''}`} role={error ? 'alert' : undefined}>{error || ''}</span>
  </label>
}

export function Alumni() {
  const [form, setForm] = useState(emptyAlumni)
  const [touched, setTouched] = useState({})
  const [registrations, setRegistrations] = useSaved('um-alumni-reg', [])
  const [done, setDone] = useState(null)
  const alumniOffice = offices[17]
  const errors = validateAlumni(form)
  const shown = (k) => (touched[k] ? errors[k] : undefined)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const bind = (k) => ({
    id: 'al-' + k, value: form[k], onChange: set(k), onBlur: () => setTouched(t => ({ ...t, [k]: true })),
    'aria-invalid': shown(k) ? 'true' : undefined, 'aria-describedby': 'al-' + k + '-err',
  })

  const onSubmit = e => {
    e.preventDefault()
    const errs = validateAlumni(form)
    if (Object.keys(errs).length) {
      setTouched({ fullName: true, batchYear: true, email: true })
      document.getElementById('al-' + Object.keys(errs)[0])?.focus()
      return
    }
    const entry = { ...form, id: Date.now() }
    setRegistrations(prev => [entry, ...prev])
    setDone(entry)
    setForm(emptyAlumni)
    setTouched({})
  }
  const edit = () => {
    setRegistrations(prev => prev.filter(r => r.id !== done.id))
    const { id, ...fields } = done
    setForm(fields)
    setDone(null)
  }

  return <section className="page inst-page inst-has-hero">
    <PageBanner title="Alumni & UMAA" eyebrow="Once a UManian, Always a UManian" image="photos/c-commencement.webp" compact>
      <p className="tab-hero-lede">{alumniData.intro}</p>
    </PageBanner>

    <div className="alumni-photo-strip" aria-label="UM graduates and milestones">
      <figure className="svc-visual-tile">
        <img src={`${import.meta.env.BASE_URL}photos/c-commencement.webp`} alt="University of Manila Commencement Exercises" loading="lazy" />
        <figcaption>Commencement Exercises</figcaption>
      </figure>
      <figure className="svc-visual-tile">
        <img src={`${import.meta.env.BASE_URL}photos/c-award.webp`} alt="Graduate receiving leadership medal on stage" loading="lazy" />
        <figcaption>Leadership &amp; Distinction</figcaption>
      </figure>
    </div>

    <div className="inst-band inst-band-green umaa-objectives-band">
      <div className="umaa-band-grid">
        <div className="umaa-crest-box" aria-label="The University of Manila Alumni Association">
          <span className="umaa-crest-top">The University of Manila</span>
          <strong className="umaa-crest-word">ALUMNI</strong>
          <span className="umaa-crest-sub">ASSOCIATION</span>
          <span className="umaa-crest-motto">Once a UManian, Always a UManian</span>
        </div>
        <div className="umaa-band-copy">
          <p className="umaa-band-intro">
            The University of Manila Alumni Association (UMAA) is the primary organization of graduates and former students of the University. It commits itself in the realization of the following objectives:
          </p>
          <ol className="umaa-band-list">
            {alumniData.objectives.map((o, i) => (
              <li key={o}>
                <span className="umaa-band-num" aria-hidden="true">0{i + 1}</span>
                <p>{o}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>

    <div className="details-grid alumni-layout">
      <div className="alumni-left-col">
        <aside className="alumni-office-card" aria-label="Alumni Affairs Office">
          <span className="alumni-office-kicker">Campus Office</span>
          <h3>Alumni Affairs Office</h3>
          <p>Membership records, alumni activities, and graduate tracer coordination.</p>
          <div className="alumni-office-meta">
            <div><Icon name="pin" size={16} /><span>{alumniOffice.location}</span></div>
            <PhoneLinks phone={alumniOffice.phone} iconSize={16} />
          </div>
        </aside>
      </div>

      <div className="alumni-panel">
        <h2>Alumni Membership Registration</h2>
        <p>Join the University of Manila Alumni Association to stay connected with reunions, university initiatives, and fellow graduates.</p>
        <div className="swap-stack">
          <div className={`swap-pane${done ? '' : ' is-on'}`} inert={!!done}>
            <form className="alumni-form" onSubmit={onSubmit} noValidate>
              <AlumniField id="al-fullName" label="Full Name" error={shown('fullName')}>
                <input {...bind('fullName')} autoComplete="name" placeholder="Juan Dela Cruz" />
              </AlumniField>
              <div className="alumni-row">
                <AlumniField id="al-batchYear" label="Batch / Year Graduated" error={shown('batchYear')}>
                  <input {...bind('batchYear')} placeholder="2024" inputMode="numeric" />
                </AlumniField>
                <label htmlFor="al-program">College / Program<input id="al-program" value={form.program} onChange={set('program')} placeholder="BS Computer Science" /></label>
              </div>
              <div className="alumni-row">
                <AlumniField id="al-email" label="Email Address" error={shown('email')}>
                  <input {...bind('email')} type="email" autoComplete="email" placeholder="name@example.com" />
                </AlumniField>
                <label htmlFor="al-phone">Contact Number<input id="al-phone" value={form.phone} onChange={set('phone')} placeholder="+63 9XX XXX XXXX" /></label>
              </div>
              <button type="submit" className="btn btn-solid">Submit Registration <Icon /></button>
            </form>
          </div>
          <div className={`swap-pane${done ? ' is-on' : ''}`} inert={!done}>
            {done && <div className="celebrate form-done" role="status">
              <strong><Icon name="check" size={18} /> Registered: {done.fullName}, Batch {done.batchYear}</strong>
              <p>Registration saved. Bring a valid ID to the Alumni Affairs Office (Ground floor, Annex Building) to finalize your UMAA membership.</p>
              <button type="button" className="btn btn-ghost" onClick={edit}>Edit my details</button>
            </div>}
          </div>
        </div>
        {registrations.length > 0 && <p className="hint">{registrations.length} saved {registrations.length === 1 ? 'entry' : 'entries'} on this device.</p>}
      </div>
    </div>
  </section>
}

export function Visit() {
  const url = 'https://www.google.com/maps?q=' + encodeURIComponent(contact.mapQuery)
  const [map, setMap] = useState(false)
  return <section className="page">
    <PageTitle title="Visit Campus">{contact.address}</PageTitle>
    <div className="visit">
    <div className="visit-card">
      <h2>General Office Hours</h2><p>Monday–Saturday, 8:00 AM–7:00 PM<br />Office hours may vary by department.</p>
      <address><a href="tel:+63287355085">(02) 8735-5085</a>
        {contact.mobiles.map(n => <a key={n} href={'tel:' + n.replaceAll(' ', '')}>{n}</a>)}
        <a href={'mailto:' + contact.email}>{contact.email}</a><a href={contact.facebook}>UM on Facebook ↗</a></address>
      <div className="actions"><a className="btn btn-solid" href={url}>Get Directions <Icon name="out" /></a>
        <a href="#directory" className="text-btn">Office Directory <Icon /></a></div>
    </div>
    <div className="visit-map">{map ? <iframe title="University of Manila location" src={url + '&output=embed'} /> :
      <><img src={import.meta.env.BASE_URL + 'photos/facade.webp'} alt="University of Manila entrance" />
        <button className="btn" onClick={() => setMap(true)}><Icon name="pin" /> Show Google Map</button></>}</div>
    </div>
  </section>
}
