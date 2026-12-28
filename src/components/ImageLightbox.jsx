import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { assetPath } from '../utils/assetPath'
import useDialog from '../hooks/useDialog'

// images: [{src, alt, caption}], index: number|null
export default function ImageLightbox({ images, index, onChange, onClose }) {
  const open = index !== null && index !== undefined && images[index]
  const ref = useRef(null)
  const touch = useRef(null)
  const n = images.length
  const go = useCallback((d) => onChange((index + d + n) % n), [index, n, onChange])
  useDialog(!!open, ref, onClose)
  useEffect(() => {
    if (!open) return
    const k = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, go])
  if (!open) return null
  const img = images[index]
  return (
    <div className="fixed inset-0 z-[80] modal-overlay grid place-items-center p-3 sm:p-8" style={{ background: 'rgba(11,18,48,.82)' }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label={img.alt || 'Image viewer'} ref={ref}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { if (touch.current === null || n < 2) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touch.current = null }}>
      <figure className="m-0 max-w-5xl w-full text-center modal-panel" onClick={(e) => e.stopPropagation()}>
        <img src={assetPath(img.src)} alt={img.alt || ''} className="mx-auto rounded-2xl max-h-[78vh] w-auto object-contain" />
        {img.caption && <figcaption className="mt-3 text-white/90">{img.caption}</figcaption>}
        {n > 1 && <p className="mono text-xs text-white/70 mt-1">{index + 1} / {n}</p>}
      </figure>
      <button type="button" aria-label="Close image" data-autofocus onClick={onClose} className="glass-btn absolute top-4 right-4 !p-0 w-11 h-11"><X size={20} /></button>
      {n > 1 && (<>
        <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); go(-1) }} className="glass-btn absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 !p-0 w-11 h-11"><ChevronLeft /></button>
        <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); go(1) }} className="glass-btn absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 !p-0 w-11 h-11"><ChevronRight /></button>
      </>)}
    </div>
  )
}
