"use client"

import React, { useEffect, useRef } from "react"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface CameraHeroProps {
  imageSrc?: string
  glowColor?: string
}

export default function CameraHero({
  imageSrc = "/camera2.png",
  glowColor = "#00BAF5"
}: CameraHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)

  // Framer Motion values tracking normalized mouse coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Damped springs to give the camera weight and lag behind cursor
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), { stiffness: 40, damping: 22 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 40, damping: 22 })

  // Spring animations for background light bloom displacement
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-35, 35]), { stiffness: 40, damping: 26 })
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-35, 35]), { stiffness: 40, damping: 26 })

  useEffect(() => {
    // Tracking global mouse movements
    const handleMouseMove = (e: MouseEvent) => {
      const width = window.innerWidth
      const height = window.innerHeight
      const x = (e.clientX / width) - 0.5
      const y = (e.clientY / height) - 0.5
      mouseX.set(x)
      mouseY.set(y)
    }

    // Reset springs when mouse leaves the document boundaries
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

    // 1. Smooth bobbing loop
    const floatTween = gsap.to(floatEl, {
      y: -15,
      duration: 3.5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    })

    // 2. ScrollTrigger scaling and vertical drift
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
      {/* Blurred background glow bloom */}
      <motion.div
        className="absolute w-72 h-72 md:w-[360px] md:h-[360px] rounded-full blur-[110px] pointer-events-none opacity-40 z-0"
        style={{
          x: glowX,
          y: glowY,
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`
        }}
      />

      {/* GSAP bobbing layer */}
      <div ref={floatRef} className="relative z-10 w-full flex items-center justify-center">
        {/* Framer Motion 3D tilt layer */}
        <motion.div
          className="w-full max-w-[340px] md:max-w-[460px] aspect-square flex items-center justify-center"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
        >
          {/* Main Camera PNG Asset */}
          <img 
            src={imageSrc} 
            alt="3D Interactive Cinema Camera" 
            className="w-full h-auto object-contain pointer-events-none filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.7)]"
            style={{ transform: "translateZ(40px)" }}
          />
        </motion.div>
      </div>
    </div>
  )
}
