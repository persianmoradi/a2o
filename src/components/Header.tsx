import { useEffect, useRef, useState } from 'react'
import { company, nav as links } from '../content'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { headerHeight, startScroll, stopScroll } from '../lib/scroll'
import { onLinkClick } from '../lib/router'
import { Logo } from './ui'

export function Header({ home = true }: { home?: boolean }) {
  // off the homepage the section links point back to / and are routed client-side
  const to = (h: string) => (home ? h : `/${h}`)
  const click = (h: string) => (e: React.MouseEvent<HTMLAnchorElement>) => { if (!home) onLinkClick(e, to(h)) }
  const [open, setOpen] = useState(false)
  // a touch more opaque once the page has scrolled under the bar
  const [solid, setSolid] = useState(false)
  // dark glass only while the hero (home page) is under the bar; everywhere else the page is light
  const [overHero, setOverHero] = useState(home)
  // header state is driven by ScrollTrigger (no scroll listener): `solid` once the page has moved, `overHero` while the hero is under the bar
  useEffect(() => {
    const hero = home ? document.getElementById('top') : null
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 24, end: 'max', onToggle: (s) => setSolid(s.isActive), onRefresh: (s) => setSolid(s.isActive) })
      if (hero) ScrollTrigger.create({ trigger: hero, start: 'top top', end: () => `bottom top+=${headerHeight()}`, invalidateOnRefresh: true, onToggle: (s) => setOverHero(s.isActive), onRefresh: (s) => setOverHero(s.isActive) })
    })
    return () => ctx.revert()
  }, [home])
  const btn = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const close = (refocus: boolean) => { setOpen(false); if (refocus) btn.current?.focus({ preventScroll: true }) }
  // smooth scrolling pauses while the menu is open, and always resumes
  useEffect(() => {
    if (!open) return
    stopScroll()
    nav.current?.querySelector('a')?.focus({ preventScroll: true })
    // the page behind the open menu is not reachable by keyboard or assistive tech
    const behind = [...document.querySelectorAll<HTMLElement>('main, footer')]
    behind.forEach((el) => { el.inert = true })
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') close(true) }
    const wide = matchMedia('(min-width: 1024px)')
    const onWide = () => { if (wide.matches) setOpen(false) }
    addEventListener('keydown', esc)
    wide.addEventListener('change', onWide)
    return () => { startScroll(); behind.forEach((el) => { el.inert = false }); removeEventListener('keydown', esc); wide.removeEventListener('change', onWide) }
  }, [open])
  return (
    <header data-solid={solid} className={`${overHero ? 'glass-dark on-navy text-on-navy' : 'glass text-navy'} glass-fade fixed inset-x-0 top-0 z-40 h-[var(--header-h)]`}>
      <div className="wrap flex h-full items-center justify-between">
        <a href={home ? '#top' : '/'} onClick={(e) => { if (!home) { onLinkClick(e, '/') } }} className="block h-full" aria-label="A2O Anlæg og Entreprise, til toppen"><Logo size="header" glass={{ dark: overHero }} /></a>
        <nav aria-label="Hovedmenu" className="hidden items-center gap-8 lg:flex xl:gap-12">
          {links.map(({ label: l, href: h }) => <a key={h} href={to(h)} onClick={click(h)} className="link inline-flex min-h-11 min-w-11 items-center justify-center font-mono text-[length:var(--fs-nav)] font-medium tracking-[0.12em] uppercase">{l}</a>)}
        </nav>
        <a href={company.tel} className="t-mono link hidden min-h-11 items-center lg:inline-flex" aria-label={`Ring til ${company.phone}`}>{company.phone}</a>
        <div className="-mr-2 flex items-center lg:hidden">
          <a href={company.tel} className="t-mono inline-flex min-h-11 min-w-11 items-center justify-center px-3" aria-label={`Ring til ${company.phone}`}>Ring</a>
          <button ref={btn} type="button" className="t-mono inline-flex min-h-11 min-w-11 items-center justify-center px-3" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>{open ? 'Luk' : 'Menu'}</button>
        </div>
      </div>
      {open && (
        <nav ref={nav} id="mobile-nav" aria-label="Mobilmenu" className={`absolute inset-x-0 top-full border-b shadow-[0_12px_24px_-12px_rgb(11_38_78/0.25)] ${overHero ? 'border-on-navy/15 bg-navy text-on-navy' : 'border-line bg-paper text-navy'}`}>
          <ul className="wrap py-2">
            {links.map(({ label: l, href: h }) => (
              <li key={h}><a href={to(h)} onClick={(e) => { close(true); startScroll(); click(h)(e) }} className="flex min-h-12 items-center border-b border-current/15 font-mono text-[1rem] font-medium tracking-[0.12em] uppercase last:border-b-0">{l}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
