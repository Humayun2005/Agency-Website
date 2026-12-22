import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { reducedMotion } from './hooks.js'

let lenis

/* Smooth wheel scrolling. Touch scrolling stays native, and it is off for reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return
    lenis = new Lenis({ autoRaf: true, lerp: 0.12, prevent: (n) => !!n.closest?.('dialog, nav, textarea') })
    return () => { lenis.destroy(); lenis = undefined }
  }, [])
}

export function toTop(instant) {
  if (lenis) lenis.scrollTo(0, { immediate: instant, force: true })
  else window.scrollTo({ top: 0, behavior: 'instant' })
}
