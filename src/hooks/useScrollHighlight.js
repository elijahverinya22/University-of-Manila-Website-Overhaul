import { useEffect, useRef } from 'react'

import { useMotion } from './useMotion.js'

export function useScrollHighlight(start = 0.68, end = 0.28) {
  const mode = useMotion()
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const marks = [...root.querySelectorAll('.hl')]
    if (!marks.length) return
    if (mode !== 'full') {
      marks.forEach((m) => m.style.setProperty('--p', 1))
      return
    }
    let raf = 0
    const draw = () => {
      raf = 0
      const vh = window.innerHeight
      const top = root.getBoundingClientRect().top
      const total = Math.min(1, Math.max(0, (start * vh - top) / ((start - end) * vh)))
      marks.forEach((m, i) => {
        m.style.setProperty('--p', Math.min(1, Math.max(0, total * marks.length - i)).toFixed(3))
      })
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        schedule()
        window.addEventListener('scroll', schedule, { passive:true })
      } else {
        window.removeEventListener('scroll', schedule)
        marks.forEach(m => m.style.setProperty('--p', entry.boundingClientRect.top < 0 ? 1 : 0))
      }
    })
    io.observe(root)
    window.addEventListener('resize', schedule)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [start, end, mode])
  return ref
}
