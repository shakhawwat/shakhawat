import { useState } from 'react'
import data from '../data/achievements.json'
import { visible } from '../utils/assetPath'
import SectionTitle from '../components/SectionTitle'
import AchievementCard from '../components/AchievementCard'
import AchievementModal from '../components/AchievementModal'
import ImageLightbox from '../components/ImageLightbox'

export const achievements = () => visible(data)

export default function Achievements() {
  const list = achievements()
  const [sel, setSel] = useState(null)
  const [lb, setLb] = useState({ images: [], index: null })
  if (!list.length) return null
  return (
    <section id="achievements" aria-labelledby="ac-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="ac-title" eyebrow="Honors & achievements" title="Hall of Achievements" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {list.map((a, i) => <AchievementCard key={a.id} item={a} delay={(i % 4) * 70} onOpen={setSel} />)}
        </div>
      </div>
      <AchievementModal item={lb.index === null ? sel : null} onClose={() => setSel(null)} onImage={(images, index) => setLb({ images, index })} />
      <ImageLightbox images={lb.images} index={lb.index} onChange={(i) => setLb((s) => ({ ...s, index: i }))} onClose={() => setLb({ images: [], index: null })} />
    </section>
  )
}
