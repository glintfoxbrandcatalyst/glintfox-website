"use client"

import React, { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const cardsData = [
  {
    id: 1,
    src: "/images/card1_monolith.png",
    alt: "Monolith",
    width: 160,
    height: 250,
    desktopX: -880,
    animX: -600,
    animScale: 0.85,
    zIndex: 10,
  },
  {
    id: 2,
    src: "/images/card2_neon_bust.png",
    alt: "Neon Bust",
    width: 220,
    height: 330,
    desktopX: -665,
    animX: -480,
    animScale: 0.85,
    zIndex: 20,
  },
  {
    id: 3,
    src: "/images/card3_astronaut.png",
    alt: "Astronaut",
    width: 290,
    height: 435,
    desktopX: -385,
    animX: -360,
    animScale: 0.9,
    zIndex: 30,
  },
  {
    id: 4, // Center expanding card
    src: "/images/card4_earth.png",
    alt: "Earth Space",
    width: 430,
    height: 620,
    desktopX: 0,
    animX: 0,
    animScale: 1,
    isCenter: true,
    zIndex: 40,
  },
  {
    id: 5,
    src: "/images/card5_mars.png",
    alt: "Mars",
    width: 290,
    height: 435,
    desktopX: 385,
    animX: 360,
    animScale: 0.9,
    zIndex: 30,
  },
  {
    id: 6,
    src: "/images/card6_crystal.png",
    alt: "Crystal",
    width: 220,
    height: 330,
    desktopX: 665,
    animX: 480,
    animScale: 0.85,
    zIndex: 20,
  },
  {
    id: 7,
    src: "/images/card7_visor.png",
    alt: "Visor",
    width: 160,
    height: 250,
    desktopX: 880,
    animX: 600,
    animScale: 0.85,
    zIndex: 10,
  }
]

export default function ScrollImageExpand() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const mm = gsap.matchMedia()

    mm.add({
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)"
    }, (context) => {
      const { isDesktop, isMobile } = context.conditions as { isDesktop: boolean; isMobile: boolean }

      if (isDesktop) {
        // 1. Create scrub-based timeline pinned to containerRef
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=200%", // pinned scroll distance
            scrub: 0.5,      // smooth scrubbing
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
          }
        })

        // Scale the stage from its initial responsive scale to 1
        tl.to(stageRef.current, {
          scale: 1,
          ease: "none",
        }, 0)

        // Header translates up and fades out early
        tl.to(headerRef.current, {
          opacity: 0,
          y: -120,
          duration: 0.15,
          ease: "power1.out",
        }, 0)

        // Animate each card outward, scale down, and fade out
        cardsData.forEach((card, idx) => {
          const cardEl = cardRefs.current[idx]
          if (!cardEl) return

          if (card.isCenter) {
            // Center Card (Card 4) expands to fill screen width and height, and border-radius goes to 0
            tl.to(cardEl, {
              width: "100vw",
              height: "100vh",
              borderRadius: 0,
              ease: "none",
            }, 0)
          } else {
            tl.to(cardEl, {
              x: card.animX,
              opacity: 0,
              scale: card.animScale,
              ease: "none",
            }, 0)
          }
        })

        // Section container background fades from off-white to solid dark
        tl.to(containerRef.current, {
          backgroundColor: "#0A0A0A",
          ease: "none",
        }, 0)

        // Scroll hint fades out early
        tl.to(hintRef.current, {
          opacity: 0,
          ease: "none",
        }, 0)
      }

      if (isMobile && scrollContainerRef.current) {
        const cards = gsap.utils.toArray<HTMLElement>(".mobile-card")
        cards.forEach((card) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              scroller: scrollContainerRef.current,
              horizontal: true,
              start: "left right", // when the left of the card is at the right of the container
              end: "right left",   // when the right of the card is at the left of the container
              scrub: true,
            }
          })

          tl.fromTo(card,
            {
              scale: 0.8,
              opacity: 0.4,
              rotateY: 20
            },
            {
              scale: 1.05,
              opacity: 1,
              rotateY: 0,
              duration: 0.5,
              ease: "sine.inOut"
            }
          )
            .to(card,
              {
                scale: 0.8,
                opacity: 0.4,
                rotateY: -20,
                duration: 0.5,
                ease: "sine.inOut"
              }
            )
        })
      }

    }, containerRef)

    // Force ScrollTrigger to calculate positions immediately on mount
    ScrollTrigger.refresh()

    return () => mm.revert()
  }, [isMounted])

  // SSR Fallback (Simple static centered layout for server rendering)
  if (!isMounted) {
    return (
      <section className="relative w-full py-32 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0A0A0A] mb-12 text-center">
          Recode Your Digital Presence
        </h2>
        <div className="w-[380px] h-[570px] rounded-3xl overflow-hidden relative">
          <Image
            src="/images/card4_earth.png"
            alt="Earth Space View"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full md:h-screen bg-[#FAF9F6] overflow-hidden flex flex-col justify-start md:justify-center items-center py-16 md:py-0"
    >
      <style>{`
        .gallery-stage {
          transform: scale(0.5);
          transform-origin: center center;
        }
        @media (min-width: 1024px) and (min-height: 700px) {
          .gallery-stage {
            transform: scale(0.65);
          }
        }
        @media (min-width: 1280px) and (min-height: 800px) {
          .gallery-stage {
            transform: scale(0.8);
          }
        }
        @media (min-width: 1536px) and (min-height: 950px) {
          .gallery-stage {
            transform: scale(1);
          }
        }
        /* Mobile scrollbar hiding */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .gallery-header {
          position: relative;
        }
        @media (min-width: 768px) {
          .gallery-header {
            position: absolute !important;
            top: 60px !important;
            left: 0;
            width: 100%;
          }
        }
        @media (min-width: 1024px) {
          .gallery-header {
            top: 80px !important;
          }
        }
        @media (min-width: 1440px) {
          .gallery-header {
            top: 100px !important;
          }
        }
        /* Prevent header overlap on small screens and heights */
        @media (min-width: 768px) and (max-height: 800px) {
          .gallery-heading {
            font-size: 2rem !important;
          }
        }
        @media (min-width: 768px) and (max-height: 680px) {
          .gallery-heading {
            font-size: 1.6rem !important;
          }
          .gallery-header {
            top: 30px !important;
          }
        }
        @media (min-width: 768px) and (max-height: 580px) {
          .gallery-heading {
            font-size: 1.35rem !important;
          }
          .gallery-header {
            top: 15px !important;
          }
        }
      `}</style>

      {/* Section Heading Header (Fades out early, absolute on desktop to sit cleanly above cards) */}
      <div
        ref={headerRef}
        className="gallery-header w-full text-center px-6 z-40 pt-8 md:pt-0 pb-4 md:pb-0"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase mb-3 block">
          Brand Evolution
        </span>
        <h2 className="gallery-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black uppercase text-[#0A0A0A] leading-none tracking-tight">
          Recode Your <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #0A0A0A" }}>Digital Presence</span>
        </h2>
      </div>

      {/* Desktop Gallery Stage (Absolute positioned to cover full screen) */}
      <div
        ref={stageRef}
        className="gallery-stage hidden md:flex absolute inset-0 items-center justify-center pointer-events-none"
      >
        {cardsData.map((card, idx) => {
          if (card.isCenter) {
            return (
              <React.Fragment key={card.id}>
                {/* Placeholder to keep layout stable */}
                <div
                  style={{ width: `${card.width}px`, height: `${card.height}px` }}
                  className="shrink-0 pointer-events-none"
                />
                <div
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  style={{
                    width: `${card.width}px`,
                    height: `${card.height}px`,
                    zIndex: card.zIndex,
                  }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.25)] rounded-3xl"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative w-full h-full pointer-events-auto"
                  >
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </div>
              </React.Fragment>
            )
          }

          return (
            <div
              key={card.id}
              ref={(el) => {
                cardRefs.current[idx] = el
              }}
              style={{
                width: `${card.width}px`,
                height: `${card.height}px`,
                left: `calc(50% + ${card.desktopX}px)`,
                zIndex: card.zIndex,
              }}
              className="absolute shrink-0 top-1/2 -translate-y-1/2 -translate-x-1/2"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes={`${card.width}px`}
                  className="object-cover"
                />
              </motion.div>
            </div>
          )
        })}
      </div>

      {/* Mobile Swipeable Gallery (Horizontal snap list with scroll-based 3D coverflow scale effect) */}
      <div
        ref={scrollContainerRef}
        style={{
          paddingLeft: "calc(50vw - 135px)",
          paddingRight: "calc(50vw - 135px)",
        }}
        className="flex md:hidden w-full overflow-x-auto gap-4 py-8 snap-x snap-mandatory no-scrollbar [perspective:1000px]"
      >
        {cardsData.map((card, idx) => (
          <div
            key={card.id}
            className="mobile-card w-[270px] h-[405px] shrink-0 snap-center rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 bg-[#FAF9F6] [transform-style:preserve-3d] will-change-transform"
          >
            <div className="relative w-full h-full">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="270px"
                className="object-cover pointer-events-none"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Indicator Hint at bottom (Fades out as user scrolls, Desktop only) */}
      <div
        ref={hintRef}
        className="hidden md:flex absolute bottom-10 flex-col items-center gap-2 text-[#0A0A0A]/40 z-20 pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">
          Scroll to expand
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#0A0A0A]/60" />
        </motion.div>
      </div>
    </div>
  )
}
