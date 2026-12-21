export default function VisionMission({ vision, mission, name = '', tone = 'light' }) {
  return (
    <div className={`vm-grid vm-${tone}`}>
      <article className="vm-card">
        <span className="vm-card-label">{name ? `${name} Vision` : 'Vision'}</span>
        <p>{vision}</p>
      </article>
      <article className="vm-card">
        <span className="vm-card-label">{name ? `${name} Mission` : 'Mission'}</span>
        <p>{mission}</p>
      </article>
    </div>
  )
}
