"use client"

import React, { useEffect, useRef, useState } from "react"

export function SmokeCursor() {
  const containerRef = useRef<HTMLDivElement>(null)
  const simulationRef = useRef<any>(null)
  
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)

  // Tracker refs for high-performance updates
  const mouseRef = useRef({ x: 0, y: 0 })
  const lastMouseRef = useRef({ x: 0, y: 0 })
  const dotRef = useRef({ x: 0, y: 0 })
  const ringRef = useRef({ x: 0, y: 0 })

  const isHoveredRef = useRef(false)
  const isMouseDownRef = useRef(false)
  const isVisibleRef = useRef(false)
  const currentScaleRef = useRef(1.0)
  const currentOpacityRef = useRef(0.0)

  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    // Only activate custom cursor if device has a fine pointer (mouse/trackpad)
    const mediaQuery = window.matchMedia("(pointer: fine)")
    if (!mediaQuery.matches) return

    setShouldRender(true)
    document.body.classList.add("custom-cursor-active")

    return () => {
      document.body.classList.remove("custom-cursor-active")
    }
  }, [])

  useEffect(() => {
    if (!shouldRender) return

    const container = containerRef.current
    if (!container) return

    // Dynamic import to prevent SSR errors and resolve Webpack ES module defaults correctly
    import("webgl-fluid-enhanced").then((module) => {
      const WebGLFluidEnhanced = module.default
      const simulation = new WebGLFluidEnhanced(container)
      simulationRef.current = simulation

      // WebGLFluidEnhanced overrides the container styling with relative positioning.
      // We restore fixed positioning so it overlays the entire webpage correctly.
      container.style.position = "fixed"
      container.style.inset = "0"
      container.style.width = "100vw"
      container.style.height = "100vh"
      container.style.display = "block"
      container.style.pointerEvents = "none"

      // Apply the same fixed fullscreen overlay styles directly to the canvas to guarantee dimensions.
      const canvas = container.querySelector("canvas")
      if (canvas) {
        canvas.style.position = "fixed"
        canvas.style.inset = "0"
        canvas.style.width = "100vw"
        canvas.style.height = "100vh"
        canvas.style.display = "block"
        canvas.style.pointerEvents = "none"
      }

      simulation.setConfig({
        simResolution: 228,
        dyeResolution: 456,
        densityDissipation: 4.8,    // how fast it fades
        velocityDissipation: 2.8,   // how fast the flow slows down
        pressure: 0.15,
        pressureIterations: 20,
        curl: 10,                   // curliness/swirl detail
        splatRadius: 0.15,          // size of splat (broader and softer)
        splatForce: 3500,           // strength of splats
        shading: false,             // disabled to remove shiny specular highlights/flares
        colorful: false,            // disabled to strictly use our palette colors
        // brightness: 0.3,            // dim the initial dye intensity to make generation smooth and soft
        colorPalette: [
          "#7C0170",                // desaturated teal-grey
          "#00BAF5",
          "#CD0140",                // soft lavender
          "#E38900",
          "#012874"
        ],
        transparent: true,          // transparent background so site content shows through
        bloom: false,               // no neon bloom glow
        sunrays: false,
        hover: false,               // we handle interaction manually to bypass pointer-events-none
      })

      simulation.start()
    }).catch((err) => {
      console.error("Failed to load WebGL Fluid simulation:", err)
    })

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      mouseRef.current = { x, y }

      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        // Avoid initial snap jump
        dotRef.current = { x, y }
        ringRef.current = { x, y }
        lastMouseRef.current = { x, y }
      }

      // Calculate distance traveled
      const dx = x - lastMouseRef.current.x
      const dy = y - lastMouseRef.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      // Trigger fluid simulation splats on mouse move
      if (dist > 1.5 && simulationRef.current) {
        const forceX = dx * 12
        const forceY = dy * 12
        simulationRef.current.splatAtLocation(x, y, forceX, forceY)
      }

      lastMouseRef.current = { x, y }
    }

    const handleMouseLeave = () => {
      isVisibleRef.current = false
    }

    const handleMouseEnter = () => {
      isVisibleRef.current = true
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target) {
        const interactive = target.closest(
          'a, button, input, select, textarea, [role="button"], .cursor-pointer'
        )
        isHoveredRef.current = !!interactive
      }
    }

    const handleMouseDown = () => {
      isMouseDownRef.current = true
    }

    const handleMouseUp = () => {
      isMouseDownRef.current = false
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)
    window.addEventListener("mouseover", handleMouseOver)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)

    // Lerp loop for the custom cursor dot & ring
    let animationId: number
    const loop = () => {
      const targetOpacity = isVisibleRef.current ? 1.0 : 0.0
      currentOpacityRef.current += (targetOpacity - currentOpacityRef.current) * 0.12

      // Dot follows mouse
      dotRef.current.x += (mouseRef.current.x - dotRef.current.x) * 0.16
      dotRef.current.y += (mouseRef.current.y - dotRef.current.y) * 0.16

      // Ring trails with elastic delay
      ringRef.current.x += (mouseRef.current.x - ringRef.current.x) * 0.06
      ringRef.current.y += (mouseRef.current.y - ringRef.current.y) * 0.06

      // Dynamic cursor ring scaling based on hover states and mouse speed
      const rDx = mouseRef.current.x - ringRef.current.x
      const rDy = mouseRef.current.y - ringRef.current.y
      const rDist = Math.sqrt(rDx * rDx + rDy * rDy)

      const hoverScale = isHoveredRef.current ? 1.8 : 1.0
      const speedScale = Math.min(rDist * 0.012, 0.5)
      const clickScale = isMouseDownRef.current ? 0.75 : 1.0
      const targetScale = (hoverScale + speedScale) * clickScale

      currentScaleRef.current += (targetScale - currentScaleRef.current) * 0.12

      // Transform DOM elements
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${dotRef.current.x - 5}px, ${dotRef.current.y - 5}px, 0)`
        cursorDotRef.current.style.opacity = `${currentOpacityRef.current}`
      }

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringRef.current.x - 16}px, ${ringRef.current.y - 16}px, 0) scale(${currentScaleRef.current})`
        cursorRingRef.current.style.opacity = `${currentOpacityRef.current}`

        if (isHoveredRef.current) {
          cursorRingRef.current.classList.add("hovered")
        } else {
          cursorRingRef.current.classList.remove("hovered")
        }
      }

      animationId = requestAnimationFrame(loop)
    }
    animationId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      cancelAnimationFrame(animationId)
      if (simulationRef.current) {
        simulationRef.current.stop()
      }
    }
  }, [shouldRender])

  if (!shouldRender) return null

  return (
    <>
      {/* Container for the fluid simulation canvas */}
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-[9999] w-screen h-screen"
        style={{
          transform: "translate3d(0,0,0)",
          willChange: "transform",
        }}
      />
      {/* Custom Cursor Ring */}
      <div
        ref={cursorRingRef}
        className="fixed pointer-events-none z-[9999] hidden md:block opacity-0 w-8 h-8 rounded-full custom-cursor-ring"
        style={{
          left: 0,
          top: 0,
          willChange: "transform, opacity",
        }}
      />
      {/* Custom Cursor Dot */}
      <div
        ref={cursorDotRef}
        className="fixed pointer-events-none z-[10000] hidden md:block opacity-0 w-2.5 h-2.5 bg-[#0A0A0A] dark:bg-white rounded-full border border-white/60 dark:border-[#0A0A0A]/60 shadow-sm"
        style={{
          left: 0,
          top: 0,
          willChange: "transform, opacity",
        }}
      />
    </>
  )
}

export default SmokeCursor
