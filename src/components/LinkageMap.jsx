import { useEffect, useMemo, useRef, useState } from 'react'
import { FilterStatus, Icon } from './UI.jsx'


const VIEW = { w: 960, h: 560, lon0: 94, lon1: 148, lat0: 3, lat1: 47 }
const px = (lon) => ((lon - VIEW.lon0) / (VIEW.lon1 - VIEW.lon0)) * VIEW.w
const py = (lat) => ((VIEW.lat1 - lat) / (VIEW.lat1 - VIEW.lat0)) * VIEW.h

const MANILA = { lon: 120.98, lat: 14.6 }

const LAND = [
  [[140, 41.5], [141.2, 41.4], [143.3, 42], [145.4, 43.3], [144.2, 44.2], [141.7, 45.5], [141.6, 43.8], [140.3, 43.3], [139.9, 42.2]],
  [[130.9, 31.2], [131.8, 33], [133, 33.9], [135, 34.6], [135.8, 33.5], [137.2, 34.6], [139.8, 35], [140.9, 36], [141.1, 38.3], [141.9, 39.6], [141.4, 41.4], [140.2, 40.7], [139.9, 38.9], [137.1, 37], [136.7, 36.2], [135.5, 35.7], [133, 35.5], [131, 34.4], [129.9, 33.2], [130.2, 31.8]],
  [[127.6, 26.1], [128.3, 26.7], [127.9, 26.9], [127.6, 26.4]],
  [[124.8, 38], [125.2, 39.6], [126.5, 40.4], [128.3, 41.5], [129.7, 41], [129.4, 39.6], [128.4, 38.6], [129.4, 36.8], [129.4, 35.4], [128.4, 34.9], [126.5, 34.3], [126.3, 36], [126.9, 37.3]],
  [[121.5, 25.2], [122, 25], [121.4, 23.2], [120.8, 21.9], [120.2, 22.7], [120.1, 23.8], [121, 25]],
  [[94, 28], [94, 18], [95.4, 16], [97.6, 16.8], [98.6, 12], [98.4, 9], [98.2, 8.2], [99.4, 7.8], [100.3, 6.5], [101.5, 5.8], [102.6, 4.2], [103.4, 3.4], [103.4, 5.5], [102.2, 6.2], [100.6, 7.4], [100, 9.2], [99.2, 10.8], [99.6, 12.4], [100.6, 13.2], [102.2, 12.1], [103.2, 10.8], [104.8, 8.8], [105.6, 10], [106.8, 10.2], [107.6, 12.2], [109.2, 12.9], [109, 15.4], [107.2, 16.4], [106, 18.8], [105.6, 19.8], [106.6, 20.9], [108, 21.5], [110.2, 21.2], [111.2, 21.6], [113.4, 22], [114.8, 22.6], [117, 23.5], [119.2, 25.2], [120.1, 26.6], [121.5, 28.4], [121.9, 29.8], [122, 31], [120.9, 32.2], [119.8, 34.8], [120.8, 36.4], [122.4, 37.2], [121, 37.8], [119.4, 37.2], [118.6, 38.4], [117.8, 39], [119.4, 39.6], [121.2, 40.6], [122.4, 40.4], [124, 39.8], [124.8, 40.2], [125, 41], [126, 42], [128, 42], [129, 43.4], [131, 42.6], [133, 42.8], [135, 44.4], [138, 47], [94, 47]],
  [[120.6, 18.6], [122.2, 18.4], [122.4, 16.8], [121.6, 15.4], [122.2, 14.2], [124, 13.2], [124.2, 12.6], [123.2, 13.4], [121.6, 13.8], [120.6, 13.7], [120.6, 14.9], [119.9, 16.3]],
  [[120.4, 13.4], [121.5, 13.4], [121.3, 12.2], [120.6, 12.4]],
  [[122, 11.6], [123.2, 11.8], [123.2, 10.4], [122.2, 10.6]],
  [[124.2, 12], [125.6, 12.4], [125.6, 10.2], [124.4, 10], [123.6, 10.6]],
  [[122.2, 8.2], [123.6, 8.6], [125.4, 9.4], [126.4, 7.6], [126.2, 6.2], [125.2, 5.8], [124, 6.6], [122.8, 7.4]],
  [[114.6, 4.8], [117.2, 7], [119.2, 5.2], [118, 4.2], [116, 4.4]],
  [[117.2, 8.4], [118.8, 9.8], [119.6, 10.6], [119.2, 9.4], [118, 8.6]],
]

function inside(pt, poly) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

const STEP = 0.55
function buildDots() {
  const dots = []
  for (let lat = VIEW.lat1; lat > VIEW.lat0; lat -= STEP) {
    for (let lon = VIEW.lon0; lon < VIEW.lon1; lon += STEP * 0.8) {
      if (LAND.some((p) => inside([lon, lat], p))) dots.push([px(lon), py(lat)])
    }
  }
  return dots
}

const PLACES = {
  'Dohto University': { lon: 141.35, lat: 43.06, country: 'Japan' },
  'Tokai University': { lon: 139.69, lat: 35.68, country: 'Japan' },
  'Meio University': { lon: 127.68, lat: 26.21, country: 'Japan' },
  'Hansung University': { lon: 126.98, lat: 37.57, country: 'South Korea' },
  'Cheongju University': { lon: 127.49, lat: 36.64, country: 'South Korea' },
  'Cheng Kung Commercial & Technical High School': { lon: 121.0, lat: 23.7, country: 'Taiwan' },
  'Phuket Rajabhat University': { lon: 98.39, lat: 7.88, country: 'Thailand' },
}

