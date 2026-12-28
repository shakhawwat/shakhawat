import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

export default function PublicationCard({ pub }) {
  const [copied, setCopied] = useState(false)
  const [ref, seen] = useScrollReveal()
  const copy = async () => {
    try { await navigator.clipboard.writeText(pub.doi); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch (e) { /* clipboard unavailable */ }
  }
  return (
    <article ref={ref} className={`pub-row reveal ${seen ? 'in' : ''} py-8 grid md:grid-cols-[7rem_1fr_auto] gap-3 md:gap-8 items-start`}>
      <p className="mono text-sm text-2 pt-1">{pub.year}</p>
      <div>
        <h3 className="text-xl sm:text-2xl leading-snug">{pub.title}</h3>
        <p className="text-2 mt-2">{pub.journal}{pub.category ? ` · ${pub.category}` : ''}</p>
        {pub.authors?.length > 0 && <p className="text-2 text-sm mt-1">{pub.authors.join(', ')}</p>}
        {pub.abstract && <p className="text-2 text-sm mt-2">{pub.abstract}</p>}
        {pub.doi && <p className="mono text-xs text-2 mt-2 break-all">DOI: {pub.doi}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {pub.url && <a href={pub.url} target="_blank" rel="noopener noreferrer" className="glass-btn glass-btn-primary text-sm">Read Publication<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in new tab)</span></a>}
        {pub.doi && <button type="button" onClick={copy} className="glass-btn text-sm" aria-label={`Copy DOI ${pub.doi}`}>{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copied ? 'Copied' : 'Copy DOI'}</button>}
      </div>
      <span className="sr-only" role="status" aria-live="polite">{copied ? 'DOI copied to clipboard' : ''}</span>
    </article>
  )
}
