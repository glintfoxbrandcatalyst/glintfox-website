"use client"

import React, { useEffect, useRef, useState } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  size: number
  growth: number
  decay: number
}

export function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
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
  const particlesRef = useRef<Particle[]>([])

  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    // Only activate cursor if the device has a fine pointer (mouse/trackpad)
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

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // High DPI resizing
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      mouseRef.current = { x, y }

      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        // Avoid initial snap jump
        dotRef.current = { x, y }
        ringRef.current = { x, y }
      }

      // Calculate distance from last position to spawn particles
      const dx = x - lastMouseRef.current.x
      const dy = y - lastMouseRef.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      // Spawn particles when mouse moved at least 5px
      if (dist > 5) {
        const steps = Math.min(Math.floor(dist / 5), 8)
        for (let i = 0; i <= steps; i++) {
          const t = steps === 0 ? 1 : i / steps
          const px = lastMouseRef.current.x + dx * t
          const py = lastMouseRef.current.y + dy * t

          // Slightly increased opacity for a richer smoke trail
          particlesRef.current.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3 - 0.08, // light rising drift
            alpha: 0.06, // increased opacity of the smoke
            size: Math.random() * 40 + 70, // very large base size to blend circles
            growth: Math.random() * 1.2 + 0.8, // swells rapidly
            decay: Math.random() * 0.0006 + 0.0004 // decays very slowly
          })
        }
        lastMouseRef.current = { x, y }
      }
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
        const interactive = target.closest('a, button, input, select, textarea, [role="button"], .cursor-pointer')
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

    let animationId: number
    
    // Muted Sage Green & Sand/Clay Grey colors matching the screenshot
    const r1 = 162, g1 = 185, b1 = 171 // Sage Green
    const r2 = 195, g2 = 190, b2 = 185 // Warm Clay Grey

    const loop = () => {
      const dpr = window.devicePixelRatio || 1
      // Clear the canvas
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr)

      const particles = particlesRef.current

      // 1. Update & Render smoke particles on canvas
      if (particles.length > 0) {
        ctx.save()
        ctx.globalCompositeOperation = "source-over"

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]

          // Update physics
          p.x += p.vx
          p.y += p.vy
          p.vx *= 0.98
          p.vy *= 0.98
          p.size += p.growth
          p.alpha -= p.decay

          // Splice dead particles
          if (p.alpha <= 0 || p.size <= 0) {
            particles.splice(i, 1)
            continue
          }

          // Create soft radial gradient
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
          grad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${p.alpha * 1.25})`)
          grad.addColorStop(0.4, `rgba(${r2}, ${g2}, ${b2}, ${p.alpha * 0.5})`)
          grad.addColorStop(0.8, `rgba(${r2}, ${g2}, ${b2}, ${p.alpha * 0.1})`)
          grad.addColorStop(1, "rgba(195, 190, 185, 0)")

          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()

        // Cap maximum particles to prevent any lag build-up
        if (particles.length > 150) {
          particles.splice(0, particles.length - 150)
        }
      }

      // 2. Smoothly interpolate (lerp) cursor dot & ring positions
      const targetOpacity = isVisibleRef.current ? 1.0 : 0.0
      currentOpacityRef.current += (targetOpacity - currentOpacityRef.current) * 0.12

      // Dot follows mouse smoothly with reduced sensitivity (slower lerp)
      dotRef.current.x += (mouseRef.current.x - dotRef.current.x) * 0.16
      dotRef.current.y += (mouseRef.current.y - dotRef.current.y) * 0.16

      // Ring trails with smoother elastic delay
      ringRef.current.x += (mouseRef.current.x - ringRef.current.x) * 0.06
      ringRef.current.y += (mouseRef.current.y - ringRef.current.y) * 0.06

      // Scale calculations based on interactive states (hover/click) and velocity
      const dx = mouseRef.current.x - ringRef.current.x
      const dy = mouseRef.current.y - ringRef.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      const hoverScale = isHoveredRef.current ? 1.8 : 1.0
      const speedScale = Math.min(dist * 0.012, 0.5)
      const clickScale = isMouseDownRef.current ? 0.75 : 1.0
      const targetScale = (hoverScale + speedScale) * clickScale

      currentScaleRef.current += (targetScale - currentScaleRef.current) * 0.12

      // Update cursor DOM directly for hardware-accelerated 60fps renders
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
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      cancelAnimationFrame(animationId)
    }
  }, [shouldRender])

  if (!shouldRender) return null

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9999] w-screen h-screen"
        style={{
          filter: "blur(28px) contrast(1.05)",
          transform: "translate3d(0,0,0)",
          willChange: "filter",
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
