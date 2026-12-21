import { useState } from 'react'
import { Icon } from './UI.jsx'

const CAMPUS_BUILDINGS = [
  {
    id: 1,
    shortLabel: 'Main & Annex',
    name: '1. Main & Annex Building',
    filterGroup: 'Annex Building',
    street: 'De Los Santos St. near Legarda St.',
    badgePos: { x: 432, y: 392 },
    labelPos: { x: 494, y: 386, anchor: 'start' },
    rooms: [
      'Accounting Department',
      'Admissions Office',
      'Alumni Office',
      'Biological & Zoological Museum',
      'Central Library',
      'Chemistry & Computer Laboratories',
      'Crime Laboratory Center & Crime Scene Room',
      'Drawing Room & Engineering Library',
      'Faculty Library & Law Library',
      'Medical & Dental Clinic',
      'Moot Court & Speech Laboratory',
      'Office of the Chairman, President & VP for Finance',
      'Quadrangle & Quality Assurance Office',
      'Registrar Office / Records Department',
      'Science Resource Center',
    ],
  },
  {
    id: 2,
    shortLabel: 'Noli-Fili Bldg.',
    name: '2. Noli-Fili Building',
    filterGroup: 'Noli-Fili Building',
    street: 'Gastambide St. cor. San Anton St.',
    badgePos: { x: 311, y: 205 },
    labelPos: { x: 256, y: 206, anchor: 'end' },
    rooms: [
      'Auditorium & Conference Room',
      'Center for Institutional & Social Responsibilities',
      'CPA Review Room',
      'Director for Research Development',
      'Dr. Mariano V. Delos Santos Museum',
      'Faculty Room & Reception Room',
      'Graduate School & Research Center',
      'Guidance Office',
      'HM Kitchen Laboratory',
      'HM, Criminology, Education & Business Library',
      'Office of the SVP & Chief Academic Officer',
      'Physics, Soil Mechanics & Fluid Mechanics Labs',
      'Student Affairs & Student Council Room',
    ],
  },
  {
    id: 3,
    shortLabel: 'Elem & HS Bldg.',
    name: '3. Elementary & High School / Doña Patricia Santos Memorial Bldg.',
    filterGroup: 'Other Buildings',
    street: 'Dalupan St. cor. Jaimedelarosa St.',
    badgePos: { x: 280, y: 92 },
    labelPos: { x: 230, y: 88, anchor: 'end' },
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
    name: '4. International Language School / Virgilio Delos Santos (ABE) Bldg.',
    filterGroup: 'ABE Building',
    street: 'De Los Santos St. (North Wing)',
    badgePos: { x: 363, y: 100 },
    labelPos: { x: 410, y: 96, anchor: 'start' },
    rooms: [
      'Computer Science & Information Technology',
      'College of Law',
      'Japanology Department',
      'UM VDS Hotel',
      'UM VDS Hotel Kitchen Laboratory',
      'Simulation Room',
    ],
  },
  {
    id: 5,
    shortLabel: 'Ramona Bldg.',
    name: '5. Ramona De Los Santos Building',
    filterGroup: 'Other Buildings',
    street: 'De Los Santos St. south of San Anton St.',
    badgePos: { x: 403, y: 306 },
    labelPos: { x: 462, y: 304, anchor: 'start' },
    rooms: [
      'Acatour Cafe & Restaurant',
      'Botanical Garden',
      'HM Simulation Room',
    ],
  },
]

