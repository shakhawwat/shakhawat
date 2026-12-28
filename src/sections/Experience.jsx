import { ExternalLink, MapPin } from 'lucide-react'
import data from '../data/experience.json'
import { visible } from '../utils/assetPath'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import Img from '../components/Img'

export const experienceItems = () => visible(data)

export default function Experience() {
  const items = experienceItems()
  if (!items.length) return null
  return (
    <section id="experience" aria-labelledby="xp-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="xp-title" eyebrow="Experience" title="Professional experience" />
        <ol className="glass-timeline list-none p-0 m-0 grid gap-6">
          {items.map((x, i) => (
            <li key={x.id} className="tl-item">
              <GlassCard delay={i * 60} className="p-6">
                <div className="flex gap-4 items-start">
                  <Img src={x.logo} alt={`${x.company} logo`} width={48} height={48} className="w-12 h-12 rounded-xl object-contain" />
                  <div className="flex-1">
                    <h3 className="text-xl">{x.designation}</h3>
                    <p className="font-medium">{x.website ? <a href={x.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">{x.company}<ExternalLink size={14} aria-hidden="true" /></a> : x.company}</p>
                    <p className="mono text-xs text-2 mt-1">{[x.type, `${x.start || ''}${x.start ? ' – ' : ''}${x.end || 'Present'}`].filter(Boolean).join(' · ')}</p>
                    {x.location && <p className="text-2 text-sm flex items-center gap-1 mt-1"><MapPin size={14} aria-hidden="true" />{x.location}</p>}
                  </div>
                </div>
                {x.responsibilities?.length > 0 && <ul className="list-disc pl-5 mt-4 space-y-1 text-2">{x.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>}
                {x.achievements?.length > 0 && <ul className="list-disc pl-5 mt-3 space-y-1">{x.achievements.map((r) => <li key={r}>{r}</li>)}</ul>}
                {x.technologies?.length > 0 && <ul className="flex flex-wrap gap-2 list-none p-0 mt-4">{x.technologies.map((t) => <li key={t} className="glass-badge">{t}</li>)}</ul>}
              </GlassCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
