import { useEffect } from 'react'

// Escape-to-close, scroll lock, focus trap and focus restore for modal dialogs.
export default function useDialog(open, ref, onClose) {
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const prevHtml = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const el = ref.current
    const focusables = () => el ? [...el.querySelectorAll('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])')] : []
    ;(el?.querySelector('[data-autofocus]') || focusables()[0])?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose() }
      if (e.key === 'Tab') {
        const f = focusables(); if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; document.documentElement.style.overflow = prevHtml; prev?.focus?.() }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
}
