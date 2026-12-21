export default function FocusList({ items, tone = 'light', ordered = false }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={`fl fl-${tone}${ordered ? ' is-ordered' : ''}`}>
      {items.map((it, i) => (
        <li key={i}>
          {ordered && (
            <span className="fl-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          )}
          <div className="fl-body">
            {it.meta && <span className="fl-meta">{it.meta}</span>}
            <p>{it.text}</p>
          </div>
        </li>
      ))}
    </Tag>
  )
}