function km(a, b) {
  const r = (d) => (d * Math.PI) / 180
  const dLat = r(b.lat - a.lat), dLon = r(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLon / 2) ** 2
  return Math.round(12742 * Math.asin(Math.sqrt(h)))
}

function arc(from, to) {
  const x1 = px(from.lon), y1 = py(from.lat), x2 = px(to.lon), y2 = py(to.lat)
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const lift = Math.min(150, Math.hypot(x2 - x1, y2 - y1) * 0.32)
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

export default function LinkageMap({ schools }) {
  const partners = useMemo(
    () => schools.filter((s) => PLACES[s.name]).map((s) => ({ ...s, ...PLACES[s.name] })),
    [schools],
  )
  const dots = useMemo(buildDots, [])
  const countries = useMemo(() => ['All', ...new Set(partners.map((p) => p.country))], [partners])
  const [country, setCountry] = useState('All')
  const [active, setActive] = useState(null)
  const wrap = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = wrap.current
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const visible = (p) => country === 'All' || p.country === country
  const current = partners.find((p) => p.name === active && visible(p)) || null
  const shown = partners.filter(visible)
  const toggle = (name) => setActive((a) => (a === name ? null : name))

  return (
    <div className="lmap" ref={wrap}>
      <div className="lmap-filters" role="group" aria-label="Filter partners by country">
        {countries.map((c) => (
          <button
            type="button"
            key={c}
            className={`chip${country === c ? ' is-on' : ''}`}
            aria-pressed={country === c}
            onClick={() => { setCountry(c); setActive(null) }}
          >
            {c}
            <span className="lmap-n">{c === 'All' ? partners.length : partners.filter((p) => p.country === c).length}</span>
          </button>
        ))}
      </div>
      <FilterStatus shown={shown.length} total={partners.length} noun="partner schools" />

      <div className="lmap-grid">
        <figure className="lmap-stage">
          <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} role="group" aria-label={`Map of ${shown.length} partner institutions, each connected to Manila`} onClick={(e) => { if (e.target.tagName === 'svg') setActive(null) }}>
            <g className="lmap-grat" aria-hidden="true">
              {[10, 20, 30, 40].map((lat) => <line key={lat} x1="0" x2={VIEW.w} y1={py(lat)} y2={py(lat)} />)}
              {[100, 110, 120, 130, 140].map((lon) => <line key={lon} y1="0" y2={VIEW.h} x1={px(lon)} x2={px(lon)} />)}
            </g>
            <g className="lmap-land" aria-hidden="true">
              {dots.map(([x, y], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="2.1" />)}
            </g>
            <g aria-hidden="true">
              {partners.map((p, i) => (
                <path
                  key={p.name}
                  d={arc(MANILA, p)}
                  pathLength="1"
                  className={`lmap-arc${seen ? ' is-drawn' : ''}${current?.name === p.name ? ' is-active' : ''}${visible(p) ? '' : ' is-dim'}`}
                  style={{ transitionDelay: seen ? `${i * 110}ms` : '0ms' }}
                />
              ))}
            </g>
            <g className="lmap-home" aria-hidden="true">
              <circle className="lmap-pulse" cx={px(MANILA.lon)} cy={py(MANILA.lat)} r="9" />
              <circle cx={px(MANILA.lon)} cy={py(MANILA.lat)} r="6" />
              <text x={px(MANILA.lon) + 14} y={py(MANILA.lat) + 18}>Manila</text>
            </g>
            {partners.map((p) => {
              const on = visible(p)
              const isActive = current?.name === p.name
              return (
                <g
                  key={p.name}
                  className={`lmap-pin${isActive ? ' is-active' : ''}${on ? '' : ' is-dim'}`}
                  transform={`translate(${px(p.lon).toFixed(1)} ${py(p.lat).toFixed(1)})`}
                  tabIndex={on ? 0 : -1}
                  role="button"
                  aria-label={`${p.name}, ${p.location}`}
                  aria-pressed={isActive}
                  onMouseEnter={() => on && setActive(p.name)}
                  onFocus={() => on && setActive(p.name)}
                  onClick={() => on && toggle(p.name)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on && toggle(p.name) } }}
                >
                  <circle className="lmap-hit" r="20" />
                  <circle className="lmap-ring" r="12" />
                  <circle className="lmap-dot" r="6" />
                </g>
              )
            })}
          </svg>
        </figure>

        <div className="lmap-side">
          <div className={`lmap-detail${current ? ' has-active' : ''}`} aria-live="polite">
            {current ? (
              <>
                <h3>{current.name}</h3>
                <p className="lmap-loc"><Icon name="pin" size={15} />{current.location}</p>
                <dl>
                  <div><dt>From Manila</dt><dd>{km(MANILA, current).toLocaleString('en-US')} km</dd></div>
                  <div><dt>Partnership</dt><dd>Sisterhood agreement</dd></div>
                </dl>
              </>
            ) : (
              <>
                <h3>Select a pin or a school</h3>
                <p className="lmap-hint">Each line runs from Manila to a partner institution where UM students and faculty take part in exchanges. The map is schematic; Taiwan is placed at the island centre because only the country is listed.</p>
              </>
            )}
          </div>

          <ul className="lmap-list">
            {partners.map((p) => (
              <li key={p.name} className={visible(p) ? undefined : 'is-out'} inert={!visible(p)}>
                <button
                  type="button"
                  className={current?.name === p.name ? 'is-active' : ''}
                  aria-pressed={current?.name === p.name}
                  onMouseEnter={() => setActive(p.name)}
                  onFocus={() => setActive(p.name)}
                  onClick={() => toggle(p.name)}
                >
                  <span className="lmap-list-name">{p.name}</span>
                  <span className="lmap-list-loc">{p.location}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
