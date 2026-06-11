"use client"

import React, { useEffect, useRef, useState } from "react"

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
  gVal: number // Randomized green channel for color variation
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

  // Cache to store pre-generated HTMLCanvasElement sprites
  const spriteCacheRef = useRef<Map<number, HTMLCanvasElement>>(new Map())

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

    // High DPI resizing
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
      // Clear cache on resize since context might be re-initialized
      spriteCacheRef.current.clear()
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

      // Calculate distance traveled since last puff spawn
      const dx = x - lastMouseRef.current.x
      const dy = y - lastMouseRef.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      // Spawn a new billowing cloud puff if cursor moves more than 22 pixels
      if (dist > 12) {
        // Spawn cluster of 10-14 particles to optimize performance
        const count = 18 + Math.floor(Math.random() * 8)
        
        // Initial velocity inheritance: cursorDelta * 0.3
        const inheritVx = dx * 0.3
        const inheritVy = dy * 0.3

        for (let i = 0; i < count; i++) {
          // Spread randomly in 360 degrees
          const angle = Math.random() * Math.PI * 2
          const spreadSpeed = Math.random() * 1.5 + 0.4 // expanding outward speed

          const vx = inheritVx + Math.cos(angle) * spreadSpeed
          const vy = inheritVy + Math.sin(angle) * spreadSpeed

          const initialSize = 2.0 // Starts small (r=2)
          const maxSize = Math.random() * 30 + 55 // Grows to r=35-55 (r=40+)
          const decay = Math.random() * 0.006 + 0.005 // Decay lifespan factor

          // Teal base: rgb(32, 178, 170) with ±10 green channel variation
          const gVal = 178 + Math.floor((Math.random() - 0.5) * 20)

          particlesRef.current.push({
            x,
            y,
            vx,
            vy,
            rotation: Math.random() * Math.PI * 2,
            angularVelocity: (Math.random() - 0.5) * 0.02,
            alpha: Math.random() * 0.12 + 0.08, // Increased opacity layering
            initialSize,
            size: initialSize,
            maxSize,
            lifetime: 1.0,
            decay,
            gVal,
            seed: Math.random() * 100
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

    // Helper to get or create a pre-rendered, pre-blurred soft radial gradient sprite from cache
    const getCachedSprite = (gVal: number): HTMLCanvasElement => {
      let sprite = spriteCacheRef.current.get(gVal)
      if (!sprite) {
        sprite = document.createElement("canvas")
        sprite.width = 256
        sprite.height = 256
        const oCtx = sprite.getContext("2d")
        if (oCtx) {
          // Apply a light blur ONCE during sprite generation to keep internal wispy detail
          oCtx.filter = "blur(4px)"
          
          // Create radial gradient centered at (64, 64) with radius 48
          const grad = oCtx.createRadialGradient(128, 128, 0, 128, 128, 96)
          // Center color at ~0.15 alpha, edge at 0 alpha
          // grad.addColorStop(0, `rgba(32, ${gVal}, 170, 0.16)`)
          // grad.addColorStop(0.35, `rgba(32, ${gVal}, 170, 0.08)`)
          // grad.addColorStop(1.0, `rgba(32, ${gVal}, 170, 0.0)`)

            grad.addColorStop(0,   `rgba(32, ${gVal}, 170, 0.85)`)  // Extremely dense core
            grad.addColorStop(0.35, `rgba(32, ${gVal}, 170, 0.45)`) // Rich medium density
            grad.addColorStop(0.7,  `rgba(32, ${gVal}, 170, 0.15)`) // Volumetric wisp tail
            grad.addColorStop(1.0,  `rgba(32, ${gVal}, 170, 0.0)`)
          
          oCtx.fillStyle = grad
          oCtx.beginPath()
          oCtx.arc(128, 128, 96, 0, Math.PI * 2)
          oCtx.fill()
        }
        spriteCacheRef.current.set(gVal, sprite)
      }
      return sprite
    }

    const loop = (currentTime: number) => {
      const dpr = window.devicePixelRatio || 1
      const dt = Math.min(currentTime - lastTime, 100) // Cap dt to avoid visual teleporting
      const timeScale = dt / 16.67 // Scale factor based on 60fps frame duration
      lastTime = currentTime

      // Clear the canvas
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr)

      const particles = particlesRef.current

      // Spawn a tiny simmer puff when cursor is still to keep the effect active
      if (isVisibleRef.current) {
        const dx = mouseRef.current.x - lastMouseRef.current.x
        const dy = mouseRef.current.y - lastMouseRef.current.y
        const speed = Math.sqrt(dx * dx + dy * dy)

        if (speed < 0.5 && Math.random() < 0.08) {
          const simmerCount = 2 + Math.floor(Math.random() * 3) // 2-4 simmer particles
          for (let i = 0; i < simmerCount; i++) {
            const angle = Math.random() * Math.PI * 2
            const spreadSpeed = Math.random() * 0.6 + 0.2
            
            const vx = Math.cos(angle) * spreadSpeed
            const vy = Math.sin(angle) * spreadSpeed - 0.12 // float upward gently

            const initialSize = 2.0
            const maxSize = Math.random() * 15 + 25
            const decay = Math.random() * 0.015 + 0.01
            const gVal = 178 + Math.floor((Math.random() - 0.5) * 20)

            particles.push({
              x: mouseRef.current.x,
              y: mouseRef.current.y,
              vx,
              vy,
              rotation: Math.random() * Math.PI * 2,
              angularVelocity: (Math.random() - 0.5) * 0.01,
              alpha: Math.random() * 0.04 + 0.02,
              initialSize,
              size: initialSize,
              maxSize,
              lifetime: 1.0,
              decay,
              gVal,
              seed: Math.random() * 100
            })
          }
        }
      }

      // Physics Update
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]

        p.lifetime -= p.decay * timeScale

        // Remove dead particles
        if (p.lifetime <= 0) {
          particles.splice(i, 1)
          continue
        }

        // Upward buoyancy drift: vy -= 0.02 per frame
        p.vy -= 0.02 * timeScale

        // Turbulence: random horizontal vx wobble (±0.1) each frame
        p.vx += (Math.random() - 0.5) * 0.2 * timeScale

        // Fluid friction/damping (viscosity)
        const drag = Math.pow(0.95, timeScale)
        p.vx *= drag
        p.vy *= drag

        // Update positions
        p.x += p.vx * timeScale
        p.y += p.vy * timeScale

        // Grow in size smoothly as the particle dissipates (scale from r=2 to r=40+)
        const progress = 1.0 - p.lifetime
        p.size = p.initialSize + (p.maxSize - p.initialSize) * progress

        // Rotation
        p.rotation += p.angularVelocity * timeScale
      }

      // Cap maximum active particles to allow dense accumulation over their 3s lifetime
      if (particles.length > 320) {
        particles.splice(0, particles.length - 320)
      }

      // Render Billing Smoke Particles
      if (particles.length > 0) {
        ctx.save()

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const drawAlpha = p.alpha * p.lifetime
          const sprite = getCachedSprite(p.gVal)

          ctx.save()
          ctx.translate(p.x, p.y)

          // Rotate in the direction of velocity (or fallback to random rotation)
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          const angle = speed > 0.15 ? Math.atan2(p.vy, p.vx) : p.rotation
          ctx.rotate(angle)

          // Fast cursor = more stretched smoke. Slow/still cursor = perfectly round expanding puff.
          const stretch = 1.0 + Math.min(speed * 0.15, 2.0)
          ctx.scale(stretch, 1.0)

          // Set low opacity layering globalAlpha
          ctx.globalAlpha = drawAlpha * 2.0

          // Draw the pre-rendered, pre-blurred sprite centered at (0, 0)
          ctx.drawImage(sprite, -p.size * 0.7, -p.size * 0.7, p.size * 1.4, p.size * 1.4)

          ctx.restore()
        }

        ctx.restore()
      }

      // Smoothly interpolate (lerp) DOM cursor dot & ring positions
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
          // GPU-accelerated CSS blur & contrast to merge separate particles into a single fluid smoke volume
          filter: "blur(12px) contrast(1.25) brightness(1.02)",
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
