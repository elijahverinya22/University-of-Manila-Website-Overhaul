import { useState } from 'react'
import { university, whyUM } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'

export default function Ideals() {
  const [openLetter, setOpenLetter] = useState('A')
  const [ref, inView] = useInView()
  const ledeRef = useScrollHighlight()

  return (
    <section id="ideals" className={`ideals${inView ? ' in-view' : ''}`} ref={ref} aria-labelledby="ideals-title">
      <div className="section-head">
        <h2 id="ideals-title" className="display">We ACE<br />it together.</h2>
        <p className="lede" ref={ledeRef}>{highlighted(university.vision, ['accessible to all'], true)}</p>
      </div>

      <div className="ace" role="tablist" aria-label="Our mission">
        {university.mission.map((m) => {
          const isOpen = openLetter === m.letter
          return (
            <button
              key={m.letter}
              role="tab"
              aria-selected={isOpen}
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

      <div className="values-marquee" aria-label={`Core values: ${university.coreValues.join(', ')}`}>
        <div className="marquee-track" aria-hidden="true">
          {[...university.coreValues, ...university.coreValues, ...university.coreValues].map((v, i) => (
            <span key={i}>{v} <b>✦</b></span>
          ))}
        </div>
      </div>

      <div className="why-grid">
        {whyUM.map((w, i) => (
          <article key={w.title} className="why-card" style={{ '--d': `${i * 120}ms` }}>
            <span className="why-num">0{i + 1}</span>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </article>
        ))}
        <article className="why-card accred" style={{ '--d': '360ms' }}>
          <span className="why-num">✓</span>
          <h3>Accredited</h3>
          <p>{university.accreditation.join(' · ')}</p>
        </article>
      </div>
    </section>
  )
}
