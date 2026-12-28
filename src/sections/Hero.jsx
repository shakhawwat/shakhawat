import { useEffect, useState } from 'react'
import { Download, FolderKanban, Mail, MapPin } from 'lucide-react'
import profile from '../data/profile.json'
import GlassButton from '../components/GlassButton'
import SocialLinks from '../components/SocialLinks'
import Img from '../components/Img'

// Types the specializations in place; reserves the longest line so layout never shifts.
function Typing({ words }) {
  const [text, setText] = useState(words[0] || '')
  useEffect(() => {
    if (!words.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, c = 0, del = false, t
    const tick = () => {
      const word = words[w]
      c += del ? -1 : 1
      setText(word.slice(0, c))
      let d = del ? 35 : 70
      if (!del && c === word.length) { del = true; d = 1600 }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 300 }
      t = setTimeout(tick, d)
    }
    t = setTimeout(tick, 1200)
    return () => clearTimeout(t)
  }, [words])
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '')
  return (
    <span className="relative inline-block mono text-sm sm:text-base">
      <span aria-hidden="true" className="invisible">{longest}</span>
      <span className="absolute left-0 top-0 whitespace-nowrap" aria-hidden="true">{text}<span className="caret" /></span>
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  )
}

export default function Hero({ resumeUrl, hasProjects }) {
  const a = profile.availability
  const monogram = (
    <div className="w-full h-full grid place-items-center font-heading text-7xl font-bold" style={{ background: 'var(--bg-2)' }} role="img" aria-label={`${profile.name} monogram`}>{profile.monogram}</div>
  )
  return (
    <section id="home" aria-labelledby="hero-title" className="relative min-h-screen flex items-center pt-28 pb-16">
      <div className="container-site grid lg:grid-cols-[1.2fr_.8fr] gap-12 lg:gap-16 items-center">
        <div>
          {a?.enabled && a.text && <p className="glass-badge mb-6 gap-2 !text-xs"><span aria-hidden="true" className="w-2 h-2 rounded-full" style={{ background: 'var(--text)' }} />{a.text}</p>}
          <p className="eyebrow mb-4 flex items-center gap-2"><MapPin size={14} aria-hidden="true" />{profile.location}</p>
          <h1 id="hero-title" className="h-hero">{profile.name}</h1>
          <p className="font-heading text-2xl sm:text-3xl mt-4 text-2">{profile.title}</p>
          <p className="mt-3 flex items-center gap-2"><span className="mono text-sm text-2">{'>'}</span><Typing words={profile.specializations || []} /></p>
          <p className="text-lg sm:text-xl text-2 mt-6 max-w-xl">{profile.headline} {profile.tagline}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            {hasProjects && <GlassButton variant="primary" href="#projects" icon={FolderKanban}>View Projects</GlassButton>}
            {resumeUrl && <GlassButton href={resumeUrl} download icon={Download}>Download CV</GlassButton>}
            <GlassButton href="#contact" icon={Mail}>Contact</GlassButton>
          </div>
          <SocialLinks className="mt-8" />
        </div>
        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px]">
          <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-full blur-3xl opacity-60" style={{ background: 'radial-gradient(circle, var(--border-soft), transparent 70%)' }} />
          <div className="glass glass-elevated p-3 !rounded-[28px]">
            <div className="aspect-[4/5] rounded-[20px] overflow-hidden grayscale-[.15]">
              <Img src={profile.photo} alt={profile.photoAlt} width={800} height={1000} eager className="w-full h-full object-cover" fallback={monogram} />
            </div>
          </div>
          <ul className="list-none p-0 m-0 flex flex-wrap justify-center gap-2 -mt-5 relative">
            {(profile.labels || []).map((l) => <li key={l} className="glass-badge !bg-[var(--glass-strong)]">{l}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
