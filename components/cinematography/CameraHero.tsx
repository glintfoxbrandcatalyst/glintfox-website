"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export default function CameraHero() {
  return (
    <section className="relative w-full bg-black text-white overflow-hidden pt-14 md:pt-16">
      <div className="relative w-full">
        <Image
          src="/bts-vid/videography-herov4.jpeg"
          alt="Cinematography Hero"
          width={2520}
          height={1080}
          priority
          sizes="100vw"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* DSLR Camera Viewfinder Frame Overlay */}
        <div className="absolute inset-0 z-[5] pointer-events-none select-none p-3 sm:p-6 md:p-8 lg:p-11 flex flex-col justify-between text-[#8C8C8C]">
          {/* TOP ROW */}
          <div className="relative flex items-start justify-between w-full">
            {/* Top-Left Bracket + REC / 24 fps */}
            <div className="relative pt-2.5 pl-3 sm:pt-4 sm:pl-5 md:pt-5 md:pl-7">
              {/* L-Bracket */}
              <div className="absolute top-0 left-0 w-10 h-10 sm:w-16 sm:h-16 md:w-28 md:h-24 border-t-[1.5px] border-l-[1.5px] sm:border-t-2 sm:border-l-2 border-[#7A7A7A]/80" />

              <div className="flex items-center gap-3 sm:gap-6 md:gap-10 font-sans text-[10px] sm:text-base md:text-xl lg:text-2xl tracking-wide font-normal text-[#8E8E8E]">
                <span className="flex items-center gap-1.5 sm:gap-2.5">
                  <span className="w-2 h-2 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 rounded-full bg-[#8E8E8E] inline-block" />
                  REC
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2.5">
                  24 fps
                  <span className="w-2 h-2 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 rounded-full bg-[#8E8E8E] inline-block" />
                </span>
              </div>
            </div>

            {/* Top-Right Bracket + Battery 100% */}
            <div className="relative pt-2.5 pr-3 sm:pt-4 sm:pr-5 md:pt-5 md:pr-7">
              {/* L-Bracket */}
              <div className="absolute top-0 right-0 w-10 h-10 sm:w-16 sm:h-16 md:w-28 md:h-24 border-t-[1.5px] border-r-[1.5px] sm:border-t-2 sm:border-r-2 border-[#7A7A7A]/80" />

              <div className="flex items-center gap-1.5 sm:gap-2.5 font-sans text-[10px] sm:text-base md:text-xl lg:text-2xl tracking-wide font-normal text-[#8E8E8E]">
                {/* Battery Icon (terminal on left matching reference) */}
                <svg
                  viewBox="0 0 44 20"
                  className="w-6 h-3 sm:w-9 sm:h-4 md:w-12 md:h-5 text-[#8E8E8E]"
                  fill="none"
                >
                  {/* Left terminal cap */}
                  <rect x="0.5" y="5.5" width="3" height="9" rx="0.8" fill="currentColor" />
                  {/* Outer battery body */}
                  <rect
                    x="4"
                    y="1.5"
                    width="38.5"
                    height="17"
                    rx="2.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  {/* Inner charge fill */}
                  <rect x="7" y="4" width="33" height="12" rx="1" fill="currentColor" />
                </svg>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* CENTER AUTOFOCUS RETICLE */}
          <div className="absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 w-8 h-6 sm:w-14 sm:h-10 md:w-20 md:h-14 flex items-center justify-center">
            {/* 4 Red Corner Ticks */}
            <span className="absolute top-0 left-0 w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 border-t-[1.5px] border-l-[1.5px] border-[#F87171]/65" />
            <span className="absolute top-0 right-0 w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 border-t-[1.5px] border-r-[1.5px] border-[#F87171]/65" />
            <span className="absolute bottom-0 left-0 w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 border-b-[1.5px] border-l-[1.5px] border-[#F87171]/65" />
            <span className="absolute bottom-0 right-0 w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 border-b-[1.5px] border-r-[1.5px] border-[#F87171]/65" />
            {/* Center Red Dot */}
            <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full bg-[#F87171]/75 shadow-[0_0_6px_rgba(248,113,113,0.45)]" />
          </div>

          {/* BOTTOM ROW */}
          <div className="relative flex items-end justify-between w-full">
            {/* Bottom-Left Bracket + Exposure Specs */}
            <div className="relative flex items-end">
              {/* L-Bracket */}
              <div className="w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24 border-b-[1.5px] border-l-[1.5px] sm:border-b-2 sm:border-l-2 border-[#7A7A7A]/80 shrink-0" />

              <div className="ml-3 sm:ml-6 md:ml-8 flex items-center gap-3 sm:gap-6 md:gap-9 font-sans text-[10px] sm:text-base md:text-xl lg:text-2xl tracking-wide font-normal text-[#8E8E8E] leading-none pb-0.5">
                <span>1/48</span>
                <span>f/2.8</span>
                <span>ISO 800</span>
              </div>
            </div>

            {/* Bottom-Right Bracket + AUD Meter & Speaker */}
            <div className="relative flex items-end">
              {/* AUD + 9 level squares */}
              <div className="mr-3 sm:mr-6 md:mr-8 flex items-center gap-2 sm:gap-3.5 font-sans text-[10px] sm:text-base md:text-xl lg:text-2xl tracking-wide font-normal text-[#8E8E8E] leading-none pb-0.5">
                <span>AUD</span>
                <div className="flex items-center gap-0.5 sm:gap-1">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                    <span
                      key={idx}
                      className={`w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ${
                        idx < 5
                          ? "bg-[#8E8E8E]"
                          : "border border-[#8E8E8E]/80 bg-transparent"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom-Right L-Bracket with Speaker Icon inside */}
              <div className="relative w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24 border-b-[1.5px] border-r-[1.5px] sm:border-b-2 sm:border-r-2 border-[#7A7A7A]/80 flex items-end justify-end pb-2 pr-2 sm:pb-3.5 sm:pr-3.5 md:pb-5 md:pr-5">
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-7 md:h-7 text-[#8E8E8E]"
                  fill="currentColor"
                >
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path
                    d="M15.54 8.46a5 5 0 010 7.07M18.36 5.64a9 9 0 010 12.73"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Top Overlay Typography matching reference */}
        <div className="absolute inset-0 z-10 w-full px-4 sm:px-12 md:px-16 lg:px-24 pt-[14%] sm:pt-[11%] md:pt-[10%] flex flex-col items-end justify-start pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex flex-col items-end text-right"
          >
            <p className="mb-0.5 sm:mb-2 font-sans font-extrabold uppercase text-white text-[7px] xs:text-[9px] sm:text-sm md:text-lg lg:text-xl tracking-[0.12em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              ART OF
            </p>
            <h1 className="font-display font-black uppercase text-[#FFC400] text-sm sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] text-right">
              CINEMATOGRAPHY
            </h1>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
