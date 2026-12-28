import { Mail, Phone, FlaskConical, Fingerprint, BookOpen, Globe, Database, Code2, Terminal, Award, Cpu } from 'lucide-react'
import { Github, Linkedin, GoogleScholar, XBrand, Facebook, Instagram, Medium } from './BrandIcons'
import profile from '../data/profile.json'

export const isUrl = (u) => typeof u === 'string' && /^https?:\/\/\S+$/.test(u)

const DEFS = [
  ['github', 'GitHub', Github],
  ['linkedin', 'LinkedIn', Linkedin],
  ['scholar', 'Google Scholar', GoogleScholar],
  ['orcid', 'ORCID', Fingerprint],
  ['researchgate', 'ResearchGate', FlaskConical],
  ['semanticscholar', 'Semantic Scholar', BookOpen],
  ['scopus', 'Scopus', Database],
  ['webofscience', 'Web of Science', Globe],
  ['huggingface', 'Hugging Face', Cpu],
  ['kaggle', 'Kaggle', Database],
  ['leetcode', 'LeetCode', Code2],
  ['codeforces', 'Codeforces', Terminal],
  ['hackerrank', 'HackerRank', Award],
  ['facebook', 'Facebook', Facebook],
  ['instagram', 'Instagram', Instagram],
  ['x', 'X', XBrand],
  ['medium', 'Medium', Medium],
]

export default function SocialLinks({ className = '', showPhone = true }) {
  const cls = 'glass-btn social-tip !p-0 w-11 h-11'
  const c = profile.contact || {}
  return (
    <ul className={`flex flex-wrap gap-2 list-none m-0 p-0 ${className}`}>
      {DEFS.filter(([k]) => isUrl(profile.social?.[k])).map(([k, label, Icon]) => (
        <li key={k}>
          <a className={cls} href={profile.social[k]} target="_blank" rel="noopener noreferrer" data-tip={label} aria-label={`${label} (opens in new tab)`}>
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
      {profile.email && (
        <li>
          <a className={cls} href={`mailto:${profile.email}`} data-tip="Email" aria-label="Email">
            <Mail size={18} aria-hidden="true" />
          </a>
        </li>
      )}
      {showPhone && c.showPhone && c.phone && (
        <li>
          <a className={cls} href={`tel:${c.phone}`} data-tip="Phone" aria-label="Phone">
            <Phone size={18} aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  )
}
