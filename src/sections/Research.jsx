import { ArrowUpRight } from 'lucide-react'
import data from '../data/publications.json'
import profile from '../data/profile.json'
import { visible } from '../utils/assetPath'
import SectionTitle from '../components/SectionTitle'
import PublicationCard from '../components/PublicationCard'
import GlassButton from '../components/GlassButton'
import { GoogleScholar } from '../components/BrandIcons'
import { isUrl } from '../components/SocialLinks'

export const publications = () => visible(data).sort((a, b) => b.year - a.year)

export default function Research() {
  const list = publications()
  if (!list.length) return null
  const scholar = isUrl(profile.social?.scholar) ? profile.social.scholar : ''
  return (
    <section id="research" aria-labelledby="rs-title" className="section !pt-0">
      <div className="container-site">
        <SectionTitle id="rs-title" eyebrow="Research & publications" title="Peer-reviewed research" text="Deep learning for text classification, emotion analysis and cyberbullying detection." />
        <div>
          {list.map((p) => <PublicationCard key={p.id} pub={p} />)}
        </div>
        {scholar && (
          <div className="mt-8">
            <GlassButton href={scholar} external icon={GoogleScholar}>
              View All Publications <ArrowUpRight size={16} aria-hidden="true" />
            </GlassButton>
          </div>
        )}
      </div>
    </section>
  )
}
