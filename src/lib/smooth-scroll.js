import Lenis from 'lenis'

// Inertia smooth scrolling for the whole page. Users who ask for reduced
// motion get native, unsmoothed scrolling instead.
export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

export const lenis = new Lenis(prefersReducedMotion ? { smoothWheel: false } : {})

// Modals (e.g. the certificate viewer) park the page while they are open.
// Counted so nested overlays don't resume scrolling until the last one closes.
let locks = 0

export function lockPageScroll() {
  locks += 1
  if (locks === 1) lenis.stop()
}

export function unlockPageScroll() {
  locks = Math.max(0, locks - 1)
  if (locks === 0) lenis.start()
}

export default lenis
