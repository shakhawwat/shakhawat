import { ArrowUp } from 'lucide-react'
import profile from '../data/profile.json'
import settings from '../data/settings.json'
import SocialLinks from './SocialLinks'

export default function Footer({ items }) {
  return (
    <footer className="pb-8 pt-4">
      <div className="container-site">
        <div className="glass p-6 sm:p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-2xl font-bold grad-text inline-block">{profile.monogram}</p>
            <p className="font-semibold">{profile.name}</p>
            <p className="text-2 text-sm">{profile.title}</p>
          </div>
          <nav aria-label="Footer"><ul className="flex flex-wrap gap-x-5 gap-y-1 list-none m-0 p-0 text-sm">
            {items.map((i) => <li key={i.id}><a href={`#${i.id}`} className="inline-flex items-center min-h-[44px] hover:underline">{i.label}</a></li>)}
          </ul></nav>
          <div className="flex items-center gap-3">
            <SocialLinks />
            <a href="#home" aria-label="Back to top" className="glass-btn !p-0 w-11 h-11"><ArrowUp size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <p className="text-center text-2 text-sm mt-5">© {new Date().getFullYear()} {profile.name}.
          {settings.sourceRepo && <> <a href={settings.sourceRepo} target="_blank" rel="noopener noreferrer" className="underline">Source</a></>}</p>
      </div>
    </footer>
  )
}
