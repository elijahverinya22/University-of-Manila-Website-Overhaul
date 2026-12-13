import { useEffect, useRef, useState } from 'react'
import { university, timeline, FOUNDED } from '../data/content.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'

function yearsSinceFounding(now = new Date()) {
  const anniversary = new Date(now.getFullYear(), FOUNDED.month, FOUNDED.day)
  return now.getFullYear() - FOUNDED.year - (now < anniversary ? 1 : 0)
}

// Eases the shown number from wherever it is now to `target` (starts at 0),
// so a change of target plays the count up or back down. Reduced motion jumps.
function useCountTo(target, duration = 1600) {
  const [value, setValue] = useState(0)
  const shown = useRef(0)
  useEffect(() => {
    const set = (v) => { shown.current = v; setValue(v) }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set(target)
      return
    }
    let raf
    const from = shown.current
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      set(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value
}

// The three verbs of the founder's quote are the only words that get the highlighter.
const QUOTE_MARKS = ['live rightly', 'think clearly', 'serve']

export default function Hero() {
  const quoteRef = useScrollHighlight()
  const [rewound, setRewound] = useState(false) // clicked: back to the founding day
  const years = useCountTo(rewound ? 0 : yearsSinceFounding())

  // The caption leaves (fade, lift, blur), the text swaps, then the new one arrives.
  const [caption, setCaption] = useState(false) // which text is on screen
  const [phase, setPhase] = useState('idle') // idle | out | in
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCaption(rewound); return }
    setPhase('out')
    const swap = setTimeout(() => { setCaption(rewound); setPhase('in') }, 260)
    const done = setTimeout(() => setPhase('idle'), 260 + 520)
    return () => { clearTimeout(swap); clearTimeout(done) }
  }, [rewound])

  return (
    <>
    <section id="top" className="hero">
      <div className="hero-kicker">
        <span>Sampaloc, Manila</span>
        <span>Since October 5, 1913</span>
      </div>

      <h1 className="hero-title">
        {university.trilogy.map((t) => (
          <span key={t.word} className="trilogy-word" tabIndex={0}>
            <span className="tw-latin">{t.word}.</span>
            <span className="tw-meaning">{t.meaning}</span>
          </span>
        ))}
      </h1>

      <div className="hero-bottom">
        <div className="hero-quote-wrap">
          <img
            className="hero-statue"
            src={`${import.meta.env.BASE_URL}photos/mariano-statue.webp`}
            alt="Bronze statue of Dr. Mariano V. de los Santos, seated"
            width="540" height="666"
          />
          <blockquote className="hero-quote">
            <p ref={quoteRef}>“{highlighted(university.founderQuote, QUOTE_MARKS)}”</p>
            <cite>— {university.founderQuoteBy}</cite>
          </blockquote>
        </div>

        <button type="button" className={`hero-counter${rewound ? ' is-rewound' : ''}`} onClick={() => setRewound((r) => !r)}
          aria-pressed={rewound}
          aria-label={rewound
            ? `Zero years: ${timeline[0].date}, the Instituto de Manila is founded. Press to return to today.`
            : `${yearsSinceFounding()} years of teaching. Press to rewind to the founding.`}>
          <span className="counter-num" aria-hidden="true">{years}</span>
          <span className={`counter-label${caption ? ' is-rewound' : ''}${phase === 'idle' ? '' : ` is-${phase}`}`} aria-hidden="true">
            {caption
              ? `years old. ${timeline[0].date}: five young Filipinos found the Instituto de Manila.`
              : 'years of teaching Manila to live rightly, think clearly and serve.'}
          </span>
        </button>
      </div>

      <div className="hero-actions">
        <a href="#story" className="btn btn-solid">Scroll the story ↓</a>
        <a href="#admissions" className="btn btn-ghost">Plan my enrollment</a>
      </div>
      <p className="hero-hint" aria-hidden="true">Hover or tap each word ↑</p>
    </section>

    <figure className="plate">
      <img
        src={`${import.meta.env.BASE_URL}photos/facade.webp`}
        alt="The University of Manila's facade, with its name in raised letters above red tiles and a wrought-iron gate"
        width="1562" height="1007"
        decoding="async"
      />
      <figcaption>
        <span>546 Mariano V. delos Santos Street</span>
        <span>Sampaloc, Manila</span>
      </figcaption>
    </figure>
    </>
  )
}
