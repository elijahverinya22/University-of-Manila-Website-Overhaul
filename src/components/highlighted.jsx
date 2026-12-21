export function highlighted(text, phrases, dark = false) {
  const out = []
  let rest = text
  phrases.forEach((ph, i) => {
    const at = rest.indexOf(ph)
    if (at < 0) return
    out.push(rest.slice(0, at), <span key={i} className={`hl${dark ? ' on-dark' : ''}`} data-t={dark ? ph : undefined}>{ph}</span>)
    rest = rest.slice(at + ph.length)
  })
  out.push(rest)
  return out
}
