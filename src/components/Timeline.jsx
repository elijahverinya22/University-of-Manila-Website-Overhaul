import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { timeline } from '../data/content.js'
import PhotoLens from './PhotoLens.jsx'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'

// A milestone's paragraph; `marks` (from the data's `mark` field) get the highlighter.
function MilestoneText({ text, marks }) {
  const ref = useScrollHighlight()
  return <p ref={ref}>{highlighted(text, marks)}</p>
}

const TAGS = ['All', 'Academics', 'Leadership', 'Campus']
const FIRST = timeline[0].year
const LAST = timeline[timeline.length - 1].year

export default function Timeline() {
  const [magnify,setMagnify] = useState(false)
  const [tag, setTag] = useState('All')
  const [activeIdx, setActiveIdx] = useState(0)
  const itemRefs = useRef([])

  const items = useMemo(
    () => (tag === 'All' ? timeline : timeline.filter((m) => m.tag === tag)),
    [tag],
  )

  // The milestone crossing the middle of the viewport becomes "active".
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveIdx(Number(e.target.dataset.idx))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    itemRefs.current.slice(0, items.length).forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [items])

  // Reset only when the filter changes, not on every render.
  useEffect(() => setActiveIdx(0), [tag])

  const active = items[Math.min(activeIdx, items.length - 1)]
  const nowYear = new Date().getFullYear()
  const pct = LAST === FIRST ? 0 : ((active.year - FIRST) / (LAST - FIRST)) * 100

  const jumpToYear = (year) => {
    let best = 0
    items.forEach((m, i) => {
      if (Math.abs(m.year - year) < Math.abs(items[best].year - year)) best = i
    })
    itemRefs.current[best]?.scrollIntoView({ behavior: 'auto', block: 'center' })
  }

  return (
    <section id="story" className="timeline-section" aria-labelledby="story-title">
      <div className="section-head">
        <h1 id="story-title" className="display">{nowYear - FIRST} years,<br />one story.</h1>
        <p className="lede">Key milestones from the 1913 founding in Intramuros to today.</p>
      </div>

      <div className="timeline-grid">
        <aside className="timeline-sticky" aria-label="Timeline controls">
          <figure className="archive" aria-hidden="true">
            <div className="archive-frame">
              {items.map((m) => m.img && (
                <Fragment key={m.img.src}>
                  {m.img.kind === 'portrait' && (
                    <span
                      className={`archive-bg${m === active ? ' is-shown' : ''}`}
                      style={{ backgroundImage: `url(${m.img.src})` }}
                    />
                  )}
                  <img
                    src={m.img.src}
                    alt=""
                    decoding="async"
                    className={`archive-img is-${m.img.kind}${m === active ? ' is-shown' : ''}`}
                  />
                </Fragment>
              ))}
              {magnify && active.img && <PhotoLens src={active.img.src} fit={active.img.kind === 'portrait' ? 'contain' : 'cover'} />}
            </div>
            <figcaption>{active.img?.caption}</figcaption>
          </figure>

          <button className="text-btn lens-control" onClick={()=>setMagnify(!magnify)} aria-pressed={magnify}>{magnify?"Disable":"Enable"} magnifier</button>
          <div className="big-year" aria-live="polite">
            <span className="big-year-num">{active.year}</span>
            <span className="big-year-ago">
              {active.cta ? 'now' : `${nowYear - active.year} years ago`}
            </span>
          </div>

          <label className="scrubber">
            <span className="sr-only">Jump to year</span>
            <input
              type="range"
              min={FIRST}
              max={LAST}
              value={active.year}
              onChange={(e) => jumpToYear(Number(e.target.value))}
              style={{ '--pct': `${pct}%` }}
            />
            <span className="scrubber-ends" aria-hidden="true"><span>{FIRST}</span><span>{LAST}</span></span>
          </label>

          <div className="chips" role="group" aria-label="Filter milestones">
            {TAGS.filter(t=>t==="All"||timeline.some(m=>m.tag===t)).map((t) => (
              <button
                key={t}
                className={`chip${tag === t ? ' is-on' : ''}`}
                aria-pressed={tag === t}
                onClick={() => setTag(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </aside>

        <ol className="milestones">
          {items.map((m, i) => (
            <li
              key={`${m.year}-${m.title}`}
              ref={(el) => (itemRefs.current[i] = el)}
              data-idx={i}
              className={`milestone${i === activeIdx ? ' is-active' : ''}${m.cta ? ' is-cta' : ''}`}
            >
              <p className="milestone-meta">
                <span>{m.date}</span>
                <span className={`tag tag-${m.tag.toLowerCase()}`}>{m.tag}</span>
              </p>
              <h3>{m.title}</h3>
              {m.img && (
                <figure className={`milestone-figure is-${m.img.kind}`}>
                  <img src={m.img.src} alt={m.img.alt} loading="lazy" decoding="async" />
                  <figcaption>{m.img.caption}</figcaption>
                </figure>
              )}
              <MilestoneText text={m.text} marks={m.mark ? [m.mark] : []} />
              {m.cta && (
                <div className="milestone-actions">
                  <a href="#admissions" className="btn btn-solid">Start admissions</a>
                  <a href="#programs" className="btn btn-ghost light">Browse programs</a>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
