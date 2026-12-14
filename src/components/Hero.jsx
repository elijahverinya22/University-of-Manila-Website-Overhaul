import { campus } from '../data/content.js'
import { shortcuts } from '../data/explore.js'
import { Icon } from './UI.jsx'
import { useEffect, useRef, useState } from 'react'
import { university, timeline, FOUNDED } from '../data/content.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { useMotion } from '../hooks/useMotion.js'
import { useInView } from '../hooks/useInView.js'
import { highlighted } from './highlighted.jsx'

function yearsSinceFounding(now = new Date()) {
  const anniversary = new Date(now.getFullYear(), FOUNDED.month, FOUNDED.day)
  return now.getFullYear() - FOUNDED.year - (now < anniversary ? 1 : 0)
}

// Eases the shown number from wherever it is now to `target` (starts at 0),
// so a change of target plays the count up or back down. Reduced motion jumps.
function useCountTo(target, mode) {
  const duration = mode === 'full' ? 1250 : 350
  const [value, setValue] = useState(0)
  const shown = useRef(0)
  useEffect(() => {
    const set = (v) => { shown.current = v; setValue(v) }
    if (mode === 'still') {
      set(target)
      return
    }
    let raf
    const from = shown.current
    if (from === target) return
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - start) / duration))
      set(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, mode])
  return value
}

// The three verbs of the founder's quote are the only words that get the highlighter.
const QUOTE_MARKS = ['live rightly', 'think clearly', 'serve']

function Heritage() {
  const quoteRef = useScrollHighlight()
  const [rewound, setRewound] = useState(false) // clicked: back to the founding day
  const mode = useMotion()
  const [counter,visible] = useInView({threshold:0.1})
  const years = useCountTo(rewound || (!visible && mode !== 'still') ? 0 : yearsSinceFounding(), mode)

  return <section className="heritage" data-era={rewound ? "founding" : "today"}>
    <div className="split"><a href="#story">Read our history <Icon/></a><a href="#ideals">Mission & values <Icon/></a></div>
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

        <button ref={counter} type="button" className={`hero-counter${rewound ? ' is-rewound' : ''}`} onClick={() => setRewound((r) => !r)}
          aria-pressed={rewound}
          aria-label={rewound
            ? `Zero years: ${timeline[0].date}, the Instituto de Manila is founded. Press to return to today.`
            : `${yearsSinceFounding()} years of teaching. Press to rewind to the founding.`}>
          <span className="counter-num" aria-hidden="true">{years}</span>
          <span className="counter-label" aria-hidden="true">
            <span data-active={!rewound}>years of teaching Manila to live rightly, think clearly and serve.</span>
            <span data-active={rewound}>years old. {timeline[0].date}: five young Filipinos found the Instituto de Manila.</span>
          </span>
        <span className="rewind">{rewound?'Return to today':'Rewind to 1913'} <Icon name="left" size={16}/></span></button>
      </div>

  </section>
}

const slides = [
  {src:import.meta.env.BASE_URL+'photos/facade.webp',title:'Main entrance',alt:'The university name above a wrought-iron gate on Mariano V. delos Santos Street'},
  campus[2], campus[3], campus[7],
]

function CampusPreview() {
  const [slide,setSlide] = useState(0)
  const current=slides[slide]
  return <figure className="feature-photo" aria-label="Campus highlights">
    <img key={current.src} src={current.src} alt={current.alt} fetchPriority="high"/>
    <figcaption>
      <div aria-live="polite"><div className="numbering">0{slide+1}<i style={{'--portion':(slide+1)/slides.length}}/>0{slides.length}</div>
        <a key={current.src} href="#campus">{current.title} <Icon name="out" size={18}/></a></div>
      <div className="photo-arrows">{[-1,1].map(d=><button key={d} className="icon-btn"
        aria-label={d===1?'Next photo':'Previous photo'} onClick={()=>setSlide((slide+d+slides.length)%slides.length)}>
        <Icon name={d===1?'right':'left'}/></button>)}</div>
    </figcaption>
  </figure>
}

export default function Hero(){
  const [quick,visible] = useInView({threshold:0.05})
  const [revealed,setRevealed]=useState('')
  return <>
    <section className="welcome" aria-label="University of Manila">
      <div className="intro">
        <div className="eyebrow"><i/> Established 1913</div>
        <h1 className="hero-title">{university.trilogy.map(t=>
          <button key={t.word} className="trilogy-word" aria-label={t.word+' — '+t.meaning}
            aria-pressed={revealed===t.word} onClick={()=>setRevealed(revealed===t.word?'':t.word)}>
            <span className="tw-latin">{t.word}<b>.</b></span>
            <span className="tw-meaning">{t.meaning}</span>
          </button>)}</h1>
        <p>Over a century of education in the heart of Manila.</p>
        <div className="actions">
          <a className="btn btn-solid" href="#programs">Explore programs <Icon size={18}/></a>
          <a className="btn btn-ghost" href="#admissions">How to apply</a>
        </div>
      </div>
      <CampusPreview/>
    </section>
    <nav ref={quick} data-visible={visible} className="quick" aria-label="Quick access">
      {shortcuts.slice(1,5).map(([id,label,icon])=><a key={id} href={'#'+id}>
        <Icon name={icon} size={29}/><span>{label}</span><Icon name="out" size={18}/></a>)}
    </nav>
    <section className="explore">
      <div className="split"><h2 className="display">Life at UM</h2><a className="text-btn" href="#campus">Explore campus <Icon/></a></div>
      <div className="scenes">{[[7,'Student life','services'],[0,'Our campus','campus'],[8,'Academic calendar','events']].map(([i,title,id])=>
        <a key={id} href={'#'+id}><div className="photo-frame"><img src={campus[i]?.src||campus[0].src} alt="" loading="lazy"/></div><span>{title}<Icon name="out"/></span></a>)}</div>
    </section>
    <Heritage/>
  </>
}
