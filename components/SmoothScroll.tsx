"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const isDesktopFine =
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Use native hardware-accelerated touch scrolling on mobile & tablets
    if (!isDesktopFine) return

    // Initialize Lenis on desktop only
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      autoRaf: false,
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

  // Global scroll-scrub parallax effect on desktop only (native fast scroll on mobile)
  useEffect(() => {
    const isDesktopFine =
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!isDesktopFine) return

    let ctx: gsap.Context | null = null

    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        const selectors = [
          "main section h2",
          "main section h2 + p",
          "main section h3",
          "main section blockquote",
        ]

        const elements = gsap.utils.toArray<HTMLElement>(selectors.join(", "))

        elements.forEach((el, idx) => {
          // Skip elements inside pinned timelines, 3D carousels, marquees, or card stacks
          if (
            el.closest(".pin-spacer") ||
            el.closest("#story") ||
            el.closest("#process-timeline") ||
            el.closest("#testimonials") ||
            el.closest("#services") ||
            el.closest(".agency-marquee-wrap") ||
            el.closest(".parallax-item") ||
            el.closest("[data-no-scroll-parallax]") ||
            el.closest("[style*='preserve-3d']")
          ) {
            return
          }

          const tag = el.tagName.toLowerCase()
          const speed = tag === "h2" ? 24 : tag === "p" ? 16 : idx % 2 === 0 ? 18 : -14

          gsap.fromTo(
            el,
            { y: speed },
            {
              y: -speed,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                scrub: 0.6,
                start: "top 95%",
                end: "bottom 5%",
                invalidateOnRefresh: true,
              },
            }
          )
        })

        ScrollTrigger.refresh()
      })
    }, 120)

    return () => {
      clearTimeout(timer)
      ctx?.revert()
    }
  }, [pathname])

  return null
}
