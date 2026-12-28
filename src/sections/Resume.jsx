import { Download, Eye, FileText } from 'lucide-react'
import settings from '../data/settings.json'
import { assetPath } from '../utils/assetPath'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import GlassButton from '../components/GlassButton'

export default function Resume({ available }) {
  if (!available) return null
  const r = settings.resume
  const url = assetPath(r.file)
  return (
    <section id="resume" aria-labelledby="rz-title" className="section !pt-0">
      <div className="container-site">
        <GlassCard variant="elevated" className="p-8 sm:p-12">
          <div className="flex flex-col md:flex-row gap-8 md:items-center justify-between">
            <div className="flex gap-5 items-start">
              <span className="w-14 h-14 shrink-0 rounded-2xl grid place-items-center" style={{ background: 'var(--btn)', color: 'var(--btn-text)' }}><FileText size={26} aria-hidden="true" /></span>
              <div><p className="eyebrow mb-2">Resume</p><h2 id="rz-title" className="text-3xl sm:text-4xl">{r.title}</h2><p className="text-2 mt-2 max-w-xl">{r.description}</p></div>
            </div>
            <div className="flex flex-wrap gap-3">
              <GlassButton href={url} icon={Eye} external>View Resume</GlassButton>
              <GlassButton href={url} download variant="primary" icon={Download}>Download Resume</GlassButton>
            </div>
          </div>
          {r.preview && <iframe title="Resume preview" src={url} loading="lazy" className="w-full h-[70vh] mt-8 rounded-2xl border" style={{ borderColor: 'var(--border-soft)' }} />}
        </GlassCard>
      </div>
    </section>
  )
}
