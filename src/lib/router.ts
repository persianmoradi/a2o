
/** Minimal client router: pushState + a custom event so main.tsx re-renders on both navigate() and back/forward. */
export const ROUTE_EVENT = 'a2o:route'

export const caseSlug = (path = location.pathname): string | null => {
  const m = /^\/projekter\/([^/]+)\/?$/.exec(path)
  return m ? decodeURIComponent(m[1]) : null
}

/*
 * Scroll memory. Every history entry carries a key; the y each entry was left at is kept in sessionStorage, so Back/Forward land
 * on the exact pixel (history.scrollRestoration is manual because the page is client-rendered and Lenis owns scrolling).
 */
const STORE = 'a2o:y'
const uid = () => Math.random().toString(36).slice(2)
const read = (): Record<string, number> => { try { return JSON.parse(sessionStorage.getItem(STORE) ?? '{}') } catch { return {} } }
const write = (k: string, y: number) => { try { sessionStorage.setItem(STORE, JSON.stringify({ ...read(), [k]: y })) } catch { /* private mode: restore falls back to the hash or the top */ } }
const keyOf = (): string => ((history.state as { key?: string } | null)?.key) ?? ''
let cur = ''
export function initHistory() {
  if (!keyOf()) history.replaceState({ ...(history.state as object | null), key: uid() }, '')
  cur = keyOf()
}
/** pushState that first records where the current entry was left. */
export function pushEntry(href: string) {
  write(cur, Math.round(scrollY))
  history.pushState({ key: (cur = uid()) }, '', href)
}
/** Change the current entry's URL without touching its key. */
export const replaceUrl = (href: string) => history.replaceState(history.state, '', href)
/** On popstate: stores the y of the entry being left and returns the y saved for the entry being entered (null if unknown). */
export function popY(): number | null {
  write(cur, Math.round(scrollY))
  cur = keyOf()
  const y = read()[cur]
  return typeof y === 'number' ? y : null
}

export function navigate(href: string, opts: { replace?: boolean } = {}) {
  if (opts.replace) replaceUrl(href)
  else pushEntry(href)
  dispatchEvent(new Event(ROUTE_EVENT))
}

/** Same-tab internal link click handler: lets modified clicks through to the browser. */
export function onLinkClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
  e.preventDefault()
  navigate(href)
}
