import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X, House, User, Sparkles, Wrench, Briefcase, FolderKanban, BookOpen, Trophy, Mail, Phone } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { isUrl } from './SocialLinks'
import ThemeToggle from './ThemeToggle'
import profile from '../data/profile.json'
import { assetPath } from '../utils/assetPath'

const ICONS = { home: House, about: User, expertise: Sparkles, skills: Wrench, experience: Briefcase, projects: FolderKanban, research: BookOpen, achievements: Trophy, contact: Mail }

export default function Navbar({ items, theme, onToggleTheme, resumeUrl }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const listRef = useRef(null)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [open])

  // macOS-dock style magnification: transforms only, so layout never shifts.
  const magnify = (e) => {
    const list = listRef.current
    if (!list || !window.matchMedia('(hover: hover)').matches) return
    list.querySelectorAll('.dock-item').forEach((el) => {
      const r = el.getBoundingClientRect()
      const d = Math.abs(e.clientX - (r.left + r.width / 2))
      const s = 1 + 0.16 * Math.max(0, 1 - d / 110)
      el.style.transform = `scale(${s.toFixed(3)}) translateY(${(-(s - 1) * 4).toFixed(1)}px)`
    })
  }
  const reset = () => listRef.current?.querySelectorAll('.dock-item').forEach((el) => { el.style.transform = '' })

  const link = (i) => (
    <a href={`#${i.id}`} onClick={() => setOpen(false)} aria-current={active === i.id ? 'true' : undefined}
      className="dock-item inline-flex items-center min-h-[44px] px-2.5 lg:px-3 rounded-full text-sm font-medium transition-colors"
      style={active === i.id ? { background: 'var(--btn)', color: 'var(--btn-text)' } : { color: 'var(--text)' }}>
      {(() => { const I = ICONS[i.id]; return I ? <I size={14} aria-hidden="true" className="hidden xl:block mr-1.5" /> : null })()}{i.label}
    </a>
  )

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 pointer-events-none">
      <nav aria-label="Primary" className="glass-nav pointer-events-auto mx-auto max-w-[1180px] flex items-center justify-between gap-2 px-2 sm:px-3 py-1.5">
        <a href="#home" aria-label="Md. Shakhawat Hossain — home" className="grid place-items-center h-11 px-3 rounded-full font-heading font-bold text-lg no-underline grad-text">{profile.monogram}</a>
        <ul ref={listRef} onMouseMove={magnify} onMouseLeave={reset} className="hidden lg:flex items-center gap-0.5 list-none m-0 p-0">
          {items.map((i) => <li key={i.id}>{link(i)}</li>)}
        </ul>
        <div className="flex items-center gap-0.5">
          {isUrl(profile.social?.github) && <a href={profile.social.github} target="_blank" rel="noopener noreferrer" data-tip="GitHub" aria-label="GitHub (opens in new tab)" className="social-tip hidden sm:grid place-items-center w-10 h-10 rounded-full hover:bg-[var(--glass)]"><Github size={18} aria-hidden="true" /></a>}
          {isUrl(profile.social?.linkedin) && <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" data-tip="LinkedIn" aria-label="LinkedIn (opens in new tab)" className="social-tip hidden xl:grid place-items-center w-10 h-10 rounded-full hover:bg-[var(--glass)]"><Linkedin size={18} aria-hidden="true" /></a>}
          {profile.email && <a href={`mailto:${profile.email}`} data-tip="Email" aria-label="Email" className="social-tip hidden xl:grid place-items-center w-10 h-10 rounded-full hover:bg-[var(--glass)]"><Mail size={18} aria-hidden="true" /></a>}
          {profile.contact?.showPhone && profile.contact?.phone && <a href={`tel:${profile.contact.phone}`} data-tip="Phone" aria-label="Phone" className="social-tip hidden xl:grid place-items-center w-10 h-10 rounded-full hover:bg-[var(--glass)]"><Phone size={18} aria-hidden="true" /></a>}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          {resumeUrl && <a href={resumeUrl} download className="hidden lg:inline-flex glass-btn glass-btn-primary !py-1 !px-4 text-sm"><Download size={16} aria-hidden="true" />Resume</a>}
          <button type="button" className="lg:hidden grid place-items-center w-11 h-11 rounded-full" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="lg:hidden glass glass-elevated menu-panel pointer-events-auto mx-auto max-w-[1100px] mt-2 p-3">
          <ul className="list-none m-0 p-0 grid gap-1">
            {items.map((i) => <li key={i.id}><a href={`#${i.id}`} onClick={() => setOpen(false)} aria-current={active === i.id ? 'true' : undefined} className="flex items-center min-h-[48px] px-4 rounded-2xl font-medium" style={active === i.id ? { background: 'var(--soft-blue)', color: 'var(--text)' } : {}}>{i.label}</a></li>)}
            {isUrl(profile.social?.github) && <li><a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 min-h-[48px] px-4 rounded-2xl"><Github size={18} aria-hidden="true" />GitHub</a></li>}
            {isUrl(profile.social?.linkedin) && <li><a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 min-h-[48px] px-4 rounded-2xl"><Linkedin size={18} aria-hidden="true" />LinkedIn</a></li>}
            {profile.email && <li><a href={`mailto:${profile.email}`} className="flex items-center gap-2 min-h-[48px] px-4 rounded-2xl"><Mail size={18} aria-hidden="true" />Email</a></li>}
            {profile.contact?.showPhone && profile.contact?.phone && <li><a href={`tel:${profile.contact.phone}`} className="flex items-center gap-2 min-h-[48px] px-4 rounded-2xl"><Phone size={18} aria-hidden="true" />Phone</a></li>}
            {resumeUrl && <li><a href={resumeUrl} download className="flex items-center gap-2 min-h-[48px] px-4 rounded-2xl"><Download size={18} aria-hidden="true" />Download Resume</a></li>}
          </ul>
        </div>
      )}
    </header>
  )
}
