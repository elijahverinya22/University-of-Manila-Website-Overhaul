import { useEffect, useId, useRef } from 'react'

// College and school marks, drawn for this site (not UM's official logos).
// Each one keeps the motif of the college's real emblem on um.edu.ph, rebuilt
// on one geometric system so the set reads as a family:
//
//   200 x 200 grid, centre (100, 100)
//   disc r 97 (green)  ·  outer ring r 91  ·  inner ring r 64 (gold)
//   ring text: top baseline r 73.5, bottom baseline r 81, so both cap bands sit
//   centred on r 77.5, the middle of the 64–91 band (measured, not guessed); tracking is fixed per letter (TRACK) and the top line is
//   capped at MAX_TOP so it never reaches the 9 and 3 o'clock dividers
//   icon: centred, inside a circle of r 48, three stroke weights (6, 4, 2.5),
//   colours gold, paper and green (knock-outs) and nothing else
//
// variant "full" shows the ring text (use at 120px and up);
// variant "compact" drops the text and enlarges the icon (for small sizes).

const GOLD = 'var(--accent)'
const PAPER = 'var(--paper)'
const GREEN = 'var(--green)'
const W = 6 // primary stroke
const w = 4 // secondary stroke
const TRACK = 7.2
const MAX_TOP = 176

const line = { stroke: GOLD, strokeWidth: W, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }

