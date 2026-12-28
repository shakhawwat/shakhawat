import { Bot, DatabaseZap, ScanEye, Layers } from 'lucide-react'
import data from '../data/expertise.json'
import { visible } from '../utils/assetPath'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'

const ICONS = [Bot, DatabaseZap, ScanEye, Layers]

// Items in expertise.json are grouped into primary areas by their `group` field.
export default function Expertise() {
  const items = visible(data)
  if (!items.length) return null
  const groups = []
  items.forEach((e) => {
    const name = e.group || e.title
    let g = groups.find((x) => x.name === name)
    if (!g) groups.push((g = { name, items: [] }))
    g.items.push(e)
  })
  return (
    <section id="expertise" aria-labelledby="exp-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="exp-title" eyebrow="Core expertise" title="What I build" />
        <div className="grid md:grid-cols-2 gap-4">
          {groups.map((g, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <GlassCard key={g.name} as="article" variant="interactive" delay={(i % 2) * 80} className="p-7">
                <span className="w-11 h-11 rounded-xl grid place-items-center mb-5 border" style={{ borderColor: 'var(--border-soft)' }}><Icon size={21} aria-hidden="true" /></span>
                <h3 className="text-2xl mb-3">{g.name}</h3>
                <ul className="list-none p-0 m-0 grid gap-2">
                  {g.items.map((e) => <li key={e.id} className="text-2 text-[0.95rem]"><span className="text-[var(--text)] font-medium">{e.title}.</span> {e.description}</li>)}
                </ul>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
