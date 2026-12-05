"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion"
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from "lucide-react"

const CARDS = [
  {
    id: 1,
    image: "/services/carousel/cinematography-carousel.jpg",
    title: "Cinematography & Videography",
    category: "Film Production",
    description: "We shoot and edit films that look cinematic and give your brand a story people remember",
  },
  {
    id: 2,
    image: "/services/carousel/branding-carousel.jpg",
    title: "Branding & Visual Identity",
    category: "Identity & Design",
    description: "We design logos, colours and guidelines that make your brand look like itself everywhere it appears",
  },
  {
    id: 3,
    image: "/services/carousel/web-carousel.jpg",
    title: "Web Development & Digital Experience",
    category: "Engineering",
    description: "We build fast Next.js, Shopify and WordPress websites that make it easy for visitors to buy",
  },
  {
    id: 4,
    image: "/services/carousel/pr-carousel.jpg",
    title: "PR Management & Media Relations",
    category: "Media & Influence",
    description: "We handle your press, media relationships and public image, so the right people hear your story",
  },
  {
    id: 5,
    image: "/services/carousel/social-growth-carousel.jpg",
    title: "Social Media Growth & Strategy",
    category: "Social Growth",
    description: "We plan and run social content that grows your audience and gives people a reason to follow",
  },
  {
    id: 6,
    image: "/services/carousel/cgi-carousel.jpg",
    title: "CGI Creation",
    category: "CGI",
    description: "We create 3D animation and visuals that show your product in ways a camera cannot",
  },
  {
    id: 7,
    image: "/services/carousel/dvc-carousel.jpg",
    title: "DVC Commercials",
    category: "Video Distribution",
    description: "We produce short, sharp video commercials built to hold attention and move people to act",
  },
  {
    id: 8,
    image: "/services/carousel/branding-carousel.jpg",
    title: "Branding & Visual Identity",
    category: "Identity & Design",
    description: "We design logos, colours and guidelines that make your brand look like itself everywhere it appears",
  },
   {
    id: 9,
    image: "/services/carousel/cinematography-carousel.jpg",
    title: "Cinematography & Videography",
    category: "Film Production",
    description: "We shoot and edit films that look cinematic and give your brand a story people remember",
  },
  {
    id: 10,
    image: "/services/carousel/pr-carousel.jpg",
    title: "PR Management & Media Relations",
    category: "Media & Influence",
    description: "We handle your press, media relationships and public image, so the right people hear your story",
  },
    {
    id: 11,
    image: "/services/carousel/web-carousel.jpg",
    title: "Web Development & Digital Experience",
    category: "Engineering",
    description: "We build fast Next.js, Shopify and WordPress websites that make it easy for visitors to buy",
  },
  {
    id: 12,
    image: "/services/carousel/cgi-carousel.jpg",
    title: "CGI Creation",
    category: "CGI",
    description: "We create 3D animation and visuals that show your product in ways a camera cannot",
  },
  {
    id: 13,
    image: "/services/carousel/social-growth-carousel.jpg",
    title: "Social Media Growth & Strategy",
    category: "Social Growth",
    description: "We plan and run social content that grows your audience and gives people a reason to follow",
  },
  {
    id: 14,
    image: "/services/carousel/dvc-carousel.jpg",
    title: "DVC Commercials",
    category: "Video Distribution",
    description: "We produce short, sharp video commercials built to hold attention and move people to act",
  },
]

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [isSnapping, setIsSnapping] = useState(false)
  const [radius, setRadius] = useState(610)
  const [cardDimensions, setCardDimensions] = useState({ width: 235, height: 360, activeWidth: 340, activeHeight: 400 })

  const rotation = useMotionValue(0)

  // Responsive 3D cylinder radius and card size adjustment (wider radius & dynamic sizing)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setRadius(295)
        setCardDimensions({
          width: 115,
          height: 195,
          activeWidth: 200,
          activeHeight: 280
        })
      } else if (window.innerWidth < 1024) {
        setRadius(445)
        setCardDimensions({
          width: 175,
          height: 275,
          activeWidth: 265,
          activeHeight: 325
        })
      } else {
        setRadius(610)
        setCardDimensions({
          width: 235,
          height: 360,
          activeWidth: 340,
          activeHeight: 400
        })
      }
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Auto-scroll animation effect
  useEffect(() => {
    // Stop auto-scroll only if a card is expanded or if we are snapping
    if (activeIndex !== null || isSnapping) return

    const controls = animate(rotation, rotation.get() - 360, {
      ease: "linear",
      duration: 35, // time in seconds for one full loop
      repeat: Infinity,
    })

    return () => controls.stop()
  }, [activeIndex, isSnapping, rotation])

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
      setIsSnapping(true)
      const target = Math.round(rotation.get() / step) * step + step
      animate(rotation, target, {
        type: "spring",
        stiffness: 100,
        damping: 20,
        onComplete: () => setIsSnapping(false),
      })
    }
  }

  const handleNext = () => {
    const step = 360 / CARDS.length
    if (activeIndex !== null) {
      const newIndex = (activeIndex + 1) % CARDS.length
      handleCardClick(newIndex)
    } else {
      setIsSnapping(true)
      const target = Math.round(rotation.get() / step) * step - step
      animate(rotation, target, {
        type: "spring",
        stiffness: 100,
        damping: 20,
        onComplete: () => setIsSnapping(false),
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
        className="relative w-full h-[410px] sm:h-[480px] md:h-[560px] flex items-center justify-center"
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={{
            z: -120,
            rotateY: rotation,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {CARDS.map((card, idx) => {
            const step = 360 / CARDS.length
            const baseAngle = idx * step

            // Shift neighboring cards by the exact half-width expansion in 3D X-space so all gaps remain identical when a card opens
            let angleOffset = 0
            if (activeIndex !== null) {
              const N = CARDS.length
              let diff = idx - activeIndex
              if (diff > N / 2) diff -= N
              if (diff < -N / 2) diff += N

              const absDiff = Math.abs(diff)
              if (absDiff > 0 && absDiff <= 3) {
                const deltaX = (cardDimensions.activeWidth - cardDimensions.width) / 2
                const baseRad = (absDiff * step * Math.PI) / 180
                const targetSin = Math.min(0.98, Math.sin(baseRad) + deltaX / radius)
                const newAngleDeg = (Math.asin(targetSin) * 180) / Math.PI
                const pushAngle = newAngleDeg - absDiff * step
                angleOffset = diff > 0 ? pushAngle : -pushAngle
              }
            }

            const cardAngle = baseAngle + angleOffset
            const isActive = activeIndex === idx
            const isAnyActive = activeIndex !== null

            return (
              <motion.div
                key={card.id}
                onClick={(e) => {
                  e.stopPropagation()
                  handleCardClick(idx)
                }}
                className="absolute cursor-pointer rounded-[26px] md:rounded-[34px] overflow-hidden border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] group"
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                animate={{
                  width: isActive ? cardDimensions.activeWidth : cardDimensions.width,
                  height: isActive ? cardDimensions.activeHeight : cardDimensions.height,
                  // Position card in a 3D cylinder at consistent radius so the gap stays exact
                  transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                  scale: 1,
                  opacity: isAnyActive ? (isActive ? 1 : 0.8) : 1,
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
                    sizes="(max-width: 640px) 165px, (max-width: 1024px) 230px, 300px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                  {/* Title overlay (visible when not expanded) */}
                  <AnimatePresence>
                    {!isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-4 left-4 right-4 pointer-events-none"
                      >
                        <p className="text-[10px] md:text-xs font-bold text-[#E38900] tracking-wider uppercase mb-1">
                          {card.category}
                        </p>
                        <h4 className="text-sm md:text-base font-black font-display text-white uppercase leading-tight truncate">
                          {card.title}
                        </h4>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Details Overlay (visible when expanded directly on top of card) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        onClick={(e) => e.stopPropagation()}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-20 p-4 sm:p-6 md:p-8 flex flex-col justify-between text-left"
                      >
                        {/* Circle Close Button at Top Right */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleClose()
                          }}
                          className="absolute top-4 right-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-accent-hover hover:border-accent-hover/50 bg-black/50 hover:bg-black/70 active:scale-90 transition-all duration-300 z-30"
                          aria-label="Close details"
                        >
                          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>

                        <div className="flex-grow overflow-y-auto pr-1 no-scrollbar">
                          <span className="text-[9px] md:text-xs font-bold tracking-widest text-[#E38900] uppercase mb-1.5 block">
                            {card.category}
                          </span>
                          <h3 className="font-display text-sm sm:text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-2 leading-tight pr-6">
                            {card.title}
                          </h3>
                          <p className="text-[10px] sm:text-xs md:text-sm text-white/70 font-sans leading-relaxed">
                            {card.description}
                          </p>
                        </div>

                        <div className="mt-2.5 pt-2.5 border-t border-white/10 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                            }}
                            className="w-full py-1.5 sm:py-2.5 rounded-full bg-[#E38900] text-[#0A0A0A] font-bold text-[10px] sm:text-xs md:text-sm hover:scale-102 hover:bg-[#012874] hover:text-white active:scale-98 transition-all duration-300 shadow-md flex items-center justify-center gap-1.5"
                          >
                            View Case Study
                            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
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
          className="p-2.5 rounded-full border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-[border-color,color,background-color,transform] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer bg-white/5 hover:bg-white/10 flex items-center justify-center active:scale-95"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="p-2.5 rounded-full border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-[border-color,color,background-color,transform] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer bg-white/5 hover:bg-white/10 flex items-center justify-center active:scale-95"
          aria-label="Next card"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Custom Branding Logo in Bottom-Right Corner */}
      {/* <div className="absolute bottom-8 right-8 hidden sm:flex items-center font-sans tracking-widest text-white/20 uppercase select-none text-xs md:text-sm">
        <div className="flex flex-col text-right mr-1.5 leading-none font-bold">
          <span>V</span>
          <span>E</span>
        </div>
        <div className="text-xl md:text-2xl font-black font-display text-white">V</div>
      </div> */}
    </section>
  )
}