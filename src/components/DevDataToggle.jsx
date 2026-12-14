import { DATA_MODES, dataMode } from '../data/devFixtures.js'

const LABELS = { demo: 'Demo data', worst: 'Worst case', one: 'One item' }

// Dev-only chrome for switching fixtures. Not part of the design under test.
export default function DevDataToggle() {
  if (!import.meta.env.DEV) return null
  const pick = (mode) => {
    const url = new URL(location.href)
    if (mode === 'demo') url.searchParams.delete('data')
    else url.searchParams.set('data', mode)
    location.assign(url) // reload so module-level values pick up the fixture
  }
  return (
    <div style={{
      position: 'fixed', left: '50%', bottom: 16, transform: 'translateX(-50%)', zIndex: 999,
      display: 'flex', gap: 2, padding: 3, borderRadius: 999, background: '#d4d4d4',
      font: '500 12px system-ui, sans-serif',
    }}>
      {DATA_MODES.map((m) => (
        <button
          key={m}
          onClick={() => pick(m)}
          style={{
            border: 0, borderRadius: 999, padding: '6px 12px', cursor: 'pointer', color: '#111',
            background: m === dataMode ? '#fff' : 'transparent', font: 'inherit',
          }}
        >
          {LABELS[m]}
        </button>
      ))}
    </div>
  )
}
