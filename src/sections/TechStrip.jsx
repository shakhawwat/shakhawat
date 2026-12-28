import skills from '../data/skills.json'

export default function TechStrip() {
  const items = skills.flatMap((g) => g.items || [])
  if (!items.length) return null
  const row = (dup) => items.map((t) => <span key={(dup ? 'd' : '') + t} aria-hidden={dup || undefined} className={`glass-badge whitespace-nowrap !py-1.5 ${dup ? 'marquee-dup' : ''}`}>{t}</span>)
  return (
    <section aria-label="Technologies" className="py-6">
      <div className="container-site"><div className="marquee"><div className="marquee-track">{row(false)}{row(true)}</div></div></div>
    </section>
  )
}
