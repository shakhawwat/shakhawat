import { useEffect, useMemo, useState } from 'react'
import profile from './data/profile.json'
import settings from './data/settings.json'
import projectsData from './data/projects.json'
import { assetPath, visible } from './utils/assetPath'
import useTheme from './hooks/useTheme'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import Hero from './sections/Hero'
import Statistics from './sections/Statistics'
import About from './sections/About'
import Expertise from './sections/Expertise'
import Skills from './sections/Skills'
import Experience, { experienceItems } from './sections/Experience'
import TechStrip from './sections/TechStrip'
import Projects from './sections/Projects'
import Research, { publications } from './sections/Research'
import Achievements, { achievements } from './sections/Achievements'
import Education from './sections/Education'
import Gallery from './sections/Gallery'
import Resume from './sections/Resume'
import Contact from './sections/Contact'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [selected, setSelected] = useState(null)
  const [resumeOk, setResumeOk] = useState(false)
  const projects = useMemo(() => visible(projectsData), [])
  const pubs = publications(), awards = achievements()

  // Show resume controls only when the PDF really exists (dev servers fall back to index.html).
  useEffect(() => {
    fetch(assetPath(settings.resume.file), { method: 'HEAD' })
      .then((r) => setResumeOk(r.ok && /pdf/i.test(r.headers.get('content-type') || '')))
      .catch(() => setResumeOk(false))
  }, [])
  const resumeUrl = resumeOk ? assetPath(settings.resume.file) : ''

  const stats = [
    pubs.length && { value: pubs.length, label: 'Research Publications' },
    projects.length && { value: projects.length, suffix: '+', label: 'Selected Projects' },
    awards.length && { value: awards.length, label: 'Honors & Awards' },
  ].filter(Boolean)

  const navItems = [
    { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'expertise', label: 'Expertise' }, { id: 'skills', label: 'Skills' },
    experienceItems().length && { id: 'experience', label: 'Experience' },
    projects.length && { id: 'projects', label: 'Projects' },
    pubs.length && { id: 'research', label: 'Research' },
    awards.length && { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ].filter(Boolean)

  // Person + ScholarlyArticle structured data (verified data only).
  useEffect(() => {
    const sameAs = Object.values(profile.social).filter((u) => /^https?:\/\//.test(u))
    const ld = [
      { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.title, email: `mailto:${profile.email}`, url: settings.siteUrl, address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' }, sameAs },
      ...pubs.map((p) => ({ '@context': 'https://schema.org', '@type': 'ScholarlyArticle', headline: p.title, datePublished: String(p.year), isPartOf: { '@type': 'Periodical', name: p.journal }, sameAs: p.url, identifier: p.doi })),
    ]
    const s = document.createElement('script'); s.type = 'application/ld+json'; s.text = JSON.stringify(ld)
    document.head.appendChild(s)
    return () => s.remove()
  }, [pubs])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="bg-scene" aria-hidden="true"><div className="bg-grid" /><div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" /></div>
      <Navbar items={navItems} theme={theme} onToggleTheme={toggleTheme} resumeUrl={resumeUrl} />
      <main id="main">
        <Hero resumeUrl={resumeUrl} hasProjects={projects.length > 0} />
        <TechStrip />
        <Statistics stats={stats} />
        <About />
        <Expertise />
        <Skills />
        <Experience />
        <Projects projects={projects} onOpen={setSelected} />
        <Research />
        <Achievements />
        <Education />
        <Gallery />
        <Resume available={resumeOk} />
        <Contact />
      </main>
      <Footer items={navItems} />
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
