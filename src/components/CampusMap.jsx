import { useRef, useState } from 'react'
import { Icon } from './UI.jsx'

const CAMPUS_BUILDINGS = [
  {
    id: 1,
    shortLabel: 'Main & Annex',
    name: '1. Main & Annex Building',
    filterGroup: 'Annex Building',
    street: 'De Los Santos St. cor. Legarda St.',
    badgePos: { x: 718, y: 400 },
    labelPos: { x: 778, y: 388, anchor: 'start' },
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
    name: '2. Noli-Fili Building',
    filterGroup: 'Noli-Fili Building',
    street: 'Gastambide St. cor. San Anton St.',
    badgePos: { x: 556, y: 226 },
    labelPos: { x: 492, y: 226, anchor: 'end' },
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
    name: '3. Elem & High School / Doña Patricia Santos',
    filterGroup: 'Other Buildings',
    street: 'Dalupan St. cor. Jaimedelarosa St.',
    badgePos: { x: 516, y: 112 },
    labelPos: { x: 446, y: 108, anchor: 'end' },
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
    name: '4. Int’l Language School / VDS (ABE) Bldg.',
    filterGroup: 'ABE Building',
    street: 'De Los Santos St. (North Wing)',
    badgePos: { x: 624, y: 114 },
    labelPos: { x: 682, y: 114, anchor: 'start' },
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
    name: '5. Ramona De Los Santos Building',
    filterGroup: 'Other Buildings',
    street: 'De Los Santos St. south of San Anton St.',
    badgePos: { x: 694, y: 312 },
    labelPos: { x: 754, y: 310, anchor: 'start' },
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

  const active = CAMPUS_BUILDINGS.find((b) => b.id === selectedId) || CAMPUS_BUILDINGS[0]
  const isFiltered = activeFilter === active.filterGroup

  const clampPan = (nx, ny, z) => {
    const maxX = ((z - 1) * 480) / z
    const maxY = ((z - 1) * 270) / z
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
    if (zoom <= 1 || e.target.closest('[role="button"], .cmap-pin-group, .cmap-corner-card')) return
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
    <section className="cmap-unified" aria-label="The University of Manila Map">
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
        className={`cmap-canvas${zoom > 1 ? ' is-zoomed' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={(e) => {
          if (e.target.closest('.cmap-corner-card')) return
          updateZoom(zoom > 1 ? 1 : 1.7)
        }}
      >
        <svg
          viewBox="0 0 960 540"
          className="cmap-svg"
          role="img"
          aria-label="Map of the University of Manila showing all five campus buildings along De Los Santos, Gastambide, Dalupan, San Anton, Jaimedelarosa, and Legarda streets"
        >
          <defs>
            <pattern id="cmap-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(13,59,42,0.045)" strokeWidth="1" />
            </pattern>
            <clipPath id="cmap-seal-clip">
              <circle cx="898" cy="56" r="36" />
            </clipPath>
          </defs>

          <rect width="960" height="540" fill="#f5f3ec" rx="12" />
          <rect width="960" height="540" fill="url(#cmap-grid)" rx="12" />

          {/* Zoomable & Pannable Campus Map Layer (centered cleanly on the right 65% of the wide canvas) */}
          <g
            className="cmap-viewport"
            transform={`translate(620 270) scale(${zoom}) translate(${-620 + pan.x} ${-270 + pan.y})`}
          >
            {/* Streets — clean parallel corridors (+250px x-offset into wide canvas) */}
            <g stroke="#d4dce1" strokeLinecap="square" fill="none">
              {/* Jaimedelarosa St. (top) */}
              <path d="M 414 52 L 730 38" strokeWidth="14" />
              {/* Dalupan / Gastambide St. (west corridor) */}
              <path d="M 446 46 L 608 494" strokeWidth="15" />
              {/* De Los Santos St. (central campus corridor, strictly parallel +112px east) */}
              <path d="M 558 42 L 720 490" strokeWidth="15" />
              {/* San Anton St. (east-west cross street) */}
              <path d="M 526 278 L 770 238" strokeWidth="14" />
              {/* Legarda St. (bottom diagonal avenue) */}
              <path d="M 578 512 L 856 402" strokeWidth="22" />
            </g>

            {/* Street dashed centerlines */}
            <g stroke="#ffffff" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.72" fill="none">
              <path d="M 414 52 L 730 38" />
              <path d="M 446 46 L 608 494" />
              <path d="M 558 42 L 720 490" />
              <path d="M 526 278 L 770 238" />
              <path d="M 578 512 L 856 402" />
            </g>

            {/* Surrounding neutral city blocks — all strictly clear of every street curb */}
            <g fill="#d1cfc6" opacity="0.82">
              <polygon points="466,64 492,63 500,86 474,88" />
              <polygon points="477,96 503,94 511,118 485,120" />
              <polygon points="506,164 578,154 587,180 515,190" />
              <polygon points="546,290 616,278 644,356 574,368" />
              <polygon points="579,378 648,366 664,412 595,424" />
              <polygon points="599,434 668,422 684,466 615,478" />
              <polygon points="580,58 628,55 638,84 590,87" />
              <polygon points="609,144 664,136 678,176 623,184" />
              <polygon points="628,194 682,186 694,222 640,230" />
              <polygon points="652,266 706,257 714,280 660,289" />
              <polygon points="679,342 734,332 741,353 686,363" />
              <polygon points="712,474 768,452 780,480 724,502" />
            </g>

            {/* 5 Interactive University of Manila Buildings — zero street overlap */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 3: Elementary and High School Building"
              aria-pressed={selectedId === 3}
              className={`cmap-bldg${selectedId === 3 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[2])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[2])}
            >
              <polygon points="504,63 545,61 574,142 502,153 493,128 523,123" />
            </g>

            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 4: International Language School / ABE Building"
              aria-pressed={selectedId === 4}
              className={`cmap-bldg${selectedId === 4 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[3])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[3])}
            >
              <polygon points="593,98 648,90 660,126 605,134" />
            </g>

            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 2: Noli-Fili Building"
              aria-pressed={selectedId === 2}
              className={`cmap-bldg${selectedId === 2 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[1])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[1])}
            >
              <polygon points="520,202 592,191 610,246 538,258" />
            </g>

            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 5: Ramona De Los Santos Building"
              aria-pressed={selectedId === 5}
              className={`cmap-bldg${selectedId === 5 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[4])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[4])}
            >
              <polygon points="664,298 722,288 733,322 675,332" />
              <polygon points="692,302 712,298 717,313 697,317" fill="#f5f3ec" opacity="0.88" />
            </g>

            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 1: Main and Annex Building"
              aria-pressed={selectedId === 1}
              className={`cmap-bldg${selectedId === 1 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[0])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[0])}
            >
              <polygon points="690,372 740,362 762,418 712,438" />
              <polygon points="712,386 734,381 744,406 722,413" fill="#e8f0ea" opacity="0.52" />
            </g>

            {/* Street labels */}
            <g className="cmap-street-labels">
              <text x="572" y="31" textAnchor="middle">JAIMEDELAROSA ST.</text>
              <text x="460" y="112" transform="rotate(70 460 112)" textAnchor="middle">DALUPAN ST.</text>
              <text x="514" y="256" transform="rotate(70 514 256)" textAnchor="middle">GASTAMBIDE ST.</text>
              <text x="570" y="410" transform="rotate(70 570 410)" textAnchor="middle">GASTAMBIDE ST.</text>
              <text x="598" y="150" transform="rotate(70 598 150)" textAnchor="middle">DE LOS SANTOS ST.</text>
              <text x="665" y="352" transform="rotate(70 665 352)" textAnchor="middle">DE LOS SANTOS ST.</text>
              <text x="586" y="273" transform="rotate(-9.5 586 273)" textAnchor="middle">SAN ANTON ST.</text>
              <text x="728" y="250" transform="rotate(-9.5 728 250)" textAnchor="middle">SAN ANTON ST.</text>
              <text x="704" y="464" transform="rotate(-22 704 464)" textAnchor="middle">LEGARDA ST.</text>
            </g>

            {/* Landmarks */}
            <g className="cmap-landmark" aria-hidden="true">
              {/* Mary Chiles General Hospital */}
              <circle cx="436" cy="296" r="11" fill="#b83b32" />
              <rect x="433.5" y="290" width="5" height="12" fill="#fff" rx="1" />
              <rect x="430" y="293.5" width="12" height="5" fill="#fff" rx="1" />
              <text x="436" y="322" textAnchor="middle" className="cmap-lm-title">MARY CHILES</text>
              <text x="436" y="335" textAnchor="middle" className="cmap-lm-sub">GENERAL HOSPITAL</text>

              {/* LRT-2 Legarda Station — Actual Train Front Icon with Pantograph & Rails */}
              <g transform="translate(836, 444)">
                {/* Overhead catenary & pantograph */}
                <line x1="-14" y1="-22" x2="14" y2="-22" stroke="#0d3b2a" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M -6 -16 L 0 -22 L 6 -16 L 0 -12 Z" fill="none" stroke="#0d3b2a" strokeWidth="1.6" strokeLinejoin="round" />
                {/* Train carriage body */}
                <rect x="-15" y="-12" width="30" height="29" rx="7" fill="#0d3b2a" />
                {/* Destination LED bar */}
                <rect x="-8" y="-9.5" width="16" height="3" rx="1.5" fill="#e2b94a" />
                {/* Wide panoramic windshield */}
                <rect x="-11" y="-4.5" width="22" height="11" rx="2.5" fill="#faf9f6" />
                <line x1="0" y1="-4.5" x2="0" y2="6.5" stroke="#0d3b2a" strokeWidth="1.2" />
                {/* Headlights */}
                <circle cx="-8.5" cy="11.5" r="2.3" fill="#e2b94a" />
                <circle cx="8.5" cy="11.5" r="2.3" fill="#e2b94a" />
                {/* Front coupler grille */}
                <line x1="-3.5" y1="11.5" x2="3.5" y2="11.5" stroke="#faf9f6" strokeWidth="1.5" strokeLinecap="round" />
                {/* Perspective train tracks & ties */}
                <line x1="-9" y1="17" x2="-15" y2="26" stroke="#0d3b2a" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="9" y1="17" x2="15" y2="26" stroke="#0d3b2a" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="-11" y1="20.5" x2="11" y2="20.5" stroke="#0d3b2a" strokeWidth="1.6" />
                <line x1="-13.5" y1="24" x2="13.5" y2="24" stroke="#0d3b2a" strokeWidth="1.6" />
              </g>
              <text x="836" y="486" textAnchor="middle" className="cmap-lm-title">LRT-2 LEGARDA</text>
              <text x="836" y="499" textAnchor="middle" className="cmap-lm-sub">STATION</text>
            </g>

            {/* Building pins + callout name pills */}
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

                  <g transform={`translate(${isEnd ? lx - 106 : lx}, ${ly - 13})`}>
                    <rect
                      width="106"
                      height="26"
                      rx="6"
                      fill={isSel ? '#0d3b2a' : '#ffffff'}
                      stroke={isSel ? '#e2b94a' : '#c8cec4'}
                      strokeWidth={isSel ? 1.6 : 1}
                    />
                    <text
                      x="53"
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

          {/* Fixed HUD: UM Seal (top-right) & Compass Rose (bottom-right) */}
          <g aria-hidden="true">
            <circle cx="898" cy="56" r="38" fill="#ffffff" stroke="#d5d8cf" strokeWidth="1.5" />
            <image
              href={`${import.meta.env.BASE_URL}photos/seal.webp`}
              x="862"
              y="20"
              width="72"
              height="72"
              clipPath="url(#cmap-seal-clip)"
              preserveAspectRatio="xMidYMid meet"
            />

            <g transform="translate(914, 496)">
              <circle cx="0" cy="0" r="18" fill="#ffffff" stroke="#d0d4cc" strokeWidth="1.2" />
              <polygon points="0,-11 3.6,0 0,-2.5 -3.6,0" fill="#0d3b2a" />
              <polygon points="0,11 3.6,0 0,2.5 -3.6,0" fill="#b88a1e" opacity="0.55" />
              <text x="0" y="-22" textAnchor="middle" className="cmap-compass-n">N</text>
            </g>
          </g>
        </svg>

        {/* Integrated Corner Legend Overlay Inside the Left Side of the Map */}
        <aside className="cmap-corner-card" aria-label="Building directory legend">
          <div className="cmap-corner-pills" role="tablist" aria-label="Choose building">
            {CAMPUS_BUILDINGS.map((b) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={selectedId === b.id}
                className={`cmap-corner-pill${selectedId === b.id ? ' is-active' : ''}`}
                onClick={() => pickBuilding(b)}
              >
                {b.id}
              </button>
            ))}
          </div>

          <div className="cmap-corner-head">
            <h3>{active.name}</h3>
            <span className="cmap-corner-street">
              <Icon name="pin" size={13} />
              {active.street}
            </span>
          </div>

          <ul className="cmap-corner-rooms">
            {active.rooms.map((room) => (
              <li key={room}>{room}</li>
            ))}
          </ul>

          <div className="cmap-corner-foot">
            {isFiltered ? (
              <button
                type="button"
                className="cmap-corner-filter is-active"
                onClick={() => onSelectFilter('All Buildings')}
              >
                Showing {active.filterGroup} · Show All
              </button>
            ) : (
              <button
                type="button"
                className="cmap-corner-filter"
                onClick={() => onSelectFilter(active.filterGroup)}
              >
                Filter directory: {active.filterGroup} <Icon size={13} />
              </button>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
