"use client"

import React, { useEffect, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface CameraWebGLProps {
  imageSrc?: string      // "/camera2.png"
  glowColor?: string     // "#00BAF5"
  lightColor?: string    // cinematic blue
  orbitStrength?: number // default 2
}

// ----------------------------------------------------------------------
// CSS 3D Fallback Component (used if WebGL is unavailable or fails to load)
// ----------------------------------------------------------------------
function CSSCameraFallback({ imageSrc, glowColor }: { imageSrc: string; glowColor: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), { stiffness: 40, damping: 22 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 40, damping: 22 })

  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-35, 35]), { stiffness: 40, damping: 26 })
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-35, 35]), { stiffness: 40, damping: 26 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const width = window.innerWidth
      const height = window.innerHeight
      const x = (e.clientX / width) - 0.5
      const y = (e.clientY / height) - 0.5
      mouseX.set(x)
      mouseY.set(y)
    }

    const handleMouseLeave = () => {
      mouseX.set(0)
      mouseY.set(0)
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [mouseX, mouseY])

  useEffect(() => {
    const floatEl = floatRef.current
    const containerEl = containerRef.current
    if (!floatEl || !containerEl) return

    const floatTween = gsap.to(floatEl, {
      y: -15,
      duration: 3.5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    })

    const scrollTween = gsap.fromTo(floatEl,
      { scale: 0.95 },
      {
        scale: 1.1,
        yPercent: -12,
        scrollTrigger: {
          trigger: containerEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        }
      }
    )

    return () => {
      floatTween.kill()
      if (scrollTween.scrollTrigger) {
        scrollTween.scrollTrigger.kill()
      }
      scrollTween.kill()
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center select-none"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="absolute w-72 h-72 md:w-[360px] md:h-[360px] rounded-full blur-[110px] pointer-events-none opacity-40 z-0"
        style={{
          x: glowX,
          y: glowY,
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`
        }}
      />
      <div ref={floatRef} className="relative z-10 w-full flex items-center justify-center">
        <motion.div
          className="w-full max-w-[340px] md:max-w-[460px] aspect-square flex items-center justify-center"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
        >
          <img 
            src={imageSrc} 
            alt="Interactive Cinema Camera" 
            className="w-full h-auto object-contain pointer-events-none filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.7)]"
            style={{ transform: "translateZ(40px)" }}
            onError={(e) => {
              // Gracefully hide the broken image icon if image load fails completely
              e.currentTarget.style.display = "none"
            }}
          />
        </motion.div>
      </div>
    </div>
  )
}

// ----------------------------------------------------------------------
// WebGL Error Boundary Component
// ----------------------------------------------------------------------
class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("WebGL Canvas caught rendering error:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

// Helper to safely detect WebGL support in the browser
function isWebGLAvailable() {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    )
  } catch (e) {
    return false
  }
}

// ----------------------------------------------------------------------
// WebGL Components
// ----------------------------------------------------------------------
function Lights({ mouse, lightColor }: { mouse: { x: number; y: number }; lightColor: string }) {
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x += (mouse.x * 6 - lightRef.current.position.x) * 0.05
      lightRef.current.position.y += (mouse.y * 6 - lightRef.current.position.y) * 0.05
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight 
        ref={lightRef}
        position={[0, 0, 4.5]} 
        intensity={3} 
        color={lightColor}
      />
      <spotLight position={[0, 6, 6]} angle={0.35} intensity={1.5} />
    </>
  )
}

function CameraObject({ 
  mouse, 
  texture, 
  glowColor, 
  orbitStrength 
}: { 
  mouse: { x: number; y: number }
  texture: THREE.Texture
  glowColor: string
  orbitStrength: number 
}) {
  const { camera } = useThree()
  
  const lastMoveTime = useRef(Date.now())
  const prevMouse = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (mouse.x !== prevMouse.current.x || mouse.y !== prevMouse.current.y) {
      lastMoveTime.current = Date.now()
      prevMouse.current = { x: mouse.x, y: mouse.y }
    }

    const elapsed = Date.now() - lastMoveTime.current
    const isIdle = elapsed > 1200 // 1.2s threshold

    let targetX = mouse.x * orbitStrength * 1.5
    let targetY = mouse.y * orbitStrength * 0.8

    if (isIdle) {
      const clock = state.clock.getElapsedTime()
      targetX = Math.sin(clock * 0.3) * 1.2
      targetY = Math.cos(clock * 0.2) * 0.15
    }

    camera.position.x += (targetX - camera.position.x) * 0.04
    camera.position.y += (targetY - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })

  const glowTexture = React.useMemo(() => {
    const canvas = document.createElement("canvas")
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext("2d")
    if (ctx) {
      const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
      gradient.addColorStop(0, glowColor)
      gradient.addColorStop(0.35, glowColor + "66")
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 256, 256)
    }
    const canvasTex = new THREE.CanvasTexture(canvas)
    return canvasTex
  }, [glowColor])

  useEffect(() => {
    return () => {
      glowTexture.dispose()
    }
  }, [glowTexture])

  return (
    <group>
      {/* Layer 3 (Z: -1.2) - Back Glow Bloom (Additive Blending) */}
      <mesh position={[0, 0, -1.2]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial 
          map={glowTexture}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Layer 2 (Z: -0.5) - Middle Drop Shadow Plane (Black Color, Low Opacity) */}
      <mesh position={[0.12, -0.12, -0.5]} scale={[1.06, 1.06, 1]}>
        <planeGeometry args={[4, 4]} />
        <meshBasicMaterial 
          map={texture} 
          transparent={true}
          opacity={0.3}
          color="#000000"
          depthWrite={false}
        />
      </mesh>

      {/* Layer 1 (Z: 0) - Front Camera PNG Plane (Normal Material reacting to lights) */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[4, 4]} />
        <meshStandardMaterial 
          map={texture} 
          transparent={true}
          alphaTest={0.01}
          roughness={0.3}
          metalness={0.75}
        />
      </mesh>
    </group>
  )
}

// ----------------------------------------------------------------------
// Main CameraWebGL Component
// ----------------------------------------------------------------------
export default function CameraWebGL({
  imageSrc = "/camera2.png",
  glowColor = "#00BAF5",
  lightColor = "#4fc3f7",
  orbitStrength = 2
}: CameraWebGLProps) {
  const mouse = useRef({ x: 0, y: 0 })
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  
  const [hasWebGL, setHasWebGL] = useState<boolean>(true)
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const [loadError, setLoadError] = useState<boolean>(false)

  // 1. Detect WebGL on client mount
  useEffect(() => {
    setHasWebGL(isWebGLAvailable())
  }, [])

  // 2. Load the texture asynchronously if WebGL is available
  useEffect(() => {
    if (!hasWebGL) return

    const loader = new THREE.TextureLoader()
    let activeTexture: THREE.Texture | null = null

    loader.load(
      imageSrc,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace
        activeTexture = tex
        setTexture(tex)
      },
      undefined,
      (err) => {
        console.error("Failed to load WebGL texture:", err)
        setLoadError(true)
      }
    )

    return () => {
      if (activeTexture) {
        activeTexture.dispose()
      }
    }
  }, [imageSrc, hasWebGL])

  // 3. GSAP Entrance ScrollTrigger Animation
  useEffect(() => {
    const el = canvasContainerRef.current
    if (!el) return

    const tween = gsap.fromTo(el,
      { scale: 0.8, opacity: 0.4 },
      {
        scale: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "center center",
          scrub: 1,
        }
      }
    )

    return () => {
      if (tween.scrollTrigger) {
        tween.scrollTrigger.kill()
      }
      tween.kill()
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouse.current.x = ((e.clientX - rect.left) / rect.width) - 0.5
    mouse.current.y = -(((e.clientY - rect.top) / rect.height) - 0.5)
  }

  const handleMouseLeave = () => {
    mouse.current.x = 0
    mouse.current.y = 0
  }

  // Define the fallback view using the CSS 3D tilt component
  const fallbackView = <CSSCameraFallback imageSrc={imageSrc} glowColor={glowColor} />

  // Render CSS 3D fallback if WebGL is unsupported or texture fails to load
  if (!hasWebGL || loadError) {
    return (
      <div ref={canvasContainerRef} className="w-full h-full min-h-[350px] md:min-h-[480px] relative overflow-hidden">
        {fallbackView}
      </div>
    )
  }

  // Render Loading spinner/text while texture loads
  if (!texture) {
    return (
      <div 
        ref={canvasContainerRef}
        className="w-full h-full min-h-[350px] md:min-h-[480px] flex items-center justify-center text-xs font-mono tracking-widest text-[#00BAF5] uppercase"
      >
        Loading 3D Engine...
      </div>
    )
  }

  // Render WebGL Canvas, wrapped in ErrorBoundary
  return (
    <div 
      ref={canvasContainerRef}
      className="w-full h-full min-h-[350px] md:min-h-[480px] relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <WebGLErrorBoundary fallback={fallbackView}>
        <Canvas 
          camera={{ position: [0, 0, 5.2], fov: 45 }}
          dpr={[1, 2]}
        >
          <Lights mouse={mouse.current} lightColor={lightColor} />
          <CameraObject 
            mouse={mouse.current} 
            texture={texture} 
            glowColor={glowColor}
            orbitStrength={orbitStrength}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}
