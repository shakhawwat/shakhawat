import { useRef } from 'react'
import { X, BookOpen } from 'lucide-react'
import useDialog from '../hooks/useDialog'
import { ProjectShot, ProjectLinks } from './ProjectCard'
import Img from './Img'

const Block = ({ title, children }) => <section className="mb-6"><h3 className="text-xl mb-2">{title}</h3>{children}</section>

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  useDialog(!!project, ref, onClose)
  if (!project) return null
  const d = project.details || {}
  const list = (a) => <ul className="list-disc pl-5 space-y-1 text-2">{a.map((x) => <li key={x}>{x}</li>)}</ul>
  return (
    <div className="fixed inset-0 z-[70] modal-overlay flex items-stretch sm:items-center justify-center sm:p-6" style={{ background: 'rgba(11,18,48,.55)' }} onClick={onClose}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={(e) => e.stopPropagation()}
        className="glass-modal modal-panel relative w-full sm:max-w-3xl h-full sm:h-auto sm:max-h-[90vh] overflow-y-auto overscroll-contain p-5 sm:p-8 !rounded-none sm:!rounded-[24px]">
        <button type="button" data-autofocus onClick={onClose} aria-label="Close project details" className="glass-btn !p-0 w-11 h-11 absolute top-3 right-3 sm:top-4 sm:right-4 z-10"><X size={20} /></button>
        <p className="eyebrow mb-2">{project.subtitle || project.category}</p>
        <h2 id="pm-title" className="text-3xl sm:text-4xl mb-5 pr-12">{project.title}</h2>
        <div className="mb-6"><ProjectShot project={project} eager /></div>
        <p className="text-lg mb-6">{d.overview || project.description}</p>
        {d.problem && <Block title="Problem"><p className="text-2">{d.problem}</p></Block>}
        {d.solution && <Block title="Proposed solution"><p className="text-2">{d.solution}</p></Block>}
        {d.features?.length > 0 && <Block title="Key features">{list(d.features)}</Block>}
        {project.technologies?.length > 0 && <Block title="Technology stack"><ul className="flex flex-wrap gap-2 list-none p-0 m-0">{project.technologies.map((t) => <li key={t} className="glass-badge">{t}</li>)}</ul></Block>}
        {d.architecture && <Block title="System architecture"><p className="text-2">{d.architecture}</p></Block>}
        {d.screenshots?.length > 0 && <Block title="Screenshots"><div className="grid sm:grid-cols-2 gap-3">{d.screenshots.map((s) => <Img key={s} src={s} alt={`${project.title} screenshot`} className="rounded-xl w-full h-auto" />)}</div></Block>}
        {project.status && <Block title="Implementation status"><p className="text-2">{project.status}</p></Block>}
        {d.results?.length > 0 && <Block title="Verified results">{list(d.results)}</Block>}
        <div className="flex flex-wrap gap-2 pt-2">
          <ProjectLinks links={project.links} title={project.title} />
          {project.links?.docs && <a href={project.links.docs} target="_blank" rel="noopener noreferrer" className="glass-btn text-sm"><BookOpen size={16} aria-hidden="true" />Documentation</a>}
        </div>
      </div>
    </div>
  )
}
