import useScrollReveal from '../hooks/useScrollReveal'

// variant: standard | elevated | interactive
export default function GlassCard({ as: Tag = 'div', variant = 'standard', reveal = true, delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useScrollReveal()
  const v = variant === 'elevated' ? 'glass-elevated' : variant === 'interactive' ? 'glass-interactive' : 'glass-hover'
  return (
    <Tag ref={ref} style={{ '--d': `${delay}ms` }} className={`glass ${v} ${reveal ? 'reveal' : ''} ${seen ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
