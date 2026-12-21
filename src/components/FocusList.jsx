export default function FocusList({ items, tone = 'light', ordered = false }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={`fl fl-${tone}`}>
      {items.map((it, i) => (
        <li key={i} tabIndex={0}>
          {it.meta && <span className="fl-meta">{it.meta}</span>}
          <p>{it.text}</p>
        </li>
      ))}
    </Tag>
  )
}
