import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About, Crew, Services } from './components/Story'
import { Projects } from './components/Projects'
import { Team } from './components/Team'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { anchorY, getLenis, scrollToY } from './lib/scroll'
import { pushEntry } from './lib/router'

export default function App() {
  // in-page links: glide to the section just below the header (Lenis, or native smooth scroll). Without Lenis the browser's own
  // jump is used and CSS scroll-padding supplies the offset. #main (skip link) stays native so it keeps moving focus.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.hash.length < 2 || a.hash === '#main') return
      const el = document.getElementById(decodeURIComponent(a.hash.slice(1)))
      if (!el || !getLenis()) return
      e.preventDefault()
      pushEntry(a.hash) // records where the click happened, so Back returns there
      scrollToY(anchorY(el))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed top-2 left-2 z-[60] -translate-y-24 bg-navy px-4 py-3 font-semibold text-paper focus:translate-y-0">Gå til indhold</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Crew />
        <Projects />
        <Team />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
