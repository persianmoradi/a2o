import { useLayoutEffect, useRef } from 'react'
import type { Img } from '../content'
import { isDesktop, isFinePointer, reducedMotion } from '../lib/env'
import { gsap } from '../lib/gsap'
import { Reveal } from './ui'

type Props = {
  img: Img
  /** Tailwind aspect-ratio classes for the frame, e.g. "aspect-[4/5] lg:aspect-[5/6]" */
  ratio: string
  sizes: string
  /** override of the content focal point */
  pos?: string
  /** subtle zoom on hover-capable devices (parent needs the `group` class) */
  hoverZoom?: boolean
  /** gentle scroll parallax inside the frame (desktop, fine pointer, no reduced motion); default on */
  parallax?: boolean
  i?: number
  className?: string
}

/**
 * Photo frame: space is reserved by the ratio box (no layout shift) and the image is always lazy. On desktop the image is held at
 * 1.12 scale and drifts +-5% of its height as the frame crosses the viewport (scrubbed, transform only, never reveals an edge).
 */
export function Photo({ img, ratio, sizes, pos, hoverZoom, parallax = true, i, className = '' }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !wrap.current || !parallax || reducedMotion() || !isDesktop() || !isFinePointer()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { yPercent: -5, scale: 1.12 }, {
        yPercent: 5, scale: 1.12, ease: 'none', force3D: true,
        scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      })
    })
    return () => ctx.revert()
  }, [parallax])
  const srcSet = img.widths.map((w) => `/photos/${img.name}-${w}.webp ${w}w`).join(', ')
  const src = `/photos/${img.name}-${img.widths[img.widths.length > 1 ? 1 : 0]}.webp`
  return (
    <Reveal i={i} className={`${ratio} overflow-hidden bg-paper-2 ${className}`}>
      <div ref={wrap} className={`h-full w-full ${hoverZoom ? '[@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-[600ms] [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-[1.03]' : ''}`}>
        <img
          ref={ref} src={src} srcSet={srcSet} sizes={sizes} width={img.w} height={img.h} alt={img.alt}
          loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: pos ?? img.pos }}
        />
      </div>
    </Reveal>
  )
}
