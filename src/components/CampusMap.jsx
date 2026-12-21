import { useRef, useState } from 'react'
import { Icon } from './UI.jsx'

const CAMPUS_BUILDINGS = [
  {
    id: 1,
    shortLabel: 'Main & Annex',
    name: 'Main & Annex Building',
    filterGroup: 'Annex Building',
    street: 'De Los Santos St. cor. Legarda St.',
    badgePos: { x: 468, y: 386 },
    labelPos: { x: 526, y: 374, anchor: 'start' },
    rooms: [
      'Accounting Department',
      'Admissions Office',
      'Alumni Office',
      'Biological & Zoological Museum',
      'Central Library',
      'Chemistry & Computer Labs',
      'Crime Laboratory & Scene Room',
      'Drawing Room & Engineering Library',
      'Faculty & Law Libraries',
      'Medical & Dental Clinic',
      'Moot Court & Speech Lab',
      'Office of the President & Chairman',
      'VP for Finance & Quality Assurance',
      'Quadrangle',
      'Registrar / Records Department',
      'Science Resource Center',
    ],
  },
  {
    id: 2,
    shortLabel: 'Noli-Fili Bldg.',
    name: 'Noli-Fili Building',
    filterGroup: 'Noli-Fili Building',
    street: 'Gastambide St. cor. San Anton St.',
    badgePos: { x: 306, y: 214 },
    labelPos: { x: 242, y: 214, anchor: 'end' },
    rooms: [
      'Auditorium & Conference Room',
      'Center for Institutional & Social Responsibilities',
      'CPA Review Room',
      'Director for Research Development',
      'Dr. Mariano V. Delos Santos Museum',
      'Faculty & Reception Rooms',
      'Graduate School & Research Center',
      'Guidance Office',
      'HM Kitchen Laboratory',
      'HM, Criminology, Educ & Business Library',
      'Office of the SVP & Chief Academic Officer',
      'Physics, Soil & Fluid Mechanics Labs',
      'Student Affairs & Student Council',
    ],
  },
  {
    id: 3,
    shortLabel: 'Elem & HS Bldg.',
    name: 'Elementary & High School / Doña Patricia Santos Bldg.',
    filterGroup: 'Other Buildings',
    street: 'Dalupan St. cor. Jaimedelarosa St.',
    badgePos: { x: 266, y: 102 },
    labelPos: { x: 196, y: 98, anchor: 'end' },
    rooms: [
      'Principal Office',
      'Gymnasium',
      'UM Chapel',
      'Music Room',
      'Reception Room',
    ],
  },
  {
    id: 4,
    shortLabel: 'ILS / VDS (ABE)',
    name: 'International Language School / VDS (ABE) Bldg.',
    filterGroup: 'ABE Building',
    street: 'De Los Santos St. (North Wing)',
    badgePos: { x: 374, y: 104 },
    labelPos: { x: 432, y: 104, anchor: 'start' },
    rooms: [
      'Computer Science & IT',
      'College of Law',
      'Japanology Department',
      'UM VDS Hotel',
      'UM VDS Hotel Kitchen Lab',
      'Simulation Room',
    ],
  },
  {
    id: 5,
    shortLabel: 'Ramona Bldg.',
    name: 'Ramona De Los Santos Building',
    filterGroup: 'Other Buildings',
    street: 'De Los Santos St. south of San Anton St.',
    badgePos: { x: 444, y: 300 },
    labelPos: { x: 504, y: 298, anchor: 'start' },
    rooms: [
      'Acatour Cafe & Restaurant',
      'Botanical Garden',
      'HM Simulation Room',
    ],
  },
]

const MIN_ZOOM = 1
const MAX_ZOOM = 2.4

