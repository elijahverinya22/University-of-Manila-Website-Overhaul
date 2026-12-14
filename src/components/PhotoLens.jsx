import { useEffect, useId, useRef } from 'react'

import { useMotion } from '../hooks/useMotion.js'

// A liquid magnifier that follows the mouse over a photo. Drop it inside a
// positioned, overflow-hidden photo box (it finds that box through its parent)
// and pass the same image: the zoomed photo shows through a blob of "liquid".
//
// The shape: a few circles chase the cursor, each lagging the one before it. They
// are drawn inside an SVG <mask> and run through the classic goo filter (blur, then
// a hard alpha threshold), so overlapping circles melt into one stretching shape.
//
// The glass: the zoomed photo is bent like a curved mirror or a water drop. A
// displacement map pushes the picture outward from the middle of the lens, more
// and more toward its rim, so the centre is magnified and the sides look stretched
// and compressed; a soft blur fades in toward the rim as well. Both maps are
// generated once as small images and follow the cursor.
// Mouse only; touch keeps scrolling the page.
const PRESET = 'v2' // v2: five drops, a tight snappy teardrop. v3: nine drops, a longer heavier tail.

const PRESETS = {
  v2: { blobs: 5, radius: 66, headEase: 0.38, trailEase: 0.2, drag: 1, shrink: 0.13, grow: 0.18, melt: 0.18, blur: 9, alpha: 24, offset: -10 },
  v3: { blobs: 9, radius: 62, headEase: 0.2, trailEase: 0.16, drag: 0.86, shrink: 0.055, grow: 0.16, melt: 0.07, blur: 13, alpha: 17, offset: -6.5 },
}
const ZOOM = 2.2
const BEND = 0.6 // how hard the rim drags the picture outward, in lens radii (0 = flat magnifier)
const RIM_BLUR = 2.6 // softness at the rim, px (0 = none)
const REACH = 6 // the maps cover this many lens radii around the cursor

// Two maps, drawn once. Distance from the centre is measured in lens radii.
//  bend: red/green hold the direction away from the centre. There is no shift for the inner
//        88% of the lens (a plain magnifier) and it eases in to the full shift at the rim;
//  rim:  opacity is clear until 90% of the radius and solid at the rim, fading the blur in
//        over that outer band only.
const edge = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
let maps = null
function makeMaps() {
  if (maps) return maps
  const N = 256
  const bend = document.createElement('canvas')
  const rim = document.createElement('canvas')
  bend.width = bend.height = rim.width = rim.height = N
  const bi = bend.getContext('2d').createImageData(N, N)
  const ri = rim.getContext('2d').createImageData(N, N)
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const dx = (x + 0.5) / N * 2 - 1
      const dy = (y + 0.5) / N * 2 - 1
      const d = Math.hypot(dx, dy) || 1e-6
      const r = d * REACH // in lens radii
      const m = edge(0.88, 1, r) // flat magnifier inside, bending only in the last sliver at the rim
      const i = (y * N + x) * 4
      bi.data[i] = 128 + 127 * m * (dx / d)
      bi.data[i + 1] = 128 + 127 * m * (dy / d)
      bi.data[i + 2] = 128
      bi.data[i + 3] = 255
      ri.data[i] = ri.data[i + 1] = ri.data[i + 2] = 255
      ri.data[i + 3] = Math.round(255 * edge(0.9, 1, r))
    }
  }
  bend.getContext('2d').putImageData(bi, 0, 0)
  rim.getContext('2d').putImageData(ri, 0, 0)
  maps = { bend: bend.toDataURL(), rim: rim.toDataURL() }
  return maps
}

// The lighter magnifier has no distortion, blur or animation loop.
export default function PhotoLens(props) {
  const mode = useMotion()
  if (mode === 'full') return <LiquidLens {...props}/>
  if (mode === 'still') return null
  return <img className="simple-lens" src={props.src} alt="" aria-hidden="true"
    style={{objectFit:props.fit || 'cover'}}
    onPointerMove={e => {
      const el = e.currentTarget
      const {left,top,width,height} = el.parentElement.getBoundingClientRect()
      el.style.transformOrigin = (e.clientX-left)/width*100+'% '+(e.clientY-top)/height*100+'%'
    }}/>
}

