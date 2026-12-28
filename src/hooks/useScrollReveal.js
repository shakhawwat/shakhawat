import { useEffect, useRef, useState } from 'react'

// Returns [ref, inView]. Elements with class "reveal" get "in" added once visible.
export default function useScrollReveal() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold: 0.04 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen]
}
