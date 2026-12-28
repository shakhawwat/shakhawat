import { useEffect, useState } from 'react'
import GlassCard from '../components/GlassCard'
import useScrollReveal from '../hooks/useScrollReveal'

function Counter({ to, suffix = '' }) {
  const [ref, seen] = useScrollReveal()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf, start
    const tick = (t) => { start ??= t; const p = Math.min((t - start) / 1200, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref} aria-label={`${to}${suffix}`}>{v}{suffix}</span>
}

// stats: [{value, suffix, label}]
export default function Statistics({ stats }) {
  if (!stats.length) return null
  return (
    <section aria-label="Professional statistics" className="py-8">
      <div className="container-site grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <GlassCard key={s.label} delay={i * 100} className="p-6 text-center">
            <p className="font-heading text-5xl font-bold grad-text"><Counter to={s.value} suffix={s.suffix} /></p>
            <p className="text-2 mt-1">{s.label}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
