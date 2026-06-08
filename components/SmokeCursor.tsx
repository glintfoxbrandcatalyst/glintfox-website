"use client"

import React, { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  size: number
  hue: number
  growth: number
  decay: number
}

export function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  // Refs to track positions without triggering React re-renders
  const mouseRef = useRef({ x: 0, y: 0 })
  const lastMouseRef = useRef({ x: 0, y: 0 })
  const hasMovedRef = useRef(false)
  
  // Lerped cursor coordinates
  const dotX = useRef(0)
  const dotY = useRef(0)
  const ringX = useRef(0)
  const ringY = useRef(0)
  
  // Custom cursor elements refs
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  
  // Interaction states
  const isHoveredRef = useRef(false)
  const isMouseDownRef = useRef(false)
  const isVisibleRef = useRef(false)
  
  // Values for smoothing size & opacity of cursor
  const currentScale = useRef(1.0)
  const currentOpacity = useRef(0.0)
  const hueRef = useRef(0)
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions with high-DPI scaling support
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Check if device supports hover (desktop)
    const isHoverSupported = window.matchMedia("(pointer: fine)").matches
    if (isHoverSupported) {
      document.body.classList.add("custom-cursor-active")
    }

    // Event handlers
    const handleMouseMove = (e: MouseEvent) => {
      const curX = e.clientX
      const curY = e.clientY
      mouseRef.current = { x: curX, y: curY }
      
      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        // Position directly on first move to prevent snap transitions
        if (!hasMovedRef.current) {
          dotX.current = curX
          dotY.current = curY
          ringX.current = curX
          ringY.current = curY
        }
      }

      if (!hasMovedRef.current) {
        lastMouseRef.current = { x: curX, y: curY }
        hasMovedRef.current = true
        return
      }

      const dx = curX - lastMouseRef.current.x
      const dy = curY - lastMouseRef.current.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance > 2) {
        // Interpolate along the path to ensure smooth, continuous smoke trail
        const steps = Math.min(Math.floor(distance / 6), 8)
        for (let i = 0; i <= steps; i++) {
          const t = steps === 0 ? 1 : i / steps
          const x = lastMouseRef.current.x + dx * t
          const y = lastMouseRef.current.y + dy * t

          hueRef.current = (hueRef.current + 0.8) % 360

          particlesRef.current.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 0.6, // very slow, gentle drift
            vy: (Math.random() - 0.5) * 0.6 - 0.1,
            alpha: 0.15, // slightly higher opacity to display the warm colors beautifully
            size: Math.random() * 50 + 50, // large cloud size
            hue: hueRef.current,
            growth: Math.random() * 1.5 + 1.0, // swells rapidly into a huge mist
            decay: Math.random() * 0.0035 + 0.003, // slow decay
          })
        }
      }

      lastMouseRef.current = { x: curX, y: curY }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0]
        const curX = touch.clientX
        const curY = touch.clientY
        mouseRef.current = { x: curX, y: curY }
        
        if (!isVisibleRef.current) {
          isVisibleRef.current = true
          if (!hasMovedRef.current) {
            dotX.current = curX
            dotY.current = curY
            ringX.current = curX
            ringY.current = curY
          }
        }

        if (!hasMovedRef.current) {
          lastMouseRef.current = { x: curX, y: curY }
          hasMovedRef.current = true
          return
        }

        const dx = curX - lastMouseRef.current.x
        const dy = curY - lastMouseRef.current.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance > 2) {
          const steps = Math.min(Math.floor(distance / 6), 8)
          for (let i = 0; i <= steps; i++) {
            const t = steps === 0 ? 1 : i / steps
            const x = lastMouseRef.current.x + dx * t
            const y = lastMouseRef.current.y + dy * t

            hueRef.current = (hueRef.current + 1.2) % 360

            particlesRef.current.push({
              x,
              y,
              vx: (Math.random() - 0.5) * 0.6,
              vy: (Math.random() - 0.5) * 0.6 - 0.1,
              alpha: 0.12,
              size: Math.random() * 40 + 40,
              hue: hueRef.current,
              growth: Math.random() * 1.2 + 0.8,
              decay: Math.random() * 0.004 + 0.004,
            })
          }
        }
        lastMouseRef.current = { x: curX, y: curY }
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
    window.addEventListener("touchmove", handleTouchMove)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)
    window.addEventListener("mouseover", handleMouseOver)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)

    // Animation Loop
    let animationFrameId: number

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // 1. Update smoke particles on canvas
      const particles = particlesRef.current
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]

        // Update physics
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.97
        p.vy *= 0.97
        p.vy -= 0.01 // slight lift
        p.size += p.growth
        p.alpha -= p.decay

        // Remove dead particles
        if (p.alpha <= 0 || p.size <= 0) {
          particles.splice(i, 1)
          continue
        }

        // Draw smoky glowing particle
        ctx.save()
        // source-over allows dark smoke to blend beautifully on light backgrounds
        ctx.globalCompositeOperation = "source-over"
        // Apply GPU-accelerated Gaussian blur to eliminate any sharp edges or corner artifacts
        ctx.filter = "blur(24px)"
        
        // Define the warm peach/coral and rose/pink colors matching the reference image
        const r1 = 238, g1 = 135, b1 = 120 // Coral peach
        const r2 = 230, g2 = 155, b2 = 170 // Rose pink

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]

          // Update physics
          p.x += p.vx
          p.y += p.vy
          p.vx *= 0.97
          p.vy *= 0.97
          p.vy -= 0.01 // slight lift
          p.size += p.growth
          p.alpha -= p.decay

          // Remove dead particles
          if (p.alpha <= 0 || p.size <= 0) {
            particles.splice(i, 1)
            continue
          }

          const gradient = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.size
          )
          
          // Soft radial transition between warm peach and rose pink
          gradient.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${p.alpha * 0.65})`)
          gradient.addColorStop(0.4, `rgba(${r2}, ${g2}, ${b2}, ${p.alpha * 0.25})`)
          gradient.addColorStop(0.75, `rgba(${r2}, ${g2}, ${b2}, ${p.alpha * 0.05})`)
          gradient.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, 0)`)

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      // Cap particles for performance
      if (particles.length > 250) {
        particles.splice(0, particles.length - 250)
      }

      // 2. Animate and update cursor dot & ring coordinates (lerp)
      const targetOpacity = isVisibleRef.current ? 1.0 : 0.0
      currentOpacity.current += (targetOpacity - currentOpacity.current) * 0.15

      // Dot moves fast (closer to mouse)
      dotX.current += (mouseRef.current.x - dotX.current) * 0.22
      dotY.current += (mouseRef.current.y - dotY.current) * 0.22

      // Ring moves slower (elastic trailing effect)
      ringX.current += (mouseRef.current.x - ringX.current) * 0.09
      ringY.current += (mouseRef.current.y - ringY.current) * 0.09

      // Calculate speed/distance of ring to mouse to determine velocity-based expansion
      const rx = mouseRef.current.x - ringX.current
      const ry = mouseRef.current.y - ringY.current
      const distance = Math.sqrt(rx * rx + ry * ry)
      
      const hoverScale = isHoveredRef.current ? 2.2 : 1.0
      const velocityScale = Math.min(distance * 0.015, 0.7)
      const clickScale = isMouseDownRef.current ? 0.75 : 1.0
      const targetScale = (hoverScale + velocityScale) * clickScale

      currentScale.current += (targetScale - currentScale.current) * 0.15

      // Apply transform/opacity to DOM directly (bypasses React render pipeline)
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${dotX.current - 5}px, ${dotY.current - 5}px, 0)`
        cursorDotRef.current.style.opacity = `${currentOpacity.current}`
      }

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX.current - 16}px, ${ringY.current - 16}px, 0) scale(${currentScale.current})`
        cursorRingRef.current.style.opacity = `${currentOpacity.current}`

        // Update classes based on hover state dynamically
        if (isHoveredRef.current) {
          cursorRingRef.current.classList.add("hovered")
        } else {
          cursorRingRef.current.classList.remove("hovered")
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchmove", handleTouchMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      cancelAnimationFrame(animationFrameId)
      document.body.classList.remove("custom-cursor-active")
    }
  }, []) // Empty dependencies as all variables are tracked via refs

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9999] w-screen h-screen"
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
