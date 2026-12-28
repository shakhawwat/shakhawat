import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'

const CATEGORIES = ['All', 'Agentic AI', 'AI & Machine Learning', 'Enterprise Software', 'Full-Stack Development', 'Mobile Applications', 'Robotics & IoT', 'Research']

export default function Projects({ projects, onOpen }) {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return projects
      .filter((p) => cat === 'All' || p.category === cat)
      .filter((p) => !s || [p.title, p.description, p.subtitle, ...(p.technologies || [])].join(' ').toLowerCase().includes(s))
      .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || (a.order ?? 999) - (b.order ?? 999))
  }, [projects, cat, q])
  if (!projects.length) return null
  const used = CATEGORIES.filter((c) => c === 'All' || projects.some((p) => p.category === c))
  return (
    <section id="projects" aria-labelledby="ap-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="ap-title" eyebrow="Projects" title="Selected work" />
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-8">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {used.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`glass-btn !text-sm !py-1 ${cat === c ? 'glass-btn-primary' : ''}`}>{c}</button>
            ))}
          </div>
          <label className="glass !rounded-full flex items-center gap-2 px-4 min-h-[44px] lg:w-72">
            <Search size={16} aria-hidden="true" className="text-2" />
            <span className="sr-only">Search projects</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects" className="bg-transparent outline-none w-full" style={{ color: 'var(--text)' }} />
          </label>
        </div>
        <p role="status" aria-live="polite" className="sr-only">{list.length} projects shown</p>
        {list.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map((p) => <ProjectCard key={p.id} project={p} onOpen={onOpen} />)}
          </div>
        ) : <p className="text-2">No projects match your filters.</p>}
      </div>
    </section>
  )
}
