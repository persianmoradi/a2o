import Lenis from 'lenis'
import { reducedMotion } from './env'
import { gsap, ScrollTrigger } from './gsap'

/**
 * One Lenis instance for the whole app (it survives route changes), driven by gsap.ticker so Lenis, ScrollTrigger and every
 * scrubbed tween share a single rAF loop. Disabled entirely under prefers-reduced-motion (native scroll + CSS scroll-padding).
 * Touch keeps native momentum (syncTouch off); Lenis only smooths wheel input. It never cancels the wheel event.
 */
let lenis: Lenis | null = null

export const getLenis = () => lenis
export const headerHeight = () => document.querySelector('header')?.getBoundingClientRect().height ?? 56
/** Gap between the header and a section it scrolls to; matches html scroll-padding-top. */
const ANCHOR_GAP = 8

export function initScroll(): () => void {
  if (lenis) return () => {}
  history.scrollRestoration = 'manual'
  let off: (() => void) | undefined
  if (!reducedMotion()) {
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, syncTouch: false, smoothWheel: true, autoRaf: false })
    lenis = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    off = () => { gsap.ticker.remove(tick); l.destroy(); lenis = null }
  }
  // font swaps move every trigger position; measure again once they settle
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => { off?.() }
}

/** Absolute page y that puts `el` just below the header. */
export const anchorY = (el: Element) => (el.id === 'top' ? 0 : Math.max(0, el.getBoundingClientRect().top + scrollY - headerHeight() - ANCHOR_GAP))

const ease = gsap.parseEase('power3.inOut')

/** Calm glide to an absolute y: longer trips take a little longer, never more than ~1.9s. Native smooth scroll without Lenis (unless reduced motion). */
export function scrollToY(y: number, opts: { immediate?: boolean } = {}) {
  if (lenis) {
    lenis.resize() // the page may have just changed height (route change): re-measure so the scroll limit isn't stale
    const dist = Math.abs(y - lenis.scroll)
    lenis.scrollTo(y, { immediate: !!opts.immediate, duration: Math.min(1.9, Math.max(0.9, 0.7 + dist / 3200)), easing: (t) => ease(t), force: true })
  } else scrollTo({ top: y, behavior: opts.immediate || reducedMotion() ? 'instant' : 'smooth' })
}

export const jumpToY = (y: number) => scrollToY(y, { immediate: true })

/**
 * Jump to a position, then re-apply it once fonts and layout settle, unless the visitor has already taken over the scroll.
 * Returns a cleanup. `getY` is re-evaluated each time so it follows layout changes.
 */
export function settleAt(getY: () => number | null): () => void {
  const evs = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  let moved = false
  const stop = () => { moved = true }
  for (const ev of evs) addEventListener(ev, stop, { passive: true, once: true })
  const go = () => { if (moved) return; const y = getY(); if (y != null) jumpToY(y) }
  go()
  document.fonts?.ready.then(go)
  const t = setTimeout(go, 500)
  return () => { clearTimeout(t); for (const ev of evs) removeEventListener(ev, stop) }
}

export const stopScroll = () => lenis?.stop()
export const startScroll = () => lenis?.start()
