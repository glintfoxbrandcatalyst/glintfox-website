"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

const CARDS = [
  {
    id: 1,
    image: "/images/apex.png",
    title: "Apex Audio Experience",
    category: "Brand & Package Design",
    description: "A high-end audio branding experience designed for the next generation of sound, combining aesthetics and acoustic identity.",
  },
  {
    id: 2,
    image: "/images/vertex.png",
    title: "Vertex Synergy Platform",
    category: "Conversion Design",
    description: "Multiplying traffic and conversions through data-driven UX patterns and high-performance design frameworks.",
  },
  {
    id: 3,
    image: "/images/nova.png",
    title: "Nova Editorial Glow",
    category: "Social & Brand Campaign",
    description: "Elevating social media presence and visual storytelling with premium aesthetic campaigns.",
  },
  {
    id: 4,
    image: "/images/strategy.png",
    title: "Brand Strategy & Design",
    category: "Identity & Positioning",
    description: "Developing robust design systems, brand guidelines, and market positioning that command authority.",
  },
  {
    id: 5,
    image: "/images/seo.png",
    title: "SEO Architecture",
    category: "Search Visibility",
    description: "Structuring web architecture and technical SEO strategies to dominate search results and organic visibility.",
  },
  {
    id: 6,
    image: "/images/ads.png",
    title: "High-ROAS Paid Ads",
    category: "Digital Acquisition",
    description: "Scaling paid channels with highly-optimized creative visual assets to maximize ROAS.",
  },
  {
    id: 7,
    image: "/images/ai.png",
    title: "AI Chatbots & Logic",
    category: "Automation Systems",
    description: "Implementing custom intelligent systems, agentic workflows, and automated communication pipelines.",
  },
   {
    id: 8,
    image: "/images/ai.png",
    title: "AI Chatbots & Logic",
    category: "Automation Systems",
    description: "Implementing custom intelligent systems, agentic workflows, and automated communication pipelines.",
  },
   {
    id: 9,
    image: "/images/ai.png",
    title: "AI Chatbots & Logic",
    category: "Automation Systems",
    description: "Implementing custom intelligent systems, agentic workflows, and automated communication pipelines.",
  },
  {
    id: 10,
    image: "/images/ai.png",
    title: "AI Chatbots & Logic",
    category: "Automation Systems",
    description: "Implementing custom intelligent systems, agentic workflows, and automated communication pipelines.",
  },
   {
    id: 11,
    image: "/images/ai.png",
    title: "AI Chatbots & Logic",
    category: "Automation Systems",
    description: "Implementing custom intelligent systems, agentic workflows, and automated communication pipelines.",
  }
]

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [radius, setRadius] = useState(520)
  
  const rotation = useMotionValue(0)

  // Responsive 3D cylinder radius adjustment (wider radius)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setRadius(250)
      } else if (window.innerWidth < 1024) {
        setRadius(380)
      } else {
        setRadius(520)
      }
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Auto-scroll animation effect
  useEffect(() => {
    // Stop auto-scroll only if a card is expanded (does not stop on hover)
    if (activeIndex !== null) return

    const controls = animate(rotation, rotation.get() - 360, {
      ease: "linear",
      duration: 35, // time in seconds for one full loop
      repeat: Infinity,
    })

    return () => controls.stop()
  }, [activeIndex, rotation])

  const handleCardClick = (idx: number) => {
    if (activeIndex === idx) {
      handleClose()
      return
    }

    setActiveIndex(idx)

    const step = 360 / CARDS.length
    const targetAngle = -idx * step

    // Calculate nearest 360 multiple to prevent spin-arounds
    const currentRot = rotation.get()
    const k = Math.round((currentRot - targetAngle) / 360)
    const finalTarget = targetAngle + 360 * k

    animate(rotation, finalTarget, {
      type: "spring",
      stiffness: 100,
      damping: 20,
      mass: 0.8,
    })
  }

  const handleClose = () => {
    setActiveIndex(null)
  }

  const handlePrev = () => {
    const step = 360 / CARDS.length
    if (activeIndex !== null) {
      const newIndex = (activeIndex - 1 + CARDS.length) % CARDS.length
      handleCardClick(newIndex)
    } else {
      const target = Math.round(rotation.get() / step) * step + step
      animate(rotation, target, {
        type: "spring",
        stiffness: 100,
        damping: 20,
      })
    }
  }

  const handleNext = () => {
    const step = 360 / CARDS.length
    if (activeIndex !== null) {
      const newIndex = (activeIndex + 1) % CARDS.length
      handleCardClick(newIndex)
    } else {
      const target = Math.round(rotation.get() / step) * step - step
      animate(rotation, target, {
        type: "spring",
        stiffness: 100,
        damping: 20,
      })
    }
  }

  return (
    <section 
      onClick={handleClose}
      className="relative w-full py-16 md:py-32 bg-[#0A0A0A] text-white overflow-hidden flex flex-col items-center justify-center cursor-default"
      style={{
        backgroundImage: `
          radial-gradient(circle at center, transparent 30%, #0A0A0A 85%),
          linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        backgroundPosition: "center center",
      }}
    >
    
      {/* 3D Scene Wrapper */}
      <div 
        className="relative w-full h-[380px] sm:h-[440px] md:h-[520px] flex items-center justify-center"
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={{
            rotateY: rotation,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {CARDS.map((card, idx) => {
            const cardAngle = (idx * 360) / CARDS.length
            const isActive = activeIndex === idx
            const isAnyActive = activeIndex !== null

            return (
              <motion.div
                key={card.id}
                onClick={(e) => {
                  e.stopPropagation()
                  handleCardClick(idx)
                }}
                className="absolute w-[140px] h-[185px] sm:w-[200px] sm:h-[270px] md:w-[260px] md:h-[350px] cursor-pointer rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                animate={{
                  // Position card in a 3D cylinder
                  // If active, pop out (more translateZ) and scale up
                  transform: `rotateY(${cardAngle}deg) translateZ(${isActive ? radius + 110 : radius}px)`,
                  scale: isActive ? 1.25 : 1,
                  opacity: isAnyActive ? (isActive ? 1 : 0.15) : 1,
                  filter: isAnyActive ? (isActive ? "blur(0px)" : "blur(4px)") : "blur(0px)",
                  zIndex: isActive ? 50 : 10,
                }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 18,
                  mass: 0.9,
                }}
              >
                {/* Image */}
                <div className="relative w-full h-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 120px, (max-width: 1024px) 170px, 220px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                  
                  {/* Title overlay (visible when not expanded) */}
                  <div className="absolute bottom-4 left-4 right-4 pointer-events-none transition-opacity duration-300">
                    <p className="text-[10px] md:text-xs font-bold text-[#C8FF00] tracking-wider uppercase mb-1">
                      {card.category}
                    </p>
                    <h4 className="text-sm md:text-base font-black font-display text-white uppercase leading-tight truncate">
                      {card.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Manual Navigation Chevrons */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-center gap-6 md:mt-20 mt-0 z-30"
      >
        <button
          onClick={handlePrev}
          className="p-2.5 rounded-full border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-all cursor-pointer bg-white/5 hover:bg-white/10 flex items-center justify-center active:scale-95"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="p-2.5 rounded-full border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-all cursor-pointer bg-white/5 hover:bg-white/10 flex items-center justify-center active:scale-95"
          aria-label="Next card"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Glassmorphic Project Info Drawer */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg px-4 mt-6 z-30 h-[220px] flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {activeIndex !== null && (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full p-6 md:p-8 rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 text-center flex flex-col items-center shadow-2xl"
            >
              <span className="text-xs font-bold tracking-widest text-[#C8FF00] uppercase mb-1.5">
                {CARDS[activeIndex].category}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-2 leading-none">
                {CARDS[activeIndex].title}
              </h3>
              <p className="text-xs md:text-sm text-white/70 font-sans leading-relaxed mb-5 max-w-sm">
                {CARDS[activeIndex].description}
              </p>
              <div className="flex gap-3">
                <button className="px-5 py-2 rounded-full bg-[#C8FF00] text-[#0A0A0A] font-bold text-xs md:text-sm hover:scale-105 hover:bg-[#b8eb00] transition-all duration-300 shadow-md">
                  View Case Study
                </button>
                <button
                  onClick={handleClose}
                  className="px-5 py-2 rounded-full border border-white/20 text-white font-bold text-xs md:text-sm hover:bg-white/5 hover:border-white/40 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom Branding Logo in Bottom-Right Corner */}
      <div className="absolute bottom-8 right-8 hidden sm:flex items-center font-sans tracking-widest text-white/20 uppercase select-none text-xs md:text-sm">
        <div className="flex flex-col text-right mr-1.5 leading-none font-bold">
          <span>V</span>
          <span>E</span>
        </div>
        <div className="text-xl md:text-2xl font-black font-display text-white">V</div>
      </div>
    </section>
  )
}