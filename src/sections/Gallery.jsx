import { useState } from 'react'
import data from '../data/gallery.json'
import { visible } from '../utils/assetPath'
import SectionTitle from '../components/SectionTitle'
import ImageLightbox from '../components/ImageLightbox'
import Img from '../components/Img'

export const galleryItems = () => visible(data)
const CATS = ['International competitions', 'Research activities', 'Robotics projects', 'Award ceremonies', 'Technology exhibitions', 'Team collaborations']

export default function Gallery() {
  const all = galleryItems()
  const [cat, setCat] = useState('All')
  const [idx, setIdx] = useState(null)
  if (!all.length) return null
  const list = all.filter((g) => cat === 'All' || g.category === cat)
  const cats = ['All', ...CATS.filter((c) => all.some((g) => g.category === c))]
  const images = list.map((g) => ({ src: g.image, alt: g.alt || g.caption || '', caption: g.caption }))
  return (
    <section id="gallery" aria-labelledby="gl-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="gl-title" eyebrow="Gallery" title="Moments & milestones" />
        <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2 mb-8">
          {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`glass-btn !text-sm !py-1 ${cat === c ? 'glass-btn-primary' : ''}`}>{c}</button>)}
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
          {list.map((g, i) => (
            <button key={g.id} type="button" onClick={() => setIdx(i)} className="glass group block w-full p-2 break-inside-avoid text-left" aria-label={`Open image: ${g.caption || g.alt || 'gallery photo'}`}>
              <div className="shot rounded-xl"><Img src={g.image} alt={g.alt || g.caption || ''} width={g.width || 800} height={g.height || 600} className="w-full h-auto" /></div>
              {g.caption && <p className="text-sm text-2 px-2 pt-2">{g.caption}</p>}
            </button>
          ))}
        </div>
      </div>
      <ImageLightbox images={images} index={idx} onChange={setIdx} onClose={() => setIdx(null)} />
    </section>
  )
}
