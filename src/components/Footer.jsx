import { contact, university } from '../data/content.js'
import { useScrollHighlight } from '../hooks/useScrollHighlight.js'
import { highlighted } from './highlighted.jsx'

export default function Footer() {
  const closingRef = useScrollHighlight()
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`
  return (
    <footer id="contact" className="footer" aria-labelledby="contact-title">
      <p className="footer-big" ref={closingRef} aria-hidden="true">{highlighted(university.closingLine, ['to serve'], true)}</p>

      <div className="footer-grid">
        <div>
          <h2 id="contact-title" className="display small-display">Find us in<br />Sampaloc.</h2>
          <address>
            <p>{contact.address}</p>
            <p>
              {contact.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/[^\d+]/g, '')}`}>{p}</a>
              ))}
            </p>
            <p>
              {contact.mobiles.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
              ))}
            </p>
            <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p><a href={contact.facebook} target="_blank" rel="noreferrer">Facebook · UMOFFICIAL1913 ↗</a></p>
          </address>
        </div>
        <div className="map-frame">
          <iframe
            title="Map to the University of Manila"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="footer-base">
        <span>© {new Date().getFullYear()} University of Manila · {university.motto}</span>
        <span>Student redesign for an HCI class requirement, not the official UM website. Photos and content © University of Manila, from um.edu.ph.</span>
      </div>
    </footer>
  )
}