function LiquidLens({ src, fit = 'cover' }) {
  const uid = useId().replace(/:/g, '')
  const svg = useRef(null)
  const C = PRESETS[PRESET]
  const m = makeMaps()

  useEffect(() => {
    const el = svg.current
    const host = el?.parentElement
    if (!host) return
    host.classList.add('lens-host')
    const q = (s) => el.querySelector(s)
    const circles = [...el.querySelectorAll('circle')]
    const zoomG = q('.lens-zoom')
    const image = q('image')
    const back = q('rect.lens-back')
    const goo = q('filter[id$="-goo"]')
    const glass = q('filter[id$="-glass"]')
    const maskEl = q('mask')
    const mapImgs = [...el.querySelectorAll('feImage')]
    const displace = q('feDisplacementMap')

    const size = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      el.setAttribute('viewBox', `0 0 ${w} ${h}`)
      for (const n of [image, back]) { n.setAttribute('width', w); n.setAttribute('height', h) }
      for (const n of [goo, glass, maskEl]) { n.setAttribute('width', w); n.setAttribute('height', h) }
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(host)

    const target = { x: 0, y: 0 }
    const pts = circles.map(() => ({ x: 0, y: 0 }))
    let radius = 0
    let want = 0 // radius we are easing toward (C.radius while hovering, 0 otherwise)
    let raf = 0

    const frame = () => {
      raf = 0
      radius += (want - radius) * (want > radius ? C.grow : C.melt)
      pts.forEach((p, i) => {
        const to = i === 0 ? target : pts[i - 1]
        const k = i === 0 ? C.headEase : C.trailEase * C.drag ** (i - 1)
        p.x += (to.x - p.x) * k
        p.y += (to.y - p.y) * k
        const c = circles[i]
        c.setAttribute('cx', p.x.toFixed(1))
        c.setAttribute('cy', p.y.toFixed(1))
        c.setAttribute('r', Math.max(0, radius * (1 - C.shrink * i)).toFixed(1))
      })
      const hx = pts[0].x
      const hy = pts[0].y
      zoomG.setAttribute('transform', `translate(${hx} ${hy}) scale(${ZOOM}) translate(${-hx} ${-hy})`)
      // Centre both glass maps on the cursor, sized to the lens.
      const span = radius * REACH * 2
      for (const f of mapImgs) {
        f.setAttribute('x', (hx - span / 2).toFixed(1))
        f.setAttribute('y', (hy - span / 2).toFixed(1))
        f.setAttribute('width', span.toFixed(1))
        f.setAttribute('height', span.toFixed(1))
      }
      displace.setAttribute('scale', (radius * BEND * 2).toFixed(1)) // the map spans +/- half of this
      const settled = want === 0 && radius < 0.4
      const moving = pts.some((p) => Math.abs(p.x - target.x) + Math.abs(p.y - target.y) > 0.3)
      if (settled) { el.style.visibility = 'hidden'; return }
      if (want > 0 || moving || Math.abs(want - radius) > 0.4) raf = requestAnimationFrame(frame)
    }
    const run = () => { if (!raf) raf = requestAnimationFrame(frame) }

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const r = host.getBoundingClientRect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      if (want === 0) { // entering: every drop starts under the cursor
        pts.forEach((p) => { p.x = target.x; p.y = target.y })
        el.style.visibility = 'visible'
      }
      want = C.radius
      run()
    }
    const leave = () => { want = 0; run() }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      host.classList.remove('lens-host')
    }
  }, [C])

  return (
    <svg className="lens" ref={svg} aria-hidden="true" style={{ visibility: 'hidden' }}>
      <defs>
        <filter id={`${uid}-goo`} filterUnits="userSpaceOnUse" x="0" y="0">
          <feGaussianBlur stdDeviation={C.blur} />
          <feColorMatrix values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${C.alpha} ${C.offset}`} />
        </filter>
        <filter id={`${uid}-glass`} filterUnits="userSpaceOnUse" x="0" y="0" colorInterpolationFilters="sRGB">
          <feImage href={m.bend} result="bendMap" preserveAspectRatio="none" />
          <feDisplacementMap in="SourceGraphic" in2="bendMap" scale="0" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation={RIM_BLUR} result="soft" />
          <feImage href={m.rim} result="rimMap" preserveAspectRatio="none" />
          <feComposite in="soft" in2="rimMap" operator="in" result="softRim" />
          <feMerge>
            <feMergeNode in="bent" />
            <feMergeNode in="softRim" />
          </feMerge>
        </filter>
        <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="0" y="0">
          <g filter={`url(#${uid}-goo)`} fill="#fff">
            {Array.from({ length: C.blobs }, (_, i) => <circle key={i} r="0" />)}
          </g>
        </mask>
      </defs>
      <g mask={`url(#${uid}-m)`}>
        <rect className="lens-back" fill="var(--ink)" />
        <g filter={`url(#${uid}-glass)`}>
          <g className="lens-zoom">
            <image href={src} x="0" y="0" preserveAspectRatio={fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice'} />
          </g>
        </g>
      </g>
    </svg>
  )
}
