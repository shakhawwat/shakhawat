import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import profile from '../data/profile.json'
import settings from '../data/settings.json'
import GlassCard from '../components/GlassCard'
import GlassButton from '../components/GlassButton'
import SocialLinks from '../components/SocialLinks'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch (e) { /* unavailable */ } }
  const c = profile.contact || {}
  return (
    <section id="contact" aria-labelledby="ct-title" className="section !pt-0">
      <div className="container-site">
        <GlassCard variant="elevated" className="p-8 sm:p-14 text-center relative overflow-hidden">
          <div aria-hidden="true" className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-30" style={{ background: 'var(--orb-2)' }} />
          <div className="relative">
            <p className="eyebrow mb-3">Contact & collaboration</p>
            <h2 id="ct-title" className="h-section max-w-3xl mx-auto">{settings.contact.headline}</h2>
            <p className="text-2 text-lg mt-4 max-w-2xl mx-auto">{settings.contact.text}</p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <GlassButton variant="primary" href={`mailto:${profile.email}`} icon={Mail}>Email Me</GlassButton>
              <GlassButton onClick={copy} icon={copied ? Check : Copy}>{copied ? 'Email copied' : 'Copy Email'}</GlassButton>
            </div>
            <SocialLinks className="justify-center mt-6" />
            <span className="sr-only" role="status" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-10 list-none p-0 text-2">
              <li className="flex items-center gap-2"><Mail size={16} aria-hidden="true" /><a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a></li>
              {c.showPhone && c.phone && <li className="flex items-center gap-2"><Phone size={16} aria-hidden="true" /><a href={`tel:${c.phone}`} className="hover:underline">{c.phone}</a></li>}
              <li className="flex items-center gap-2"><MapPin size={16} aria-hidden="true" />{profile.location}</li>
              {c.showWhatsapp && c.whatsapp && <li className="flex items-center gap-2"><MessageCircle size={16} aria-hidden="true" /><a href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
            </ul>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
