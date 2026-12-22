import { useEffect, useRef } from 'react'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useTitle(title) {
  useEffect(() => {
    document.title = title.includes('Northlane') ? title : `${title} | Northlane Design Agency`
  }, [title])
}

/* calls cb(element) on scroll and resize, at most once per frame */
export function useScrollFrame(cb) {
  const ref = useRef(null)
  const saved = useRef(cb)
  useEffect(() => { saved.current = cb })
  useEffect(() => {
    let raf = 0
    const run = () => { raf = 0; if (ref.current) saved.current(ref.current) }
    const ask = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [])
  return ref
}

export const clamp = (n) => Math.min(1, Math.max(0, n))
