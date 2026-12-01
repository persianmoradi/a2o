import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** One registration point: every module imports gsap and ScrollTrigger from here. */
gsap.registerPlugin(ScrollTrigger)
// iOS: the URL bar collapsing resizes the viewport on every scroll; refreshing on that makes triggers jump
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger }
