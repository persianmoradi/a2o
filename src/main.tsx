import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Root } from './Root.tsx'
import { initScroll } from './lib/scroll.ts'
import { initHistory } from './lib/router.ts'

// one smooth-scroll + ScrollTrigger loop for the app's whole lifetime (survives route changes)
initScroll()
initHistory()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
