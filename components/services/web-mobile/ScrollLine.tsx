"use client"

import React, { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export const LINE_RECALC_EVENT = "glintfox:line-recalc"

interface PathGeometry {
  width: number
  height: number
  d: string
  startPoint: { x: number; y: number }
}

function buildPath(root: HTMLElement): PathGeometry | null {
  const rootRect = root.getBoundingClientRect()
  const width = Math.round(rootRect.width)
  const height = Math.round(Math.max(root.scrollHeight, rootRect.height))

  if (width <= 0 || height <= 0) return null

  const relRect = (selector: string) => {
    const el = root.querySelector<HTMLElement>(selector)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return {
      top: r.top - rootRect.top,
      bottom: r.bottom - rootRect.top,
      left: r.left - rootRect.left,
      right: r.right - rootRect.left,
      width: r.width,
      height: r.height,
      cx: r.left - rootRect.left + r.width / 2,
      cy: r.top - rootRect.top + r.height / 2,
    }
  }

  // Mobile (< 768px): clean vertical path in the left margin, never crossing text
  if (width < 768) {
    const x = 20
    const startY = 84
    const ctaRect = relRect('[data-line-cta="closing-button"]')
    const endY = ctaRect
      ? Math.max(startY + 80, ctaRect.cy)
      : Math.max(startY + 80, height - 32)
    return {
      width,
      height,
      d: `M ${x} ${startY} L ${x} ${endY.toFixed(1)}`,
      startPoint: { x, y: startY },
    }
  }

  // Tablet & Desktop (>= 768px): measure hero, process rail, and closing CTA
  const heroAvoid = relRect('[data-line-avoid="hero-content"]')
  const railRect = relRect('[data-line-rail="how-we-work"]')
  const ctaRect = relRect('[data-line-cta="closing-button"]')

  const heroTop = heroAvoid?.top ?? 160
  const heroBottom = heroAvoid?.bottom ?? Math.min(height - 140, 560)
  const heroLeft = heroAvoid?.left ?? width * 0.2
  const heroRight = heroAvoid?.right ?? width * 0.8

  // Guaranteed clear outer gutters on both sides (works from 768px through 1440px+)
  const rightSpace = width - heroRight
  const rightGutter = Math.min(
    width - 24,
    Math.max(heroRight + 28, heroRight + rightSpace * 0.48)
  )
  const leftGutter = Math.max(22, Math.min(36, heroLeft - 28))

  const startX = Math.min(width - 20, rightGutter + Math.min(24, rightSpace * 0.16))
  const startY = 64

  const clearBelowHero = heroBottom + 44
  const sweepY = Math.min(height - 120, clearBelowHero)
  const settleY = Math.min(height - 60, sweepY + 76)
  const midHeroY = heroTop + (heroBottom - heroTop) * 0.45
  const spanX = rightGutter - leftGutter

  const segments: string[] = [
    `M ${startX.toFixed(1)} ${startY.toFixed(1)}`,
    // Descend along right gutter outside hero content
    `C ${(rightGutter + 22).toFixed(1)} ${midHeroY.toFixed(1)}, ${(rightGutter + 10).toFixed(1)} ${(heroBottom + 10).toFixed(1)}, ${(rightGutter - 8).toFixed(1)} ${sweepY.toFixed(1)}`,
    // Sweep underneath hero content toward the left outer gutter
    `C ${(rightGutter - spanX * 0.34).toFixed(1)} ${(sweepY + 52).toFixed(1)}, ${(leftGutter + spanX * 0.34).toFixed(1)} ${(sweepY + 12).toFixed(1)}, ${leftGutter.toFixed(1)} ${settleY.toFixed(1)}`,
  ]

  let currentX = leftGutter
  let currentY = settleY

  // Connect cleanly into the "How we work" step rail if present
  if (railRect && railRect.top > currentY + 60) {
    const railX = railRect.cx
    const entryStart = Math.max(currentY + 24, railRect.top - 52)
    segments.push(`L ${currentX.toFixed(1)} ${entryStart.toFixed(1)}`)
    segments.push(
      `C ${currentX.toFixed(1)} ${(entryStart + 28).toFixed(1)}, ${railX.toFixed(1)} ${(railRect.top - 26).toFixed(1)}, ${railX.toFixed(1)} ${railRect.top.toFixed(1)}`
    )
    segments.push(`L ${railX.toFixed(1)} ${railRect.bottom.toFixed(1)}`)

    // Glide back to left outer gutter below the process section so subsequent sections stay clear
    const exitEnd = Math.min(height - 140, railRect.bottom + 56)
    segments.push(
      `C ${railX.toFixed(1)} ${(railRect.bottom + 28).toFixed(1)}, ${leftGutter.toFixed(1)} ${(exitEnd - 24).toFixed(1)}, ${leftGutter.toFixed(1)} ${exitEnd.toFixed(1)}`
    )
    currentX = leftGutter
    currentY = exitEnd
  }

  // Closing CTA: stay in the left outer gutter until below the heading, then loop around the button
  if (ctaRect && ctaRect.top > currentY + 40) {
    const padX = 16
    const padY = 12
    const rx = ctaRect.width / 2 + padX
    const ry = ctaRect.height / 2 + padY
    const leftX = ctaRect.cx - rx
    const rightX = ctaRect.cx + rx
    const topY = ctaRect.cy - ry
    const bottomY = ctaRect.cy + ry

    const turnY = Math.max(currentY + 20, ctaRect.top - 12)
    segments.push(`L ${currentX.toFixed(1)} ${turnY.toFixed(1)}`)
    // Enter horizontally into the left edge of the button loop (never crossing the heading above)
    segments.push(
      `C ${currentX.toFixed(1)} ${ctaRect.cy.toFixed(1)}, ${(leftX - 36).toFixed(1)} ${ctaRect.cy.toFixed(1)}, ${leftX.toFixed(1)} ${ctaRect.cy.toFixed(1)}`
    )
    // Clockwise rounded loop around the "Start a project" button
    segments.push(
      `C ${leftX.toFixed(1)} ${(ctaRect.cy - ry * 0.92).toFixed(1)}, ${(ctaRect.cx - rx * 0.52).toFixed(1)} ${topY.toFixed(1)}, ${ctaRect.cx.toFixed(1)} ${topY.toFixed(1)}`
    )
    segments.push(
      `C ${(ctaRect.cx + rx * 0.52).toFixed(1)} ${topY.toFixed(1)}, ${rightX.toFixed(1)} ${(ctaRect.cy - ry * 0.92).toFixed(1)}, ${rightX.toFixed(1)} ${ctaRect.cy.toFixed(1)}`
    )
    segments.push(
      `C ${rightX.toFixed(1)} ${(ctaRect.cy + ry * 0.92).toFixed(1)}, ${(ctaRect.cx + rx * 0.52).toFixed(1)} ${bottomY.toFixed(1)}, ${ctaRect.cx.toFixed(1)} ${bottomY.toFixed(1)}`
    )
    segments.push(
      `C ${(ctaRect.cx - rx * 0.52).toFixed(1)} ${bottomY.toFixed(1)}, ${leftX.toFixed(1)} ${(ctaRect.cy + ry * 0.92).toFixed(1)}, ${leftX.toFixed(1)} ${ctaRect.cy.toFixed(1)}`
    )
  } else {
    segments.push(`L ${currentX.toFixed(1)} ${(height - 24).toFixed(1)}`)
  }

  return {
    width,
    height,
    d: segments.join(" "),
    startPoint: { x: startX, y: startY },
  }
}

export function ScrollLine() {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const [geometry, setGeometry] = useState<PathGeometry | null>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const root = svg.closest<HTMLElement>("[data-scroll-line-root]")
    if (!root) return

    let rafId = 0

    const recalculate = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const next = buildPath(root)
        if (!next) return
        setGeometry((prev) => {
          if (
            prev &&
            prev.width === next.width &&
            prev.height === next.height &&
            prev.d === next.d
          ) {
            return prev
          }
          return next
        })
        ScrollTrigger.refresh()
      })
    }

    recalculate()

    let cancelled = false
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) recalculate()
      })
    }

    const resizeObserver = new ResizeObserver(() => {
      recalculate()
    })
    resizeObserver.observe(root)

    const heroAvoid = root.querySelector<HTMLElement>('[data-line-avoid="hero-content"]')
    if (heroAvoid) resizeObserver.observe(heroAvoid)

    const handleResize = () => recalculate()
    const handleCustomRecalc = () => recalculate()

    window.addEventListener("resize", handleResize, { passive: true })
    window.addEventListener(LINE_RECALC_EVENT, handleCustomRecalc)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      window.removeEventListener("resize", handleResize)
      window.removeEventListener(LINE_RECALC_EVENT, handleCustomRecalc)
    }
  }, [])

  useEffect(() => {
    const path = pathRef.current
    const svg = svgRef.current
    if (!path || !svg || !geometry) return

    const root = svg.closest<HTMLElement>("[data-scroll-line-root]")
    if (!root) return

    const totalLength = path.getTotalLength()
    if (!Number.isFinite(totalLength) || totalLength <= 0) return

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReducedMotion) {
      path.style.strokeDasharray = "none"
      path.style.strokeDashoffset = "0"
      return
    }

    const initialVisible = Math.min(totalLength * 0.14, 380)
    const startOffset = Math.max(0, totalLength - initialVisible)

    path.style.strokeDasharray = `${totalLength}`

    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDashoffset: startOffset },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        }
      )
    }, root)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [geometry])

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      width={geometry?.width ?? 1}
      height={geometry?.height ?? 1}
      viewBox={
        geometry ? `0 0 ${geometry.width} ${geometry.height}` : "0 0 1 1"
      }
      fill="none"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
    >
      {geometry && (
        <>
          <path
            d={geometry.d}
            stroke="var(--wm-blue)"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={pathRef}
            d={geometry.d}
            stroke="var(--wm-blue-light)"
            strokeOpacity="0.88"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={geometry.startPoint.x}
            cy={geometry.startPoint.y}
            r="3.5"
            fill="#050507"
            stroke="var(--wm-blue-light)"
            strokeWidth="1.75"
          />
        </>
      )}
    </svg>
  )
}
