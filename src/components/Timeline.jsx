import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { useIndicator, useMotion } from '../hooks/useMotion.js'
import { timeline } from '../data/content.js'
import PhotoLens from './PhotoLens.jsx'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'
import { FilterStatus } from './UI.jsx'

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
  const filters = useIndicator(tag)
  const mode = useMotion()
  const rail = useRef(null)

  const items = useMemo(
    () => (tag === 'All' ? timeline : timeline.filter((m) => m.tag === tag || m.cta)),
    [tag],
  )
  const matchCount = useMemo(() => timeline.filter((m) => tag === 'All' || m.tag === tag).length, [tag])

  useEffect(() => {
    const list = rail.current
    let positions, frame = 0, last = -1
    function update() {
      frame = 0
      const point = innerHeight * .48 - list.getBoundingClientRect().top
      let index = 0
      while (index + 1 < positions.length && positions[index+1] <= point) index++
      if (index !== last) {
        last = index
        setActiveIdx(index)
      }
      if (mode === 'full') {
        const length = Math.max(0, Math.min(positions.at(-1), point))
        list.style.setProperty('--length', length+'px')
      } else list.style.setProperty('--length', positions[index]+'px')
    }
    function measure() {
      positions = Array.from(list.children, el => el.offsetTop + 11)
      update()
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    window.addEventListener('scroll', schedule, {passive:true})
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [items, mode])

  const active = items[Math.min(activeIdx, items.length - 1)]
  const nowYear = new Date().getFullYear()
  const pct = LAST === FIRST ? 0 : ((active.year - FIRST) / (LAST - FIRST)) * 100

  const jumpToYear = (year) => {
    let best = 0
    items.forEach((m, i) => {
      if (Math.abs(m.year - year) < Math.abs(items[best].year - year)) best = i
    })
    const row = rail.current.children[best]
    window.scrollBy({top:row.getBoundingClientRect().top - innerHeight * .43, behavior:'instant'})
  }

  return (
    <section id="story" className="timeline-section" aria-labelledby="story-title">
      <div className="section-head">
        <h1 id="story-title" className="display story-title">{nowYear - FIRST} years, one story.</h1>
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
              {mode !== 'still' && magnify && active.img && <PhotoLens src={active.img.src} fit={active.img.kind === 'portrait' ? 'contain' : 'cover'} />}
            </div>
          </figure>

          <button className="text-btn lens-control" onClick={()=>setMagnify(!magnify)} aria-pressed={magnify}>{magnify?"Disable":"Enable"} magnifier</button>
          <div className="big-year" aria-live="polite">
            <span key={active.year} className="big-year-num">{active.year}</span>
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

          <div ref={filters} className="chips" role="group" aria-label="Filter milestones">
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
          <FilterStatus shown={matchCount} total={timeline.length} noun="milestones" />
        </aside>

        <ol ref={rail} className="milestones">
          {items.map((m, i) => (
            <li
              key={`${m.year}-${m.title}`}
              data-reached={i<=activeIdx}
              className={`milestone${i === activeIdx ? ' is-active' : ''}${m.cta ? ' is-cta' : ''}`}
            >
              <p className="milestone-meta">
                <span>{m.date}</span>
                <span className={`tag tag-${m.tag.toLowerCase()}`}>{m.tag}</span>
              </p>
              <h3>{m.title}</h3>
              {m.img && (
                <figure className={`milestone-figure is-${m.img.kind}`}>
                  <img src={m.img.src} alt={m.img.caption ? `${m.img.alt} (${m.img.caption})` : m.img.alt} loading="lazy" decoding="async" />
                </figure>
              )}
              <MilestoneText text={m.text} marks={m.mark ? [m.mark] : []} />
              {m.cta && (
                <div className="milestone-actions">
                  <a href="#admissions" className="btn btn-solid">Start Admissions</a>
                  <a href="#colleges" className="btn btn-ghost light">Browse Colleges</a>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
