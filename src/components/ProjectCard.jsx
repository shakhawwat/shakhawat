import { ArrowUpRight, Globe, FolderKanban } from 'lucide-react'
import { Github } from './BrandIcons'
import GlassCard from './GlassCard'
import Img from './Img'

export function ProjectShot({ project, eager }) {
  const ph = (
    <div className="grid place-items-center h-full w-full text-2" style={{ background: 'linear-gradient(135deg, var(--soft-blue), var(--lavender))' }}>
      <FolderKanban size={40} aria-hidden="true" style={{ color: 'var(--accent)' }} />
    </div>
  )
  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-soft)', background: 'var(--glass-strong)' }}>
      <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true" style={{ borderBottom: '1px solid var(--border-soft)' }}>
        <span className="w-2.5 h-2.5 rounded-full bg-neutral-500/60" /><span className="w-2.5 h-2.5 rounded-full bg-neutral-500/60" /><span className="w-2.5 h-2.5 rounded-full bg-neutral-500/60" />
        <span className="mono text-[10px] text-2 ml-2 truncate">{(project.links?.live || project.links?.liveLinks?.[0]?.url || project.title).replace(/^https?:\/\//, '')}</span>
      </div>
      <div className="shot aspect-[16/10]">
        {project.image ? <Img src={project.image} alt={`${project.title} screenshot`} className="w-full h-full object-cover" eager={eager} fallback={ph} /> : ph}
      </div>
    </div>
  )
}

export function ProjectLinks({ links = {}, title }) {
  const L = (href, Icon, label) => href && (
    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} for ${title}`} className="glass-btn !min-h-[44px] !px-3 !py-1 text-sm"><Icon size={16} aria-hidden="true" />{label}</a>
  )
  const lives = Array.isArray(links.liveLinks) && links.liveLinks.length
    ? links.liveLinks.map((x) => L(x.url, Globe, x.label))
    : L(links.live, Globe, 'Live site')
  return <>{L(links.github, Github, 'GitHub')}{lives}</>
}

export default function ProjectCard({ project, onOpen, large = false, delay = 0 }) {
  return (
    <GlassCard as="article" variant={large ? 'elevated' : 'standard'} delay={delay} className={`group p-4 sm:p-5 flex flex-col gap-4 h-full ${large ? 'sm:p-6' : ''}`}>
      <ProjectShot project={project} />
      <div className="flex flex-col gap-3 flex-1">
        <p className="eyebrow">{project.subtitle || project.category}</p>
        <h3 className={large ? 'text-3xl' : 'text-2xl'}>{project.title}</h3>
        <p className="text-2">{project.description}</p>
        {project.technologies?.length > 0 && <ul className="flex flex-wrap gap-2 list-none p-0 m-0">{project.technologies.map((t) => <li key={t} className="glass-badge">{t}</li>)}</ul>}
        {project.status && <p className="mono text-xs"><span className="text-2">Status:</span> {project.status}</p>}
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          <button type="button" onClick={() => onOpen(project)} className="glass-btn glass-btn-primary !py-1 text-sm" aria-label={`View details of ${project.title}`}>View Details <ArrowUpRight size={16} aria-hidden="true" /></button>
          <ProjectLinks links={project.links} title={project.title} />
        </div>
      </div>
    </GlassCard>
  )
}
