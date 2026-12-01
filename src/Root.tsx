import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import App from './App.tsx'
import { CasePage } from './components/CasePage.tsx'
import { ROUTE_EVENT, caseSlug, popY } from './lib/router.ts'
import { ScrollTrigger } from './lib/gsap.ts'
import { anchorY, scrollToY, settleAt } from './lib/scroll.ts'

const hashY = () => {
  const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
  return el ? anchorY(el) : null
}

/**
 * Tiny router: /projekter/:slug renders the case page, everything else the homepage. Re-renders on navigate() and Back/Forward.
 * Scroll rules (history.scrollRestoration is manual, see initScroll): a new page opens at its #hash section or the top; Back/Forward
 * returns to the exact y saved in the history entry, falling back to the hash, then the top.
 */
export function Root() {
  const [path, setPath] = useState(location.pathname)
  const last = useRef(location.pathname)
  const target = useRef<(() => number | null) | null>(location.hash ? hashY : null)
  useEffect(() => {
    const sync = (e: Event) => {
      const pop = e.type === 'popstate'
      const y = pop ? popY() : null
      const to = y != null ? () => y : location.hash ? hashY : () => 0
      if (last.current !== location.pathname) target.current = to
      else if (pop) { const v = to(); if (v != null) scrollToY(v) } // same page (hash entries): glide
      last.current = location.pathname
      setPath(location.pathname)
    }
    addEventListener(ROUTE_EVENT, sync)
    addEventListener('popstate', sync)
    // a child may have navigated (redirect) before this listener existed
    if (location.pathname !== last.current) sync(new Event(ROUTE_EVENT))
    return () => { removeEventListener(ROUTE_EVENT, sync); removeEventListener('popstate', sync) }
  }, [])
  // runs after the new page is in the DOM, before it paints: no flash of the old scroll position
  useLayoutEffect(() => {
    const t = target.current
    target.current = null
    if (!t) return
    const stop = settleAt(t)
    ScrollTrigger.refresh()
    return stop
  }, [path])
  const slug = caseSlug(path)
  return slug ? <CasePage key={slug} slug={slug} /> : <App />
}