export default function CampusMap({ activeFilter, onSelectFilter, onOpenOriginal }) {
  const [selectedId, setSelectedId] = useState(1)
  const active = CAMPUS_BUILDINGS.find((b) => b.id === selectedId) || CAMPUS_BUILDINGS[0]

  const pickBuilding = (b) => {
    setSelectedId(b.id)
    if (onSelectFilter) onSelectFilter(b.filterGroup)
  }

  const onKeyPick = (e, b) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pickBuilding(b)
    }
  }

  return (
    <section className="cmap-shell" aria-label="Interactive University of Manila Campus Map">
      <div className="cmap-stage">
        <div className="cmap-stage-head">
          <div>
            <span className="cmap-kicker">Interactive Campus Map · Sampaloc, Manila</span>
            <h2>Explore the 5 University Buildings</h2>
          </div>
          <button type="button" className="cmap-orig-btn" onClick={onOpenOriginal}>
            <Icon name="expand" size={15} />
            <span>Official Print Map</span>
          </button>
        </div>

        <div className="cmap-svg-wrap">
          <svg
            viewBox="0 0 680 510"
            className="cmap-svg"
            role="img"
            aria-label="Schematic map of University of Manila campus showing five numbered buildings along De Los Santos, Gastambide, San Anton, Jaimedelarosa, and Legarda streets"
          >
            <defs>
              <pattern id="cmap-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(13,59,42,0.05)" strokeWidth="1" />
              </pattern>
            </defs>

            {/* Parchment base & subtle architectural grid */}
            <rect width="680" height="510" fill="#f5f3ec" rx="12" />
            <rect width="680" height="510" fill="url(#cmap-grid)" rx="12" />

            {/* Streets matching the official UM Campus Map */}
            <g className="cmap-streets" stroke="#d5dde2" strokeLinecap="square" fill="none">
              {/* Jaimedelarosa Street (top) */}
              <path d="M 176 42 L 456 26" strokeWidth="15" />
              {/* Dalupan / Gastambide St. (west corridor) */}
              <path d="M 206 38 L 368 470" strokeWidth="15" />
              {/* De Los Santos St. (central campus corridor) */}
              <path d="M 304 34 L 466 446" strokeWidth="15" />
              {/* San Anton St. (cross street) */}
              <path d="M 284 252 L 502 204" strokeWidth="14" />
              {/* Legarda St. (bottom diagonal avenue) */}
              <path d="M 326 498 L 574 374" strokeWidth="22" />
            </g>

            {/* Street centerlines for crisp architectural legibility */}
            <g stroke="#ffffff" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.7" fill="none">
              <path d="M 176 42 L 456 26" />
              <path d="M 206 38 L 368 470" />
              <path d="M 304 34 L 466 446" />
              <path d="M 284 252 L 502 204" />
              <path d="M 326 498 L 574 374" />
            </g>

            {/* Surrounding non-UM city blocks (warm neutral grey) */}
            <g fill="#cbc9c0" opacity="0.82">
              <polygon points="222,48 250,45 262,84 234,90" />
              <polygon points="239,96 268,90 276,118 247,124" />
              <polygon points="264,154 328,139 341,178 277,193" />
              <polygon points="319,40 347,36 364,86 336,92" />
              <polygon points="354,70 382,63 390,88 362,95" />
              <polygon points="352,130 398,119 415,172 369,183" />
              <polygon points="374,191 416,181 426,214 384,224" />
              <polygon points="390,238 438,227 447,256 399,267" />
              <polygon points="399,267 434,259 445,292 410,300" />
              <polygon points="301,264 352,252 384,344 333,356" />
              <polygon points="341,364 388,352 406,404 359,416" />
              <polygon points="364,424 410,412 426,456 380,468" />
              <polygon points="417,328 468,315 478,346 427,359" />
              <polygon points="462,434 514,412 526,442 474,464" />
            </g>

            {/* 5 Interactive University of Manila Buildings */}
            {/* Bldg 3 — Elementary & High School / Doña Patricia Santos Memorial Bldg. */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 3: Elementary and High School Building"
              aria-pressed={selectedId === 3}
              className={`cmap-bldg${selectedId === 3 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[2])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[2])}
            >
              <polygon points="264,44 294,40 326,133 255,149 247,124 277,117" />
            </g>

            {/* Bldg 4 — International Language School / Virgilio Delos Santos (ABE) Bldg. */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 4: International Language School / ABE Building"
              aria-pressed={selectedId === 4}
              className={`cmap-bldg${selectedId === 4 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[3])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[3])}
            >
              <polygon points="338,94 388,82 399,117 349,129" />
            </g>

            {/* Bldg 2 — Noli-Fili Building */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 2: Noli-Fili Building"
              aria-pressed={selectedId === 2}
              className={`cmap-bldg${selectedId === 2 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[1])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[1])}
            >
              <polygon points="278,195 344,180 364,238 298,253" />
            </g>

            {/* Bldg 5 — Ramona De Los Santos Building */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 5: Ramona De Los Santos Building"
              aria-pressed={selectedId === 5}
              className={`cmap-bldg${selectedId === 5 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[4])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[4])}
            >
              <polygon points="396,294 454,279 466,315 408,330" />
              <polygon points="424,296 446,290 451,305 429,311" fill="#f5f3ec" opacity="0.88" />
            </g>

            {/* Bldg 1 — Main & Annex Building */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Select Building 1: Main and Annex Building"
              aria-pressed={selectedId === 1}
              className={`cmap-bldg${selectedId === 1 ? ' is-selected' : ''}`}
              onClick={() => pickBuilding(CAMPUS_BUILDINGS[0])}
              onKeyDown={(e) => onKeyPick(e, CAMPUS_BUILDINGS[0])}
            >
              <polygon points="418,364 460,352 496,434 452,452" />
              {/* Quadrangle cutout */}
              <polygon points="445,380 467,373 479,402 457,409" fill="#e8f0ea" opacity="0.5" />
            </g>

            {/* Street labels */}
            <g className="cmap-street-labels">
              <text x="315" y="21" textAnchor="middle">JAIMEDELAROSA ST.</text>
              <text x="220" y="102" transform="rotate(69 220 102)" textAnchor="middle">DALUPAN ST.</text>
              <text x="272" y="236" transform="rotate(69 272 236)" textAnchor="middle">GASTAMBIDE ST.</text>
              <text x="328" y="384" transform="rotate(69 328 384)" textAnchor="middle">GASTAMBIDE ST.</text>
              <text x="348" y="138" transform="rotate(69 348 138)" textAnchor="middle">DE LOS SANTOS ST.</text>
              <text x="415" y="346" transform="rotate(69 415 346)" textAnchor="middle">DE LOS SANTOS ST.</text>
              <text x="336" y="246" transform="rotate(-12.5 336 246)" textAnchor="middle">SAN ANTON ST.</text>
              <text x="462" y="218" transform="rotate(-12.5 462 218)" textAnchor="middle">SAN ANTON ST.</text>
              <text x="458" y="446" transform="rotate(-26.5 458 446)" textAnchor="middle">LEGARDA ST.</text>
            </g>

            {/* Landmarks */}
            <g className="cmap-landmark" aria-hidden="true">
              {/* Mary Chiles General Hospital */}
              <circle cx="80" cy="182" r="11" fill="#b83b32" />
              <rect x="77.5" y="176" width="5" height="12" fill="#fff" rx="1" />
              <rect x="74" y="179.5" width="12" height="5" fill="#fff" rx="1" />
              <text x="80" y="208" textAnchor="middle" className="cmap-lm-title">MARY CHILES</text>
              <text x="80" y="221" textAnchor="middle" className="cmap-lm-sub">GENERAL HOSPITAL</text>

              {/* LRT-2 Legarda Station */}
              <rect x="546" y="424" width="26" height="24" rx="6" fill="#0d3b2a" />
              <rect x="552" y="429" width="14" height="9" rx="2" fill="#e2b94a" />
              <circle cx="555" cy="443" r="2" fill="#fff" />
              <circle cx="563" cy="443" r="2" fill="#fff" />
              <text x="559" y="464" textAnchor="middle" className="cmap-lm-title">LRT-2 LEGARDA</text>
              <text x="559" y="477" textAnchor="middle" className="cmap-lm-sub">STATION</text>

              {/* Compass Rose */}
              <g transform="translate(56, 446)">
                <circle cx="0" cy="0" r="20" fill="#fff" stroke="#d0d4cc" strokeWidth="1.2" />
                <polygon points="0,-13 4,0 0,-3 -4,0" fill="#0d3b2a" />
                <polygon points="0,13 4,0 0,3 -4,0" fill="#b88a1e" opacity="0.55" />
                <text x="0" y="-24" textAnchor="middle" className="cmap-compass-n">N</text>
              </g>
            </g>

            {/* Building numbered callout pins + on-map readable name pills */}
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
                  {/* Connector line from building badge to label */}
                  <line
                    x1={b.badgePos.x}
                    y1={b.badgePos.y}
                    x2={isEnd ? lx + 6 : lx - 6}
                    y2={ly}
                    stroke={isSel ? '#b88a1e' : '#0d3b2a'}
                    strokeWidth={isSel ? 2 : 1.2}
                    strokeDasharray={isSel ? undefined : '2 2'}
                  />
                  {/* Numbered badge */}
                  {isSel && <circle cx={b.badgePos.x} cy={b.badgePos.y} r="18" fill="rgba(226,185,74,0.34)" />}
                  <circle
                    cx={b.badgePos.x}
                    cy={b.badgePos.y}
                    r="12.5"
                    fill={isSel ? '#e2b94a' : '#0d3b2a'}
                    stroke="#ffffff"
                    strokeWidth="2.2"
                  />
                  <text
                    x={b.badgePos.x}
                    y={b.badgePos.y + 4.5}
                    textAnchor="middle"
                    className={`cmap-pin-num${isSel ? ' is-selected' : ''}`}
                  >
                    {b.id}
                  </text>

                  {/* Crisp building name pill */}
                  <g transform={`translate(${isEnd ? lx - 108 : lx}, ${ly - 13})`}>
                    <rect
                      width="108"
                      height="26"
                      rx="6"
                      fill={isSel ? '#0d3b2a' : '#ffffff'}
                      stroke={isSel ? '#e2b94a' : '#c8cec4'}
                      strokeWidth={isSel ? 1.6 : 1}
                    />
                    <text
                      x="54"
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
          </svg>
        </div>
      </div>

      {/* Building Inspector Legend Panel */}
      <aside className="cmap-panel" aria-live="polite">
        <div className="cmap-tabs" role="tablist" aria-label="Select campus building">
          {CAMPUS_BUILDINGS.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={selectedId === b.id}
              className={`cmap-tab${selectedId === b.id ? ' is-active' : ''}`}
              onClick={() => pickBuilding(b)}
            >
              <span>{b.id}</span>
              <small>{b.shortLabel}</small>
            </button>
          ))}
        </div>

        <div className="cmap-detail">
          <span className="cmap-detail-street">
            <Icon name="pin" size={14} />
            {active.street}
          </span>
          <h3>{active.name}</h3>
          <span className="cmap-detail-label">Offices &amp; Facilities Inside</span>
          <ul className="cmap-rooms">
            {active.rooms.map((room) => (
              <li key={room}>{room}</li>
            ))}
          </ul>
          <div className="cmap-detail-actions">
            {activeFilter === active.filterGroup ? (
              <button
                type="button"
                className="cmap-filter-btn is-active"
                onClick={() => onSelectFilter('All Buildings')}
              >
                Showing {active.filterGroup} · Show All
              </button>
            ) : (
              <button
                type="button"
                className="cmap-filter-btn"
                onClick={() => onSelectFilter(active.filterGroup)}
              >
                Filter directory to {active.filterGroup} <Icon size={14} />
              </button>
            )}
          </div>
        </div>
      </aside>
    </section>
  )
}
