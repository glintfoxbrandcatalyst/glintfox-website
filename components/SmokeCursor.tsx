"use client"

import React, { useEffect, useRef, useState } from "react"

// Simple 2D Value Noise generator for smooth fluid simulations
class SimpleNoise {
  private permutation: number[]

  constructor() {
    this.permutation = Array.from({ length: 256 }, () =>
      Math.floor(Math.random() * 256)
    )
  }

  public noise(x: number, y: number): number {
    const X = Math.floor(x) & 255
    const Y = Math.floor(y) & 255
    const xf = x - Math.floor(x)
    const yf = y - Math.floor(y)

    // Fade curve (smoothstep interpolation)
    const u = xf * xf * (3 - 2 * xf)
    const v = yf * yf * (3 - 2 * yf)

    const n00 = this.hash(X, Y)
    const n10 = this.hash(X + 1, Y)
    const n01 = this.hash(X, Y + 1)
    const n11 = this.hash(X + 1, Y + 1)

    const x1 = n00 + u * (n10 - n00)
    const x2 = n01 + u * (n11 - n01)

    return x1 + v * (x2 - x1)
  }

  private hash(x: number, y: number): number {
    const h = this.permutation[(x & 255) ^ this.permutation[y & 255]]
    return h / 255.0
  }
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  angularVelocity: number
  alpha: number
  initialSize: number
  size: number
  maxSize: number
  lifetime: number // 1.0 (spawn) to 0.0 (death)
  decay: number
  stretch: number
  color: string
  seed: number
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

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const noise = new SimpleNoise()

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

    let animationId: number
    let lastTime = performance.now()

    // Helper to compute divergence-free curl noise
    const computeCurl = (x: number, y: number, time: number) => {
      const eps = 1.0
      const scale = 0.0035 // Spacing of the vortex curls
      const tScale = 0.5   // Speed of noise morphing

      // Combine two octaves of value noise for richer potential field detail
      const getPotential = (px: number, py: number) => {
        const n1 = noise.noise(px * scale, py * scale + time * tScale)
        const n2 = noise.noise(px * scale * 2.5, py * scale * 2.5 - time * tScale * 1.5) * 0.4
        return n1 + n2
      }

      const pY1 = getPotential(x, y + eps)
      const pY2 = getPotential(x, y - eps)
      const pX1 = getPotential(x + eps, y)
      const pX2 = getPotential(x - eps, y)

      // Divergence-free components:
      // vx = dPsi/dy
      const vx = (pY1 - pY2) / (2 * eps)
      // vy = -dPsi/dx
      const vy = -(pX1 - pX2) / (2 * eps)

      // Scale velocities to achieve a beautiful, visible curling pixel offset
      return { vx: vx * 480.0, vy: vy * 480.0 }
    }

    const loop = (currentTime: number) => {
      const dpr = window.devicePixelRatio || 1
      const dt = Math.min(currentTime - lastTime, 100) // Cap dt to avoid visual teleporting
      const timeScale = dt / 16.67 // Scale factor based on 60fps frame duration
      lastTime = currentTime

      // Clear the canvas
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr)

      const particles = particlesRef.current

      // 1. Spawning system
      const dx = mouseRef.current.x - lastMouseRef.current.x
      const dy = mouseRef.current.y - lastMouseRef.current.y
      const speed = Math.sqrt(dx * dx + dy * dy)

      if (isVisibleRef.current) {
        if (speed > 1.0) {
          // Spawn 8-12 particles per frame when cursor is moving
          const spawnCount = Math.min(Math.floor(speed * 0.45) + 3, 12)
          for (let i = 0; i < spawnCount; i++) {
            const t = i / spawnCount
            const px = lastMouseRef.current.x + dx * t
            const py = lastMouseRef.current.y + dy * t

            // Particles inherit 12% of cursor velocity, plus slight random thermal deviation
            const vx = dx * 0.12 + (Math.random() - 0.5) * 0.7
            const vy = dy * 0.12 + (Math.random() - 0.5) * 0.7

            const initialSize = Math.random() * 8 + 10
            const maxSize = initialSize * (Math.random() * 2.5 + 2.0)
            const decay = Math.random() * 0.009 + 0.007 // Decay over ~80-140 frames

            // Palette of beautiful, semi-transparent teal/green colors
            const colors = [
              "rgba(42, 157, 143, ", // primary teal #2a9d8f
              "rgba(38, 70, 83, ",   // dark slate teal #264653
              "rgba(6, 78, 59, ",    // dark forest green #064e3b
              "rgba(13, 148, 136, ",  // emerald teal-600 #0d9488
              "rgba(20, 110, 120, "  // bright deep teal
            ]
            const color = colors[Math.floor(Math.random() * colors.length)]

            particles.push({
              x: px,
              y: py,
              vx,
              vy,
              rotation: Math.atan2(vy, vx) + (Math.random() - 0.5) * 0.2,
              angularVelocity: (Math.random() - 0.5) * 0.015,
              alpha: Math.random() * 0.14 + 0.09, // semi-transparent layering
              initialSize,
              size: initialSize,
              maxSize,
              lifetime: 1.0,
              decay,
              stretch: 1.0,
              color,
              seed: Math.random() * 100
            })
          }
        } else {
          // Spawn a very faint, simmering wisp when cursor is still
          if (Math.random() < 0.14) {
            const angle = Math.random() * Math.PI * 2
            const simmerSpeed = Math.random() * 0.4
            const vx = Math.cos(angle) * simmerSpeed
            const vy = Math.sin(angle) * simmerSpeed - 0.12 // slow rise

            const initialSize = Math.random() * 6 + 8
            const maxSize = initialSize * (Math.random() * 2.0 + 1.5)
            const decay = Math.random() * 0.016 + 0.01

            const colors = [
              "rgba(42, 157, 143, ",
              "rgba(38, 70, 83, "
            ]
            const color = colors[Math.floor(Math.random() * colors.length)]

            particles.push({
              x: mouseRef.current.x,
              y: mouseRef.current.y,
              vx,
              vy,
              rotation: Math.random() * Math.PI * 2,
              angularVelocity: (Math.random() - 0.5) * 0.01,
              alpha: Math.random() * 0.08 + 0.04,
              initialSize,
              size: initialSize,
              maxSize,
              lifetime: 1.0,
              decay,
              stretch: 1.0,
              color,
              seed: Math.random() * 100
            })
          }
        }
        lastMouseRef.current = { x: mouseRef.current.x, y: mouseRef.current.y }
      }

