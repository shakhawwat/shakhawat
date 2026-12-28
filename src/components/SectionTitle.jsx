import useScrollReveal from '../hooks/useScrollReveal'

export default function SectionTitle({ eyebrow, title, text, id }) {
  const [ref, seen] = useScrollReveal()
  return (
    <header ref={ref} className={`reveal ${seen ? 'in' : ''} mb-10 md:mb-14 max-w-3xl`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="h-section">{title}</h2>
      {text && <p className="text-2 mt-4 text-lg">{text}</p>}
    </header>
  )
}
