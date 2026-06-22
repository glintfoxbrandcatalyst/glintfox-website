"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function SmoothScroll() {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,         // Standard natural scrolling duration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,  // Natural scroll multiplier
      autoRaf: false,        // Synchronized to GSAP ticker
    })

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on("scroll", () => {
      ScrollTrigger.update()
    })

    const updateRaf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateRaf)
    gsap.ticker.lagSmoothing(0)

    // Call ScrollTrigger.refresh() on window load to ensure everything is aligned
    const handleLoad = () => {
      ScrollTrigger.refresh()
    }

    if (document.readyState === "complete") {
      ScrollTrigger.refresh()
    } else {
      window.addEventListener("load", handleLoad)
    }

    return () => {
      gsap.ticker.remove(updateRaf)
      window.removeEventListener("load", handleLoad)
      lenis.destroy()
    }
  }, [])

  return null
}