      // 2. Physics Update
      const timeSec = currentTime * 0.001
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]

        p.lifetime -= p.decay * timeScale

        // Remove dead particles
        if (p.lifetime <= 0) {
          particles.splice(i, 1)
          continue
        }

        // Apply Curl Noise velocity field
        const curl = computeCurl(p.x, p.y, timeSec + p.seed)
        p.vx += curl.vx * 0.15 * timeScale
        p.vy += curl.vy * 0.15 * timeScale

        // Add gentle thermal lift (upward buoyancy)
        p.vy -= 0.035 * timeScale

        // Fluid friction/damping (viscosity)
        const drag = Math.pow(0.925, timeScale)
        p.vx *= drag
        p.vy *= drag

        // Update positions
        p.x += p.vx * timeScale
        p.y += p.vy * timeScale

        // Update rotation with noise-driven oscillation
        p.rotation += (p.angularVelocity + Math.sin(timeSec * 2 + p.seed) * 0.004) * timeScale

        // Grow in size smoothly as the particle dissipates
        const progress = 1.0 - p.lifetime
        p.size = p.initialSize + (p.maxSize - p.initialSize) * progress
      }

      // Cap maximum active particles to prevent performance degradation
      if (particles.length > 250) {
        particles.splice(0, particles.length - 250)
      }

      // 3. Render tendril lines (skeletal structure of the ink/smoke)
      if (particles.length > 1) {
        ctx.save()
        // Apply sharper blur to the lines so they render as distinct threads
        ctx.filter = "blur(3px)"
        
        for (let i = 1; i < particles.length; i++) {
          const p1 = particles[i - 1]
          const p2 = particles[i]

          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          // Only connect if they are close and young (freshly spawned in the same stroke)
          if (dist < 50 && p1.lifetime > 0.2 && p2.lifetime > 0.2) {
            const avgAlpha = ((p1.alpha * p1.lifetime) + (p2.alpha * p2.lifetime)) * 0.5
            
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)

            // Draw faint connections mimicking strands of ink in water
            ctx.strokeStyle = `rgba(42, 157, 143, ${avgAlpha * 0.22})`
            ctx.lineWidth = (p1.size + p2.size) * 0.14
            ctx.lineCap = "round"
            ctx.stroke()
          }
        }
        ctx.restore()
      }

      // 4. Render volumetric smoke particles (rotated ellipses)
      if (particles.length > 0) {
        ctx.save()
        // Apply softer blur for the body of the smoke/ink
        ctx.filter = "blur(8px)"

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const drawAlpha = p.alpha * p.lifetime

          ctx.save()
          ctx.translate(p.x, p.y)

          // Ellipse rotation aligned with velocity vector
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          const angle = speed > 0.15 ? Math.atan2(p.vy, p.vx) : p.rotation
          ctx.rotate(angle)

          // Stretch along velocity vector to simulate movement trail
          const stretch = 1.0 + Math.min(speed * 0.14, 2.0)
          ctx.scale(stretch, 1.0)

          // Radial gradient with ultra-low alpha at the edges to blend smoothly
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size)
          grad.addColorStop(0, p.color + drawAlpha + ")")
          grad.addColorStop(0.35, p.color + drawAlpha * 0.45 + ")")
          grad.addColorStop(0.7, p.color + drawAlpha * 0.08 + ")")
          grad.addColorStop(1, "rgba(0, 0, 0, 0)")

          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(0, 0, p.size, 0, Math.PI * 2)
          ctx.fill()

          ctx.restore()
        }
        ctx.restore()
      }

      // 5. Smoothly interpolate (lerp) DOM cursor dot & ring positions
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
          filter: "contrast(1.18)", // Boost colors and contrast to keep tendril curls vibrant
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
