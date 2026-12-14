import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export const Motion = createContext('still')
export const useMotion = () => useContext(Motion)
const preference = matchMedia('(prefers-reduced-motion: reduce)')

function constrained() {
  const { deviceMemory, hardwareConcurrency, connection } = navigator
  return deviceMemory <= 2 || hardwareConcurrency <= 4 || !!connection?.saveData
}

export function useMotionMode(still) {
  const [reduced, setReduced] = useState(preference.matches)
  const [light, setLight] = useState(constrained)
  const mode = still || reduced ? 'still' : light ? 'light' : 'full'

  useLayoutEffect(() => {
    const update = () => setReduced(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = mode
    document.documentElement.classList.toggle('still', mode === 'still')
    if (mode !== 'full') transition?.skipTransition()
  }, [mode])

  // Sample short windows during activity only. Ignore startup, hidden tabs and
  // isolated stalls. Two slow windows lower the cost for this visit only.
  useEffect(() => {
    if (mode !== 'full') return
    let raf = 0, last = 0, slow = 0, frames = 0, strikes = 0, next = 0
    function sample(now) {
      raf = 0
      if (document.hidden) return
      if (last && now - last > 36) slow++
      last = now
      if (++frames < 19) raf = requestAnimationFrame(sample)
      else {
        strikes = slow >= 9 ? strikes + 1 : 0
        if (strikes >= 2) setLight(true)
        next = now + 500
      }
    }
    function start() {
      if (raf || document.hidden || performance.now() < next) return
      last = slow = frames = 0
      raf = requestAnimationFrame(sample)
    }
    const events = ['scroll','pointerdown','keydown','hashchange']
    events.forEach(name => window.addEventListener(name, start, { passive:true }))
    return () => {
      cancelAnimationFrame(raf)
      events.forEach(name => window.removeEventListener(name, start))
    }
  }, [mode])
  return mode
}

// Let the browser capture only the visible viewport. Commit React changes
// inside the snapshot callback so focus and the final scroll position agree.
let transition
export function changeView(kind, update) {
  const root = document.documentElement
  if (preference.matches || root.dataset.motion !== 'full' || !document.startViewTransition) {
    update()
    return
  }
  transition?.skipTransition()
  root.dataset.transition = kind
  const current = document.startViewTransition(() => flushSync(update))
  // Skipping a snapshot rejects ready, even though the DOM update succeeds.
  current.ready.catch(error => {
    if (error.name !== 'AbortError') console.warn('View transition unavailable', error)
  })
  transition = current
  return current.finished.finally(() => {
    if (transition === current) {
      delete root.dataset.transition
      transition = null
    }
  })
}

// Animate only surviving results, by a bounded distance even for long lists.
// Use layout coordinates so rapid typing never measures an in-flight transform.
export function useReorder(key) {
  const mode = useMotion()
  const ref = useRef(null)
  const positions = useRef(new Map())
  useLayoutEffect(() => {
    const animations = []
    const prev = positions.current
    const items = [...(ref.current?.children ?? [])]
    const next = new Map()
    if (mode === 'full') {
      for (const el of items) next.set(el, [el.offsetLeft, el.offsetTop])
      for (const [el, [x,y]] of next) {
        if (!prev.size || y > innerHeight + scrollY) continue
        const [oldX, oldY] = prev.get(el) ?? [x, y + 8]
        if (x === oldX && y === oldY) continue
        const limit = n => Math.sign(n) * Math.min(24, Math.abs(n))
        animations.push(el.animate([{transform:'translate('+limit(oldX-x)+'px,'+limit(oldY-y)+'px)',opacity:.55},
          {transform:'none',opacity:1}], {duration:180,easing:'ease-out'}))
      }
    }
    positions.current = next
    return () => animations.forEach(a => a.cancel())
  }, [key,mode])
  return ref
}

// One highlight moves between the measured labels, including wrapped rows.
export function useIndicator(selection, selector = '.is-on') {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return
    const item = host.querySelector(selector)
    host.toggleAttribute('data-indicator', !!item)
    if (!item) return
    const measure = () => {
      host.style.setProperty('--x', item.offsetLeft+'px')
      host.style.setProperty('--y', item.offsetTop+'px')
      host.style.setProperty('--w', item.offsetWidth+'px')
      host.style.setProperty('--h', item.offsetHeight+'px')
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    for (const child of host.children) observer.observe(child)
    return () => observer.disconnect()
  }, [selection,selector])
  return ref
}
