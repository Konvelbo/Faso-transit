import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect } from 'react'

let registered = false

declare global {
  interface Window {
    __fasoLenis?: Lenis
  }
}

export function getMotionTools() {
  if (typeof window !== 'undefined' && !registered) {
    gsap.registerPlugin(CustomEase, ScrollTrigger)
    CustomEase.create('playa-ease', '0.215, 0.61, 0.355, 1')
    gsap.defaults({ ease: 'playa-ease', duration: 0.72 })
    registered = true
  }
  return { gsap, ScrollTrigger }
}

export function scrollToTarget(target: string | number) {
  if (typeof window === 'undefined') return
  const lenis = window.__fasoLenis
  if (typeof target === 'string') {
    const el = document.querySelector<HTMLElement>(target)
    if (!el) return
    if (lenis) {
      lenis.scrollTo(el, { offset: -76, duration: 1.05 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    return
  }
  if (lenis) {
    lenis.scrollTo(target, { duration: 0.9 })
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' })
  }
}

export function refreshScrollTriggers() {
  if (typeof window === 'undefined') return
  const { ScrollTrigger: st } = getMotionTools()
  window.__fasoLenis?.resize()
  st.refresh()
}

export function usePlayaLenis() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const { gsap: g, ScrollTrigger: st } = getMotionTools()

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1.1,
      smoothWheel: true,
      autoRaf: false,
      respectReducedMotion: false,
    })
    window.__fasoLenis = lenis

    const onScroll = () => st.update()
    lenis.on('scroll', onScroll)

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000)
    }
    g.ticker.add(tickerFn)
    g.ticker.lagSmoothing(0)

    const onResize = () => {
      lenis.resize()
      st.refresh()
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      g.ticker.remove(tickerFn)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      delete window.__fasoLenis
    }
  }, [])
}
