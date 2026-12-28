import { BookOpen, GraduationCap, MapPin, Sparkles, Target, Cpu, User } from 'lucide-react'
import profile from '../data/profile.json'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'

const H = ({ Icon, children }) => <h3 className="text-sm mono uppercase tracking-wider text-2 flex items-center gap-2 mb-3"><Icon size={16} aria-hidden="true" style={{ color: 'var(--accent)' }} />{children}</h3>
const Tags = ({ list }) => <ul className="flex flex-wrap gap-2 list-none p-0 m-0">{list.map((t) => <li key={t} className="glass-badge">{t}</li>)}</ul>

export default function About() {
  const b = profile.bento
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-site">
        <SectionTitle id="about-title" eyebrow="About" title="Engineer. Researcher. Builder." />
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <GlassCard variant="elevated" className="p-7 md:col-span-4 md:row-span-2">
            <H Icon={User}>Professional biography</H>
            <p className="text-xl sm:text-2xl font-heading leading-snug">{profile.summary}</p>
            {b.biography && <p className="text-2 mt-5">{b.biography}</p>}
          </GlassCard>
          <GlassCard delay={80} className="p-6 md:col-span-2"><H Icon={MapPin}>Location</H><p className="text-lg">{profile.location}</p></GlassCard>
          <GlassCard delay={120} className="p-6 md:col-span-2"><H Icon={GraduationCap}>Academic background</H><p>{b.academic}</p></GlassCard>
          <GlassCard delay={80} className="p-6 md:col-span-2"><H Icon={Target}>Engineering focus</H><p>{b.engineeringFocus}</p></GlassCard>
          <GlassCard delay={120} className="p-6 md:col-span-2"><H Icon={Cpu}>Technical specialization</H><p>{b.specialization}</p></GlassCard>
          <GlassCard delay={160} className="p-6 md:col-span-3"><H Icon={BookOpen}>Research interests</H><Tags list={b.researchInterests} /></GlassCard>
          <GlassCard delay={200} className="p-6 md:col-span-3"><H Icon={Sparkles}>Professional interests</H><Tags list={b.interests} /></GlassCard>
        </div>
      </div>
    </section>
  )
}
