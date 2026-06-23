"use client"

import React, { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const LINES = [
  {
    words: [
      { text: "WE", highlight: false },
      { text: "TRANSFORM", highlight: false },
      { text: "AMBITIOUS", highlight: false },
      { text: "BRANDS", highlight: false },
      { text: "INTO", highlight: false }
    ]
  },
  {
    words: [
      { text: "UNFORGETTABLE", highlight: false },
      { text: "EXPERIENCES", highlight: false },
      { text: "THROUGH", highlight: false },
      { text: "STRATEGIC", highlight: true },
      { text: "DESIGN,", highlight: true }
    ]
  },
  
]

export default function ScrollTextReveal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const ctx = gsap.context(() => {
      // Create a scrub timeline without pinning.
      // Adjusted scroll trigger and stagger to make the animation faster and ensure everything reveals fully while visible.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // starts as it enters
          end: "bottom 35%", // finishes while the text is fully on screen
          scrub: 0.8,       // faster, more responsive scrub
          pin: false,       // no pinning
          pinSpacing: false,
          invalidateOnRefresh: true,
        }
      })

      const spans = textRef.current?.querySelectorAll(".reveal-letter")
      if (spans && spans.length > 0) {
        spans.forEach((span, index) => {
          const isHighlight = span.classList.contains("highlight")
          
          tl.to(span, {
            opacity: 1,
            color: isHighlight ? "#6366F1" : "#0A0A0A", // Violet highlight or solid black
            duration: 0.1,
          }, index * 0.007) // faster stagger interval
        })
      }
    }, containerRef)

    // Force recalculating triggers on layout load
    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [isMounted])

  if (!isMounted) {
    return (
      <section className="relative w-full py-32 md:py-48 lg:py-56 bg-[#FAF9F6] flex items-center justify-center px-6 md:px-12">
        <div className="w-full max-w-[1400px] mx-auto text-center">
          <div className="font-display text-[clamp(1.25rem,2.8vw,3.25rem)] font-black uppercase tracking-tight leading-snug flex flex-col gap-2 md:gap-4 justify-center items-center w-full">
            {LINES.map((line, lineIdx) => (
              <div
                key={lineIdx}
                className="flex flex-wrap sm:flex-nowrap justify-center w-full text-center"
              >
                {line.words.map((word, wordIdx) => (
                  <span
                    key={wordIdx}
                    className="inline-block mr-2.5 sm:mr-3 md:mr-4 mb-1.5 sm:mb-2 text-[#0A0A0A] opacity-15"
                  >
                    {word.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full py-32 md:py-48 lg:py-26 bg-[#FAF9F6] overflow-hidden flex items-center justify-center px-6 md:px-12"
      style={{
        backgroundImage: `
          radial-gradient(circle at center, transparent 40%, #FAF9F6 95%),
          linear-gradient(rgba(10, 10, 10, 0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(10, 10, 10, 0.015) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        backgroundPosition: "center center",
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto text-center z-10">
        <div
          ref={textRef}
          className="font-display text-[clamp(1.25rem,2.8vw,3.25rem)] font-black uppercase tracking-tight leading-snug flex flex-col gap-2 md:gap-4 justify-center items-center w-full"
        >
          {LINES.map((line, lineIdx) => (
            <div
              key={lineIdx}
              className="flex flex-wrap sm:flex-nowrap justify-center w-full text-center"
            >
              {line.words.map((word, wordIdx) => (
                <span
                  key={wordIdx}
                  className="inline-block whitespace-nowrap mr-2.5 sm:mr-3 md:mr-4 mb-1.5 sm:mb-2"
                >
                  {word.text.split("").map((char, charIdx) => (
                    <span
                      key={charIdx}
                      className={`reveal-letter inline-block opacity-0 text-[#0A0A0A] select-none ${
                        word.highlight ? "highlight" : ""
                      }`}
                      style={{
                        transformStyle: "preserve-3d",
                        willChange: "opacity, color",
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
