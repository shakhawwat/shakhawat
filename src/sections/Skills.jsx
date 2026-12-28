import { Database, DatabaseZap, Binary, Search, MessageSquareText, ScanEye, Layers, Webhook, Boxes, GitMerge, Truck, CreditCard, Plug, Code } from 'lucide-react'
import data from '../data/skills.json'
import { assetPath } from '../utils/assetPath'
import SectionTitle from '../components/SectionTitle'

// Fallback glyphs (names in skills.json `glyphs`) for technologies without a local logo.
const GLYPHS = { Database, DatabaseZap, Binary, Search, MessageSquareText, ScanEye, Layers, Webhook, Boxes, GitMerge, Truck, CreditCard, Plug }

export default function Skills() {
  const groups = [...data].sort((a, b) => a.order - b.order)
  const dark = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 70 }
  const toTiles = (g) => (g.items || []).map((name) => ({ name, icon: g.icons?.[name], glyph: g.glyphs?.[name], color: g.colors?.[name] }))
  if (!groups.some((g) => g.items?.length)) return null
  return (
    <section id="skills" aria-labelledby="skills-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="skills-title" eyebrow="Technical skills" title="Tools & technologies" />
        <div className="grid gap-10">
          {groups.filter((g) => g.items?.length).map((g) => (
            <div key={g.id} role="group" aria-labelledby={`sk-${g.id}`}>
              <h3 id={`sk-${g.id}`} className="mono text-sm uppercase tracking-wider text-2 mb-4">{g.title}</h3>
              <ul className="tech-grid list-none p-0 m-0">
                {toTiles(g).map((t) => {
                  const G = GLYPHS[t.glyph] || Code
                  return (
                    <li key={t.name} tabIndex={0} className={`tech-tile glass ${t.color && dark(t.color) ? 'logo-dark' : ''}`}>
                      {t.icon
                        ? <span aria-hidden="true" className="tech-logo" style={{ '--logo': `url(${assetPath(t.icon)})`, '--brand': t.color || 'currentColor' }} />
                        : <G size={30} strokeWidth={1.5} aria-hidden="true" />}
                      <span className="tech-name">{t.name}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
