import { useMemo, useState } from 'react'
import { events, eventCategories } from '../data/content.js'
import { useNow, splitDuration } from '../hooks/useCountdown.js'
import { EmptyState, FilterStatus } from './UI.jsx'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const parse = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const sameDay = (a, b) => a.toDateString() === b.toDateString()
const fmt = (d, opts) => d.toLocaleDateString('en-PH', opts)

const withDates = events
  .map((e) => ({ ...e, start: parse(e.date), finish: parse(e.end ?? e.date) }))
  .sort((a, b) => a.start - b.start)

function occursOn(e, day) {
  return day >= e.start && day <= e.finish
}

export default function EventsCalendar() {
  const now = useNow(1000)
  const [cats, setCats] = useState(eventCategories)
  const [cursor, setCursor] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1))
  const [selected, setSelected] = useState(null)

  const visible = useMemo(() => withDates.filter((e) => cats.includes(e.cat)), [cats])
  const next = visible.find((e) => e.start > now)
  const left = next ? splitDuration(next.start - now) : null

  const toggleCat = (c) =>
    setCats((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]))

  const days = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
    const start = new Date(first)
    start.setDate(1 - first.getDay())
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return d
    })
  }, [cursor])

  const shiftMonth = (n) => {
    setSelected(null)
    setCursor((c) => new Date(c.getFullYear(), c.getMonth() + n, 1))
  }

  const monthEvents = visible.filter(
    (e) => e.finish >= days[0] && e.start <= days[41],
  )
  const listed = selected ? visible.filter((e) => occursOn(e, selected)) : monthEvents.filter(
    (e) => e.start.getMonth() === cursor.getMonth() || e.finish.getMonth() === cursor.getMonth(),
  )

  return (
    <section id="events" className="events" aria-labelledby="events-title">
      <div className="section-head row">
        <div>
          <h1 id="events-title" className="display">Events</h1>
        </div>
        <div className="chips" role="group" aria-label="Filter categories">
          {eventCategories.map((c) => (
            <button
              key={c}
              aria-pressed={cats.includes(c)}
              className={`chip chip-${c.toLowerCase()}${cats.includes(c) ? ' is-on' : ''}`}
              onClick={() => toggleCat(c)}
            >
              <i className={`cat-shape shape-${c.toLowerCase()}`} aria-hidden="true" />{c}
            </button>
          ))}
        </div>
      </div>
      <FilterStatus className="on-dark" shown={visible.length} total={withDates.length} noun="events on the calendar" />

      {next ? (
        <div className="countdown" aria-label={`Next: ${next.title} in ${left.days} days`}>
          <div className="countdown-what">
            <span className="small">Up next: {fmt(next.start, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <strong>{next.title}</strong>
          </div>
          <div className="countdown-clock" aria-hidden="true">
            {Object.entries(left).map(([unit, v]) => (
              <div key={unit} className="cd-cell">
                <span className="cd-num">{String(v).padStart(2, '0')}</span>
                <span className="cd-unit">{unit}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <EmptyState
          message={cats.length ? 'No upcoming events in the selected categories.' : 'No category is selected, so no events are shown.'}
          onClear={() => setCats(eventCategories)}
          clearLabel="Show all categories"
        />
      )}

      <div className="cal-wrap">
        <div className="calendar">
          <div className="cal-head">
            <button className="icon-btn" onClick={() => shiftMonth(-1)} aria-label="Previous month">←</button>
            <h3>{fmt(cursor, { month: 'long', year: 'numeric' })}</h3>
            <button className="icon-btn" onClick={() => shiftMonth(1)} aria-label="Next month">→</button>
          </div>
          <button className="text-btn today" onClick={()=>{setSelected(null);setCursor(new Date(now.getFullYear(),now.getMonth(),1))}}>This Month</button>
          <div className="cal-grid" role="group" aria-label="Calendar dates">
            {WEEKDAYS.map((w) => <span key={w} className="cal-wd" aria-hidden="true">{w}</span>)}
            {days.map((d) => {
              const dayEvents = monthEvents.filter((e) => occursOn(e, d))
              const outside = d.getMonth() !== cursor.getMonth()
              const isSel = selected && sameDay(selected, d)
              return (
                <button
                  key={d.toISOString()}
                  aria-pressed={!!isSel}
                  className={`cal-day${outside ? ' is-outside' : ''}${sameDay(d, now) ? ' is-today' : ''}${isSel ? ' is-selected' : ''}`}
                  aria-current={sameDay(d, now)?'date':undefined}
                  onClick={() => {
                    if (outside) setCursor(new Date(d.getFullYear(), d.getMonth(), 1))
                    setSelected(isSel ? null : d)
                  }}
                  aria-label={`${fmt(d, { weekday:'long', month:'long', day:'numeric', year:'numeric' })}${dayEvents.length ? `, ${dayEvents.length} event` : ''}`}
                >
                  <span>{d.getDate()}</span>
                  <span className="cal-marks" aria-hidden="true">
                    {dayEvents.map((e) => <i key={e.title} className={`cal-mark mark-${e.cat.toLowerCase()}`} />)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="agenda" aria-live="polite">
          <h3>{selected ? fmt(selected, { weekday: 'long', month: 'long', day: 'numeric' }) : 'This Month'}</h3>
          {listed.length === 0 && <p className="small">Nothing scheduled. Try the arrows to browse other months.</p>}
          <ul>
            {listed.map((e) => (
              <li key={e.title} className={`agenda-item cat-${e.cat.toLowerCase()}`}>
                <span className="agenda-date">
                  {fmt(e.start, { month: 'short', day: 'numeric' })}
                  {e.end && ` – ${fmt(e.finish, { month: 'short', day: 'numeric' })}`}
                </span>
                <strong>{e.title}</strong>
                <span className="agenda-cat"><i className={`cat-shape shape-${e.cat.toLowerCase()}`} aria-hidden="true" />{e.cat}</span>
              </li>
            ))}
          </ul>
          <p className="fineprint">Schedule is subject to change. Contact the Registrar’s Office for updates.</p>
        </div>
      </div>
    </section>
  )
}
