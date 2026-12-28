import { useRef } from 'react'
import { X } from 'lucide-react'
import useDialog from '../hooks/useDialog'
import Img from './Img'
import { achievementImages, typeOf } from './AchievementCard'

// Shows only fields that exist in achievements.json (description, date, location, certificate, photos).
export default function AchievementModal({ item, onClose, onImage }) {
  const ref = useRef(null)
  useDialog(!!item, ref, onClose)
  if (!item) return null
  const t = typeOf(item)
  const images = achievementImages(item)
  const rows = [['Award', item.title], ['Competition', item.competition], ['Category', t.label], ['Date', item.date], ['Location', item.location], ['Organizer', item.organizer]].filter(([, v]) => v)
  return (
    <div className="fixed inset-0 z-[70] modal-overlay flex items-stretch sm:items-center justify-center sm:p-6" style={{ background: 'rgba(0,0,0,.6)' }} onClick={onClose}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="am-title" onClick={(e) => e.stopPropagation()}
        className="glass-modal modal-panel relative w-full sm:max-w-xl h-full sm:h-auto sm:max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 !rounded-none sm:!rounded-[24px]">
        <button type="button" data-autofocus onClick={onClose} aria-label="Close achievement details" className="glass-btn !p-0 w-11 h-11 absolute top-3 right-3"><X size={20} /></button>
        <span className="w-14 h-14 rounded-2xl grid place-items-center border mb-5" style={{ color: t.color, borderColor: t.color }}><t.Icon size={28} aria-hidden="true" /></span>
        <p className="eyebrow mb-2">Honor & achievement</p>
        <h2 id="am-title" className="text-3xl sm:text-4xl mb-5 pr-10">{item.title} — {item.competition}</h2>
        {item.description && <p className="text-lg mb-5">{item.description}</p>}
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 mb-6">
          {rows.map(([k, v]) => (<div key={k} className="contents"><dt className="mono text-xs uppercase tracking-wider text-2 pt-1">{k}</dt><dd className="m-0">{v}</dd></div>))}
        </dl>
        {images.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {images.map((im, i) => (
              <button key={im.src} type="button" onClick={() => onImage(images, i)} aria-label={`Enlarge ${im.alt}`} className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-soft)' }}>
                <Img src={im.src} alt={im.alt} width={400} height={300} className="w-full h-auto" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
