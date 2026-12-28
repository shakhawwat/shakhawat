import { Award, Medal, Trophy, Star } from 'lucide-react'
import GlassCard from './GlassCard'

const TYPES = {
  gold: { Icon: Medal, color: 'var(--gold)', label: 'Gold' },
  bronze: { Icon: Medal, color: 'var(--bronze)', label: 'Bronze' },
  champion: { Icon: Trophy, color: 'var(--gold)', label: 'Champion' },
  runnerup: { Icon: Award, color: 'var(--silver)', label: 'Runner-up' },
  special: { Icon: Star, color: 'var(--text)', label: 'Special award' },
}

export const achievementImages = (item) => [item.certificate && { src: item.certificate, alt: `${item.title} — ${item.competition} certificate` },
  ...(item.photos || []).map((p, i) => ({ src: p, alt: `${item.competition} photograph ${i + 1}` }))].filter(Boolean)

export function typeOf(item) { return TYPES[item.type] || TYPES.special }

export default function AchievementCard({ item, onOpen, delay }) {
  const t = typeOf(item)
  return (
    <GlassCard as="article" variant="interactive" delay={delay} className="relative overflow-hidden h-full">
      <button type="button" onClick={() => onOpen(item)} aria-haspopup="dialog" aria-label={`View details: ${item.title}, ${item.competition}`} className="w-full h-full text-left p-6 flex flex-col gap-3 bg-transparent border-0 cursor-pointer rounded-[inherit]" style={{ color: 'inherit', font: 'inherit' }}>
        <span className="w-12 h-12 rounded-2xl grid place-items-center border" style={{ color: t.color, borderColor: t.color, background: 'var(--glass-strong)' }}>
          <t.Icon size={24} aria-hidden="true" />
        </span>
        <h3 className="text-xl">{item.title}</h3>
        <p className="text-2">{item.competition}</p>
        {item.date && <p className="mono text-xs text-2">{item.date}</p>}
        <span className="mono text-xs mt-auto pt-2 underline underline-offset-4">View details</span>
      </button>
    </GlassCard>
  )
}