function gear(teeth = 12, rOut = 46, rRoot = 38) {
  const pt = (deg, r) => {
    const a = ((deg - 90) * Math.PI) / 180
    return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`
  }
  const step = 360 / teeth
  const d = []
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    d.push(pt(a - step * 0.32, rRoot), pt(a - step * 0.2, rOut), pt(a + step * 0.2, rOut), pt(a + step * 0.32, rRoot))
  }
  return `M${d.join(' L')} Z`
}

const ICONS = {
  // CBAA emblem: a rising chart. Three bars on a baseline, arrow knocked out over them.
  business: () => (
    <g>
      <rect x="71" y="108" width="14" height="22" rx="2" fill={GOLD} />
      <rect x="93" y="94" width="14" height="36" rx="2" fill={GOLD} />
      <rect x="115" y="80" width="14" height="50" rx="2" fill={GOLD} />
      <path d="M66 136 H134" {...line} />
      <path d="M68 98 L88 80 L104 90 L128 66" {...line} stroke={GREEN} strokeWidth="12" />
      <path d="M68 98 L88 80 L104 90 L128 66" {...line} stroke={PAPER} />
      <path d="M114 66 H128 V80" {...line} stroke={GREEN} strokeWidth="12" />
      <path d="M114 66 H128 V80" {...line} stroke={PAPER} />
    </g>
  ),
  // Hospitality emblem: the pineapple. Ellipse body with a diamond lattice, three-leaf crown.
  hospitality: (id) => (
    <g>
      <clipPath id={`${id}-pine`}><ellipse cx="100" cy="112" rx="24" ry="27" /></clipPath>
      <ellipse cx="100" cy="74" rx="5.5" ry="14" fill={GOLD} transform="rotate(-34 100 88)" />
      <ellipse cx="100" cy="74" rx="5.5" ry="14" fill={GOLD} transform="rotate(34 100 88)" />
      <ellipse cx="100" cy="72" rx="5.5" ry="16" fill={GOLD} />
      <ellipse cx="100" cy="112" rx="24" ry="27" fill={GOLD} stroke={GREEN} strokeWidth="3" />
      <g clipPath={`url(#${id}-pine)`} stroke={GREEN} strokeWidth="3">
        {[-36, -24, -12, 0, 12, 24, 36].map((o) => (
          <g key={o}>
            <path d={`M${100 + o - 40} 72 L${100 + o + 40} 152`} />
            <path d={`M${100 + o + 40} 72 L${100 + o - 40} 152`} />
          </g>
        ))}
      </g>
    </g>
  ),
  // No published emblem: a globe (outline, meridian, equator, two parallels).
  'foreign-service': () => (
    <g>
      <circle cx="100" cy="100" r="40" {...line} />
      <ellipse cx="100" cy="100" rx="17" ry="40" {...line} strokeWidth={w} />
      <path d="M60 100 H140 M100 60 V140" {...line} strokeWidth={w} />
      <path d="M65.4 80 H134.6 M65.4 120 H134.6" {...line} strokeWidth={w} />
    </g>
  ),
  // Engineering emblem: a gear around a fortress.
  engineering: () => (
    <g>
      <path d={gear()} fill={GOLD} />
      <circle cx="100" cy="100" r="27" fill={GREEN} />
      <rect x="86" y="94" width="28" height="20" fill={GOLD} />
      <rect x="86" y="86" width="7" height="9" fill={GOLD} />
      <rect x="96.5" y="86" width="7" height="9" fill={GOLD} />
      <rect x="107" y="86" width="7" height="9" fill={GOLD} />
      <path d="M95 115 V106 A5 5 0 0 1 105 106 V115 Z" fill={GREEN} />
    </g>
  ),
  // Education emblem: the lamp of knowledge, flame in paper.
  education: () => (
    <g transform="translate(5 4)">
      <path d="M74 102 L55 91" {...line} />
      <path d="M55 61 C 61 71, 63 79, 55 87 C 47 79, 49 71, 55 61 Z" fill={PAPER} />
      <path d="M66 104 H126 A30 16 0 0 1 66 104 Z" fill={GOLD} />
      <path d="M84 104 A12 10 0 0 1 108 104 Z" fill={GOLD} />
      <circle cx="96" cy="91" r="3" fill={GOLD} />
      <path d="M124 98 C 140 96, 142 116, 122 114" {...line} strokeWidth={w} />
      <path d="M88 118 H104 L108 128 H84 Z" fill={GOLD} />
    </g>
  ),
  // Criminology emblem: the columned hall.
  criminology: () => (
    <g>
      <path d="M66 84 L100 64 L134 84 Z" fill={GOLD} />
      <rect x="66" y="88" width="68" height="6" fill={GOLD} />
      {[72, 88, 104, 120].map((x) => <rect key={x} x={x} y="98" width="8" height="24" fill={GOLD} />)}
      <rect x="66" y="124" width="68" height="5" fill={GOLD} />
      <rect x="62" y="131" width="76" height="5" fill={GOLD} />
    </g>
  ),
  // Computer Science emblem (circuitry): a chip with three pins a side.
  'computer-science': () => (
    <g>
      <rect x="74" y="74" width="52" height="52" rx="6" {...line} />
      <rect x="88" y="88" width="24" height="24" rx="2" fill={GOLD} />
      {[87, 100, 113].map((p) => (
        <path key={p} d={`M${p} 62 V74 M${p} 126 V138 M62 ${p} H74 M126 ${p} H138`} {...line} strokeWidth={w} />
      ))}
    </g>
  ),
  // Liberal Arts emblem: a shield with an olive branch.
  'liberal-arts': () => (
    <g>
      <path d="M72 64 H128 V96 C128 116 114 128 100 136 C 86 128 72 116 72 96 Z" fill={GOLD} />
      <path d="M100 126 V74" stroke={GREEN} strokeWidth={w} strokeLinecap="round" />
      {[84, 98, 112].map((y) => (
        <g key={y} fill={GREEN}>
          <ellipse cx="91" cy={y} rx="4" ry="9" transform={`rotate(-50 91 ${y})`} />
          <ellipse cx="109" cy={y} rx="4" ry="9" transform={`rotate(50 109 ${y})`} />
        </g>
      ))}
      <ellipse cx="100" cy="72" rx="4" ry="8" fill={GREEN} />
    </g>
  ),
  // Law: the scales of justice.
  law: () => (
    <g>
      <circle cx="100" cy="64" r="5" fill={GOLD} />
      <path d="M100 70 V130 M66 78 H134" {...line} />
      <path d="M70 78 L60 106 M70 78 L80 106 M130 78 L120 106 M130 78 L140 106" {...line} strokeWidth="2.5" />
      <path d="M58 106 H82 A12 10 0 0 1 58 106 Z" fill={GOLD} />
      <path d="M118 106 H142 A12 10 0 0 1 118 106 Z" fill={GOLD} />
      <rect x="82" y="130" width="36" height="6" rx="3" fill={GOLD} />
    </g>
  ),
  // Graduate studies: mortarboard over an open book. The tassel hangs from the
  // board's right corner on one vertical line (x = 132).
  graduate: () => (
    <g transform="translate(0 -3)">
      <path d="M78 92 V110 C 90 118, 110 118, 122 110 V92 Z" fill={GOLD} />
      <path d="M64 86 L100 70 L136 86 L100 102 Z" fill={GOLD} stroke={GREEN} strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 86 L132 86 V110" stroke={PAPER} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="100" cy="86" r="3" fill={PAPER} />
      <rect x="129" y="108" width="6" height="10" rx="2" fill={PAPER} />
      <path d="M74 124 C 86 120, 94 120, 100 125 C 106 120, 114 120, 126 124 V136 C 114 132, 106 132, 100 137 C 94 132, 86 132, 74 136 Z" fill={PAPER} />
    </g>
  ),
}

export const COLLEGES = {
  'College of Business Administration': { icon: 'business', ring: 'BUSINESS ADMINISTRATION' },
  'College of Hospitality Management': { icon: 'hospitality', ring: 'HOSPITALITY MANAGEMENT' },
  'School of Foreign Service': { icon: 'foreign-service', ring: 'FOREIGN SERVICE' },
  'College of Engineering': { icon: 'engineering', ring: 'ENGINEERING' },
  'College of Education': { icon: 'education', ring: 'EDUCATION' },
  'College of Criminology': { icon: 'criminology', ring: 'CRIMINOLOGY' },
  'College of Computer Science': { icon: 'computer-science', ring: 'COMPUTER SCIENCE' },
  'College of Liberal Arts': { icon: 'liberal-arts', ring: 'LIBERAL ARTS' },
  'College of Law': { icon: 'law', ring: 'LAW' },
  'School of Graduate Studies': { icon: 'graduate', ring: 'GRADUATE STUDIES' },
}

const SHAPES = 'path, circle, ellipse, rect, line, polygon, polyline'

// With `draw`, the icon traces itself in when it scrolls into view and again
// whenever the pointer enters its list row (or the mark itself). Outlines are
// drawn first (pathLength 1 makes one dash length fit every shape), then the
// fills fade in; see the .mk-draw rules in index.css.
function useDraw(svg, enabled) {
  useEffect(() => {
    const el = svg.current
    const g = el?.querySelector('.mk-icon')
    if (!enabled || !g || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    g.querySelectorAll(SHAPES).forEach((s, i) => {
      s.setAttribute('pathLength', '1')
      s.style.setProperty('--d', `${i * 55}ms`)
      s.classList.toggle('mk-own', getComputedStyle(s).stroke !== 'none')
    })
    const play = () => {
      g.classList.remove('mk-draw')
      void g.getBoundingClientRect() // restart the animation
      g.classList.add('mk-draw')
    }
    const host = el.closest('li') ?? el
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      play()
      io.disconnect()
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    host.addEventListener('pointerenter', play)
    return () => { io.disconnect(); host.removeEventListener('pointerenter', play) }
  }, [svg, enabled])
}

export default function CollegeMark({ name, variant = 'full', className = '', label, draw = false }) {
  const id = useId().replace(/:/g, '')
  const svg = useRef(null)
  useDraw(svg, draw)
  const c = COLLEGES[name]
  const Icon = ICONS[c?.icon]
  const full = variant === 'full'
  const top = c ? c.ring : ''
  const bottom = 'UNIVERSITY OF MANILA'
  return (
    <svg
      ref={svg}
      className={className}
      viewBox="0 0 200 200"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <defs>
        <path id={`${id}-t`} d="M 26.5 100 A 73.5 73.5 0 0 1 173.5 100" />
        <path id={`${id}-b`} d="M 19 100 A 81 81 0 0 0 181 100" />
      </defs>
      <circle cx="100" cy="100" r="97" fill={GREEN} />
      <circle cx="100" cy="100" r="91" fill="none" stroke={GOLD} strokeWidth="1.6" />
      {full && (
        <>
          <circle cx="100" cy="100" r="64" fill="none" stroke={GOLD} strokeWidth="1.2" />
          <circle cx="22.5" cy="100" r="2.2" fill={GOLD} />
          <circle cx="177.5" cy="100" r="2.2" fill={GOLD} />
          <text fill={PAPER} fontFamily="var(--f-sans)" fontWeight="700" fontSize="10" textAnchor="middle">
            <textPath href={`#${id}-t`} startOffset="50%" textLength={Math.min(MAX_TOP, top.length * TRACK)} lengthAdjust="spacing">{top}</textPath>
          </text>
          <text fill={PAPER} fontFamily="var(--f-sans)" fontWeight="700" fontSize="10" textAnchor="middle">
            <textPath href={`#${id}-b`} startOffset="50%" textLength={bottom.length * TRACK} lengthAdjust="spacing">{bottom}</textPath>
          </text>
        </>
      )}
      {Icon && (
        <g transform={full ? undefined : 'translate(100 100) scale(1.42) translate(-100 -100)'}>
          <g className="mk-icon">{Icon(id)}</g>
        </g>
      )}
    </svg>
  )
}
