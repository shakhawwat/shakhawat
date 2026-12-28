import { GraduationCap, MapPin } from 'lucide-react'
import data from '../data/education.json'
import { visible } from '../utils/assetPath'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import Img from '../components/Img'

export default function Education() {
  const list = visible(data)
  if (!list.length) return null
  return (
    <section id="education" aria-labelledby="ed-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="ed-title" eyebrow="Education" title="Academic background" />
        <ol className="glass-timeline list-none p-0 m-0 grid gap-6">
          {list.map((e) => (
            <li key={e.id} className="tl-item">
              <GlassCard className="p-6 flex gap-4 items-start">
                <Img src={e.logo} alt={`${e.institution} logo`} width={56} height={56} className="w-14 h-14 rounded-xl object-contain"
                  fallback={<span className="w-12 h-12 rounded-2xl grid place-items-center shrink-0" style={{ background: 'var(--btn)', color: 'var(--btn-text)' }}><GraduationCap size={22} aria-hidden="true" /></span>} />
                <div>
                  <h3 className="text-xl">{e.degree}</h3>
                  <p className="font-medium">{e.institution}</p>
                  <p className="mono text-xs text-2 mt-1">{e.start} – {e.end}</p>
                  {e.location && <p className="text-2 text-sm flex items-center gap-1 mt-1"><MapPin size={14} aria-hidden="true" />{e.location}</p>}
                  {e.details?.length > 0 && <ul className="list-disc pl-5 mt-3 text-2">{e.details.map((d) => <li key={d}>{d}</li>)}</ul>}
                </div>
              </GlassCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
