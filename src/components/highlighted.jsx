// Wraps each phrase of `text` in a .hl span (first occurrence only, in reading
// order) for useScrollHighlight. Pass dark = true on a dark background: the
// letters then split at the edge of the gold bar, light where the bar has not
// reached and ink where it has (a copy of the phrase, clipped to the bar, is
// drawn over it; see .hl.on-dark in index.css).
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
