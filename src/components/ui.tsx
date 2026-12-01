import { useLayoutEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { reducedMotion } from '../lib/env'
import { gsap, ScrollTrigger } from '../lib/gsap'

// eslint-disable-next-line
export const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Brand logo: the original 300x300 PNG (untouched) cropped with CSS only. The mark's non-white pixels span x 51..248, y 84..189
 * (measured); the window keeps 6 source px of clear white on every side: x 45..254 (210 wide), y 78..195 (118 tall).
 * --s is the rendered size of one source pixel. The white remainder vanishes via multiply against the opaque surface behind.
 */
const CROP = { x: 45, y: 78, w: 210, h: 118 } as const
export function Logo({ size, className = '', bg = 'var(--color-paper)', glass }: { size: 'header' | 'footer'; className?: string; bg?: string; glass?: { dark: boolean } }) {
  const alt = 'A2O Anlæg & Entreprise'
  const scale = size === 'header' ? '[--s:0.53px] lg:[--s:0.66px]' : '[--s:0.66px]'
  const box = { width: `calc(${CROP.w} * var(--s))`, height: `calc(${CROP.h} * var(--s))` }
  const pos = { width: 'calc(300 * var(--s))', height: 'calc(300 * var(--s))', left: `calc(${-CROP.x} * var(--s))`, top: `calc(${-CROP.y} * var(--s))` }
  // on glass the logo is keyed transparent: navy for light glass, off-white for dark glass, crossfaded by opacity
  if (glass) {
    const layer = 'pointer-events-none absolute max-w-none transition-opacity duration-300'
    return (
      <span className={`relative block shrink-0 overflow-hidden ${scale} ${className}`} style={box}>
        <img src="/brand/a2o-logo-transparent.png" width={300} height={300} alt={alt} decoding="async" className={layer} style={{ ...pos, opacity: glass.dark ? 0 : 1 }} />
        <img src="/brand/a2o-logo-light.png" width={300} height={300} alt="" aria-hidden decoding="async" className={layer} style={{ ...pos, opacity: glass.dark ? 1 : 0 }} />
      </span>
    )
  }
  return (
    <span className={`relative block shrink-0 overflow-hidden isolate ${scale} ${className}`} style={{ ...box, background: bg }}>
      <img src="/brand/a2o-logo-original.png" width={300} height={300} alt={alt} decoding="async" className="pointer-events-none absolute max-w-none mix-blend-multiply" style={pos} />
    </span>
  )
}

/*
 * Reveal system (GSAP ScrollTrigger). Opacity 0 -> 1, y 20 -> 0, 0.8 s, once, from 90% of the viewport, stagger 0.08 s via the `i` index.
 * Only transform and opacity animate. Anything already in view, or already scrolled past (anchor jumps, restored scroll, fast
 * flicks), is revealed on creation. Inline styles are cleared once settled, so no element keeps a compositor layer. With reduced
 * motion nothing is hidden or animated.
 */
export function useReveal<T extends HTMLElement>(i: number) {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y: 20 })
      let done = false
      const show = () => {
        if (done) return
        done = true
        gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', delay: i * 0.08, clearProps: 'opacity,transform' })
      }
      const st = ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: show })
      if (st.progress > 0) show()
    })
    return () => ctx.revert()
  }, [i])
  return ref
}

type Tag = 'div' | 'h2' | 'h3' | 'p' | 'li' | 'dl'

export function Reveal({ children, delay = 0, i, className = '', as: Tag = 'div', style }: { children: ReactNode; delay?: number; i?: number; className?: string; as?: Exclude<Tag, 'h2'>; style?: CSSProperties }) {
  const ref = useReveal<HTMLElement>(i ?? Math.round(delay / 0.08))
  const T = Tag as ElementType
  return <T ref={ref} className={className} style={style}>{children}</T>
}

/** Section headings. Same reveal, multi-line safe. */
export function Mask({ children, className = '', as: Tag = 'h2' }: { children: ReactNode; className?: string; as?: 'h2' | 'h3' | 'p'; delay?: number }) {
  const ref = useReveal<HTMLElement>(1)
  const T = Tag as ElementType
  return <T ref={ref} className={className}>{children}</T>
}

/** Plain section label (real copy from content.ts). */
export function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <Reveal i={0} className={`t-mono mb-5 ${dark ? 'text-on-navy-muted' : 'text-signal-ink'}`}>{children}</Reveal>
  )
}


/** Marks content that is a stand-in until the client supplies the real thing. */
export function Ph({ children = 'Pladsholder', dark = false }: { children?: ReactNode; dark?: boolean }) {
  return (
    <span className={`t-mono inline-flex items-center border border-dashed px-2 py-0.5 ${dark ? 'border-on-navy-muted text-on-navy-muted' : 'border-signal-ink text-signal-ink'}`}>{children}</span>
  )
}
