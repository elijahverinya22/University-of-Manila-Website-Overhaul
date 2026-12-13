import { useEffect, useState } from 'react'
import { seal } from '../data/content.js'

const links = [
  { href: '#story', label: 'Our Story' },
  { href: '#ideals', label: 'Ideals' },
  { href: '#campus', label: 'Campus' },
  { href: '#programs', label: 'Programs' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#events', label: 'Events' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="wordmark" aria-label="University of Manila, home">
          <img className="wordmark-seal" src={seal} alt="" width="44" height="44" />
          <span className="wordmark-text">
            <strong>University of Manila</strong>
            <em>Est. 1913</em>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="primary-nav" className={`primary-nav${open ? ' is-open' : ''}`} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#admissions" className="btn btn-solid nav-cta" onClick={() => setOpen(false)}>Apply Now</a>
        </nav>
      </div>
    </header>
  )
}