export default function CampusMap({ activeFilter, onSelectFilter, onOpenOriginal }) {
  const [selectedId, setSelectedId] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const dragRef = useRef(null)

  const clampPan = (nx, ny, z) => {
    const maxX = ((z - 1) * 340) / z
    const maxY = ((z - 1) * 255) / z
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    }
  }

  const updateZoom = (next) => {
    const z = Math.round(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next)) * 100) / 100
    setZoom(z)
    setPan((p) => (z === 1 ? { x: 0, y: 0 } : clampPan(p.x, p.y, z)))
  }

  const onPointerDown = (e) => {
    if (zoom <= 1 || e.target.closest('[role="button"], .cmap-pin-group')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }
  }

  const onPointerMove = (e) => {
    if (!dragRef.current) return
    const dx = (e.clientX - dragRef.current.x) / zoom
    const dy = (e.clientY - dragRef.current.y) / zoom
    setPan(clampPan(dragRef.current.px + dx, dragRef.current.py + dy, zoom))
  }

  const onPointerUp = () => {
    dragRef.current = null
  }

  const pickBuilding = (b) => {
    setSelectedId(b.id)
  }

  const onKeyPick = (e, b) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pickBuilding(b)
    }
  }

  return (
    <section className="cmap-shell" aria-label="The University of Manila Map">
      <div className="cmap-stage">
        <div className="cmap-stage-head">
          <h2>The University of Manila Map</h2>
          <div className="cmap-tools" role="group" aria-label="Map zoom controls">
            <button
              type="button"
              className="cmap-tool-btn"
              onClick={() => updateZoom(zoom - 0.35)}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              title="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              className="cmap-tool-pct"
              onClick={() => updateZoom(1)}
              aria-label="Reset map zoom"
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="cmap-tool-btn"
              onClick={() => updateZoom(zoom + 0.35)}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              title="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              className="cmap-tool-btn is-expand"
              onClick={onOpenOriginal}
              aria-label="Open original print map"
              title="Open original print map"
            >
              <Icon name="expand" size={14} />
            </button>
          </div>
        </div>

        <div
          className={`cmap-svg-wrap${zoom > 1 ? ' is-zoomed' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={() => updateZoom(zoom > 1 ? 1 : 1.7)}
        >
          <svg
            viewBox="0 0 680 510"
            className="cmap-svg"
            role="img"
            aria-label="Map of the University of Manila showing all five campus buildings along De Los Santos, Gastambide, Dalupan, San Anton, Jaimedelarosa, and Legarda streets"
          >
            <defs>
              <pattern id="cmap-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(13,59,42,0.045)" strokeWidth="1" />
              </pattern>
              <clipPath id="cmap-seal-clip">
                <circle cx="622" cy="54" r="34" />
              </clipPath>
            </defs>

            {/* Parchment base */}
            <rect width="680" height="510" fill="#f5f3ec" rx="12" />
            <rect width="680" height="510" fill="url(#cmap-grid)" rx="12" />

            {/* Zoomable & Pannable Campus Layer */}
            <g
              className="cmap-viewport"
              transform={`translate(340 255) scale(${zoom}) translate(${-340 + pan.x} ${-255 + pan.y})`}
            >
              {/* Streets — clean non-overlapping corridors */}
              <g stroke="#d4dce1" strokeLinecap="square" fill="none">
                {/* Jaimedelarosa St. (top) */}
                <path d="M 164 42 L 480 28" strokeWidth="14" />
                {/* Dalupan / Gastambide St. (west north-south corridor) */}
                <path d="M 196 36 L 358 480" strokeWidth="15" />
                {/* De Los Santos St. (central campus corridor, strictly parallel +112px east) */}
                <path d="M 308 32 L 470 476" strokeWidth="15" />
                {/* San Anton St. (east-west cross street) */}
                <path d="M 276 266 L 520 226" strokeWidth="14" />
                {/* Legarda St. (bottom diagonal avenue) */}
                <path d="M 328 498 L 598 390" strokeWidth="22" />
              </g>

              {/* Dashed street centerlines */}
              <g stroke="#ffffff" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.72" fill="none">
                <path d="M 164 42 L 480 28" />
                <path d="M 196 36 L 358 480" />
                <path d="M 308 32 L 470 476" />
                <path d="M 276 266 L 520 226" />
                <path d="M 328 498 L 598 390" />
              </g>

              {/* Surrounding neutral city blocks — all strictly set back >= 8px from every road curb */}
              <g fill="#d1cfc6" opacity="0.82">
                {/* West-central column filler blocks */}
                <polygon points="216,54 242,53 250,76 224,78" />
                <polygon points="227,86 253,84 261,108 235,110" />
                <polygon points="256,154 328,144 337,170 265,180" />
                <polygon points="296,278 366,266 394,344 324,356" />
                <polygon points="329,366 398,354 414,400 345,412" />
                <polygon points="349,422 418,410 434,452 365,464" />
                {/* East column filler blocks */}
                <polygon points="330,48 378,45 388,74 340,77" />
                <polygon points="359,134 414,126 428,166 373,174" />
                <polygon points="378,184 432,176 444,212 390,220" />
                <polygon points="402,254 456,245 464,268 410,277" />
                <polygon points="429,330 484,320 491,341 436,351" />
                {/* South of Legarda */}
                <polygon points="462,462 518,440 530,468 474,490" />
              </g>

              {/* 5 Interactive University of Manila Buildings — mathematically clear of every street */}
              {/* Bldg 3: Elementary & High School / Doña Patricia Santos Memorial Bldg. */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Select Building 3: Elementary and High School Building"
                aria-pressed={selectedId === 3}
                className={`cmap-bldg${selectedId === 3 ? ' is-selected' : ''}`}
                onClick={() => pickBuilding(CAMPUS_BUILDINGS[2])}
                onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[2])}
              >
                <polygon points="254,53 295,51 324,132 252,143 243,118 273,113" />
              </g>

              {/* Bldg 4: International Language School / Virgilio Delos Santos (ABE) Bldg. */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Select Building 4: International Language School / ABE Building"
                aria-pressed={selectedId === 4}
                className={`cmap-bldg${selectedId === 4 ? ' is-selected' : ''}`}
                onClick={() => pickBuilding(CAMPUS_BUILDINGS[3])}
                onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[3])}
              >
                <polygon points="343,88 398,80 410,116 355,124" />
              </g>

              {/* Bldg 2: Noli-Fili Building (strictly north of San Anton St., east of Gastambide, west of De Los Santos) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Select Building 2: Noli-Fili Building"
                aria-pressed={selectedId === 2}
                className={`cmap-bldg${selectedId === 2 ? ' is-selected' : ''}`}
                onClick={() => pickBuilding(CAMPUS_BUILDINGS[1])}
                onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[1])}
              >
                <polygon points="270,192 342,181 360,234 288,246" />
              </g>

              {/* Bldg 5: Ramona De Los Santos Building (strictly east of De Los Santos, south of San Anton) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Select Building 5: Ramona De Los Santos Building"
                aria-pressed={selectedId === 5}
                className={`cmap-bldg${selectedId === 5 ? ' is-selected' : ''}`}
                onClick={() => pickBuilding(CAMPUS_BUILDINGS[4])}
                onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[4])}
              >
                <polygon points="414,286 472,276 483,310 425,320" />
                <polygon points="442,290 462,286 467,301 447,305" fill="#f5f3ec" opacity="0.88" />
              </g>

              {/* Bldg 1: Main & Annex Building (strictly east of De Los Santos, north of Legarda St.) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Select Building 1: Main and Annex Building"
                aria-pressed={selectedId === 1}
                className={`cmap-bldg${selectedId === 1 ? ' is-selected' : ''}`}
                onClick={() => pickBuilding(CAMPUS_BUILDINGS[0])}
                onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[0])}
              >
                <polygon points="440,360 490,350 512,406 462,426" />
                {/* Inner quadrangle court */}
                <polygon points="462,374 484,369 494,394 472,401" fill="#e8f0ea" opacity="0.52" />
              </g>

              {/* Street labels — cleanly centered along roads */}
              <g className="cmap-street-labels">
                <text x="322" y="21" textAnchor="middle">JAIMEDELAROSA ST.</text>
                <text x="210" y="102" transform="rotate(70 210 102)" textAnchor="middle">DALUPAN ST.</text>
                <text x="264" y="246" transform="rotate(70 264 246)" textAnchor="middle">GASTAMBIDE ST.</text>
                <text x="320" y="400" transform="rotate(70 320 400)" textAnchor="middle">GASTAMBIDE ST.</text>
                <text x="348" y="140" transform="rotate(70 348 140)" textAnchor="middle">DE LOS SANTOS ST.</text>
                <text x="415" y="340" transform="rotate(70 415 340)" textAnchor="middle">DE LOS SANTOS ST.</text>
                <text x="336" y="261" transform="rotate(-9.5 336 261)" textAnchor="middle">SAN ANTON ST.</text>
                <text x="478" y="238" transform="rotate(-9.5 478 238)" textAnchor="middle">SAN ANTON ST.</text>
                <text x="454" y="452" transform="rotate(-22 454 452)" textAnchor="middle">LEGARDA ST.</text>
              </g>

              {/* Landmarks */}
              <g className="cmap-landmark" aria-hidden="true">
                {/* Mary Chiles General Hospital */}
                <circle cx="72" cy="186" r="11" fill="#b83b32" />
                <rect x="69.5" y="180" width="5" height="12" fill="#fff" rx="1" />
                <rect x="66" y="183.5" width="12" height="5" fill="#fff" rx="1" />
                <text x="72" y="212" textAnchor="middle" className="cmap-lm-title">MARY CHILES</text>
                <text x="72" y="225" textAnchor="middle" className="cmap-lm-sub">GENERAL HOSPITAL</text>

                {/* LRT-2 Legarda Station */}
                <rect x="572" y="432" width="26" height="24" rx="6" fill="#0d3b2a" />
                <rect x="578" y="437" width="14" height="9" rx="2" fill="#e2b94a" />
                <circle cx="581" cy="451" r="2" fill="#fff" />
                <circle cx="589" cy="451" r="2" fill="#fff" />
                <text x="585" y="472" textAnchor="middle" className="cmap-lm-title">LRT-2 LEGARDA</text>
                <text x="585" y="485" textAnchor="middle" className="cmap-lm-sub">STATION</text>
              </g>

              {/* Building numbered pins & readable callout pills */}
              {CAMPUS_BUILDINGS.map((b) => {
                const isSel = selectedId === b.id
                const lx = b.labelPos.x
                const ly = b.labelPos.y
                const isEnd = b.labelPos.anchor === 'end'
                return (
                  <g
                    key={b.id}
                    className={`cmap-pin-group${isSel ? ' is-selected' : ''}`}
                    onClick={() => pickBuilding(b)}
                    style={{ cursor: 'pointer' }}
                  >
                    <line
                      x1={b.badgePos.x}
                      y1={b.badgePos.y}
                      x2={isEnd ? lx + 4 : lx - 4}
                      y2={ly}
                      stroke={isSel ? '#b88a1e' : '#0d3b2a'}
                      strokeWidth={isSel ? 2 : 1.2}
                      strokeDasharray={isSel ? undefined : '2 2'}
                    />
                    {isSel && <circle cx={b.badgePos.x} cy={b.badgePos.y} r="17" fill="rgba(226,185,74,0.34)" />}
                    <circle
                      cx={b.badgePos.x}
                      cy={b.badgePos.y}
                      r="12"
                      fill={isSel ? '#e2b94a' : '#0d3b2a'}
                      stroke="#ffffff"
                      strokeWidth="2.2"
                    />
                    <text
                      x={b.badgePos.x}
                      y={b.badgePos.y + 4}
                      textAnchor="middle"
                      className={`cmap-pin-num${isSel ? ' is-selected' : ''}`}
                    >
                      {b.id}
                    </text>

                    <g transform={`translate(${isEnd ? lx - 104 : lx}, ${ly - 13})`}>
                      <rect
                        width="104"
                        height="26"
                        rx="6"
                        fill={isSel ? '#0d3b2a' : '#ffffff'}
                        stroke={isSel ? '#e2b94a' : '#c8cec4'}
                        strokeWidth={isSel ? 1.6 : 1}
                      />
                      <text
                        x="52"
                        y="17"
                        textAnchor="middle"
                        className={`cmap-pin-label${isSel ? ' is-selected' : ''}`}
                      >
                        {b.shortLabel}
                      </text>
                    </g>
                  </g>
                )
              })}
            </g>

            {/* Fixed HUD Overlay: Official UM Seal (top-right) & Compass Rose (bottom-left) */}
            <g aria-hidden="true">
              <circle cx="622" cy="54" r="36" fill="#ffffff" stroke="#d5d8cf" strokeWidth="1.5" />
              <image
                href={`${import.meta.env.BASE_URL}photos/seal.webp`}
                x="588"
                y="20"
                width="68"
                height="68"
                clipPath="url(#cmap-seal-clip)"
                preserveAspectRatio="xMidYMid meet"
              />

              <g transform="translate(46, 454)">
                <circle cx="0" cy="0" r="18" fill="#ffffff" stroke="#d0d4cc" strokeWidth="1.2" />
                <polygon points="0,-11 3.6,0 0,-2.5 -3.6,0" fill="#0d3b2a" />
                <polygon points="0,11 3.6,0 0,2.5 -3.6,0" fill="#b88a1e" opacity="0.55" />
                <text x="0" y="-22" textAnchor="middle" className="cmap-compass-n">N</text>
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Redesigned Right Panel: Clean Archival Building Index Accordion */}
      <aside className="cmap-index" aria-label="Campus buildings directory">
        <ol className="cmap-index-list">
          {CAMPUS_BUILDINGS.map((b) => {
            const isOpen = selectedId === b.id
            const isFiltered = activeFilter === b.filterGroup
            return (
              <li className={`cmap-index-item${isOpen ? ' is-open' : ''}`} key={b.id}>
                <button
                  type="button"
                  className="cmap-index-trigger"
                  aria-expanded={isOpen}
                  onClick={() => pickBuilding(b)}
                >
                  <span className="cmap-index-badge">{b.id}</span>
                  <span className="cmap-index-title">
                    <strong>{b.name}</strong>
                    <small>{b.street}</small>
                  </span>
                  <span className="cmap-index-chev" aria-hidden="true">
                    <Icon name={isOpen ? 'down' : 'right'} size={15} />
                  </span>
                </button>

                {isOpen && (
                  <div className="cmap-index-body">
                    <ul className="cmap-index-rooms">
                      {b.rooms.map((room) => (
                        <li key={room}>{room}</li>
                      ))}
                    </ul>
                    <div className="cmap-index-foot">
                      {isFiltered ? (
                        <button
                          type="button"
                          className="cmap-index-filter is-active"
                          onClick={() => onSelectFilter('All Buildings')}
                        >
                          Showing {b.filterGroup} · Show All
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="cmap-index-filter"
                          onClick={() => onSelectFilter(b.filterGroup)}
                        >
                          Filter offices in {b.filterGroup} <Icon size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </aside>
    </section>
  )
}
