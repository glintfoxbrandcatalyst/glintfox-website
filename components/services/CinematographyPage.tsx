"use client"

import React, { useEffect, useRef, useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Film, Camera, Video, Sparkles, ArrowRight, Radio, Focus, Sliders, Volume2 } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const PRODUCTION_STAGES = [
  {
    step: "01",
    title: "Pre-Production & Story",
    description: "Concept development, scripting, and art direction. We build the narrative architecture and storyboards before a single camera is prepped.",
    icon: Film,
    accent: "#E38900",
    bgImage: "/images/strategy.png"
  },
  {
    step: "02",
    title: "Cinematic Production",
    description: "Equipped with high-end camera rigs, professional cinema lighting, and industry-grade stabilization, our crews capture raw emotion and high-fidelity visuals.",
    icon: Camera,
    accent: "#00BAF5",
    bgImage: "/images/team_story.png"
  },
  {
    step: "03",
    title: "Post-Production & Editorial",
    description: "Bespoke color grading, visual effects, and professional soundscapes that transform raw video into a narrative masterpiece that commands attention.",
    icon: Video,
    accent: "#CD0140",
    bgImage: "/images/ai.png"
  }
]

const DELIVERABLES = [
  { title: "Brand Films", desc: "High-impact signature videos highlighting your mission and values." },
  { title: "Commercial Ads", desc: "Short, snappy, conversion-focused spots for TV and social distribution." },
  { title: "Social First Assets", desc: "Vertical hooks and micro-stories formatted specifically for mobile feeds." },
  { title: "Documentary Profiles", desc: "In-depth case studies and founder profiles that build trust." },
  { title: "Product Spotlights", desc: "Highly detailed, macro-cinematography focusing on product design." },
  { title: "Drone & Aerial Coverage", desc: "FAA-certified aerial operations providing sweeping cinematic perspectives." }
]

const BTS_ITEMS = [
  {
    label: "A-CAM SETUP",
    title: "RED V-Raptor 8K VV",
    spec: "Cooke Anamorphic / i S7 lenses, Arri Matte Box, Teradek Bolt 4K transmitter.",
    tapeColor: "bg-yellow-400 text-black",
    image: "/images/vertex.png"
  },
  {
    label: "SET MONITORS",
    title: "Director's Cage",
    spec: "SmallHD Cine 7 monitor, wooden camera cage system, dual V-mount backplates.",
    tapeColor: "bg-red-500 text-white",
    image: "/images/apex.png"
  },
  {
    label: "SOUND DECK",
    title: "Multi-Track Recording",
    spec: "Sound Devices 833 mixer, Wisycom wireless channels, Sennheiser shotgun units.",
    tapeColor: "bg-blue-500 text-white",
    image: "/images/connectivity.png"
  }
]

export default function CinematographyPage() {
  const horizontalSectionRef = useRef<HTMLDivElement>(null)
  const horizontalTrackRef = useRef<HTMLDivElement>(null)
  const viewfinderRef = useRef<HTMLDivElement>(null)

  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  // 3D Parallax Tilt calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = viewfinderRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setTilt({
      x: -(y / rect.height) * 16, // max 16 deg X-rotation
      y: (x / rect.width) * 16    // max 16 deg Y-rotation
    })
  }

  const handleMouseLeaveCard = () => {
    setTilt({ x: 0, y: 0 })
  }

  useEffect(() => {
    const track = horizontalTrackRef.current
    const section = horizontalSectionRef.current
    if (!track || !section) return

    const ctx = gsap.context(() => {
      const scrollWidth = track.scrollWidth
      const valToScroll = -(scrollWidth - window.innerWidth)

      gsap.to(track, {
        x: valToScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        }
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      <Navbar />

      <main className="flex-grow pt-16 md:pt-20">
        {/* LIGHT BG: Premium Hero Section with Camera Viewfinder Overlay */}
        <section className="relative min-h-[90vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-[#FAF9F6] px-6 py-12">
          {/* Subtle grid backdrop */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a05_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none z-0" />
          
          <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column Text details */}
            <div className="lg:col-span-6 flex flex-col items-start text-left relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge variant="accent" className="mb-6 bg-[#0A0A0A] text-white">
                  Cinematography Unit
                </Badge>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none text-[#0A0A0A] font-anton"
              >
                Visual Poetry. <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                  Commercial Hook.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-6 text-sm md:text-base text-[#0A0A0A]/70 font-sans max-w-md leading-relaxed font-semibold"
              >
                We craft cinematic brand narratives that engage the senses, build instant credibility, and drive conversions. No stock footage templates. Just custom commercial production.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-8"
              >
                <Button 
                  variant="primary" 
                  className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                  onClick={() => document.getElementById("process-section")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Explore Workflow <Play className="w-4 h-4 text-[#00BAF5]" />
                </Button>
              </motion.div>
            </div>

            {/* Right Column: Visual 3D Tilt Viewfinder Camera Mockup */}
            <div 
              className="lg:col-span-6 w-full relative flex items-center justify-center"
              style={{ perspective: 1200 }}
            >
              <motion.div 
                ref={viewfinderRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeaveCard}
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.15s ease-out"
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="w-full aspect-[16/10] bg-[#12141A] border border-black/10 rounded-3xl overflow-hidden shadow-2xl relative select-none group flex items-center justify-center"
              >
                {/* Background Grid Pattern within Card */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none z-0" />

                {/* 3D INTERACTIVE PHYSICAL CAMERA */}
                <div 
                  className="relative w-64 h-36 flex items-center justify-center pointer-events-none z-10 transition-transform duration-200"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Camera Body (Background 3D Layer) */}
                  <div 
                    className="absolute bg-neutral-800 border-2 border-neutral-750 w-52 h-32 rounded-2xl shadow-2xl flex flex-col justify-between p-3"
                    style={{
                      transform: `translateZ(-15px) translate(${tilt.y * 0.15}px, ${-tilt.x * 0.15}px)`,
                      transformStyle: "preserve-3d"
                    }}
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-6 h-1.5 bg-neutral-700 rounded-full" />
                      <div className="flex gap-1 items-center">
                        <div className="w-3 h-3 rounded-full bg-neutral-700 border border-neutral-650" />
                        <div className="w-4 h-1.5 bg-red-600 rounded-sm animate-pulse" />
                      </div>
                    </div>
                    <div className="text-[6px] text-neutral-500 font-mono tracking-widest font-bold self-end uppercase">
                      Glintfox 8K VV
                    </div>
                  </div>

                  {/* Lens Mount (Middle 3D Layer) */}
                  <div 
                    className="absolute w-28 h-28 rounded-full bg-neutral-850 border border-neutral-700 flex items-center justify-center shadow-lg"
                    style={{
                      transform: `translateZ(10px) translate(${tilt.y * 0.3}px, ${-tilt.x * 0.3}px)`,
                      transformStyle: "preserve-3d"
                    }}
                  >
                    {/* Inner Lens Glass with Flare (Foreground 3D Layer) */}
                    <div 
                      className="w-20 h-20 rounded-full bg-gradient-to-tr from-sky-950 via-neutral-900 to-indigo-950 border-2 border-neutral-800 flex items-center justify-center shadow-inner relative overflow-hidden"
                      style={{
                        transform: `translateZ(20px) translate(${tilt.y * 0.15}px, ${-tilt.x * 0.15}px)`
                      }}
                    >
                      {/* Lens Reflection Glare */}
                      <div className="absolute w-10 h-10 bg-white/10 rounded-full -top-1 -left-1 rotate-45 blur-[0.5px] pointer-events-none" />
                      
                      {/* Camera Iris center */}
                      <div className="w-8 h-8 rounded-full bg-neutral-950 border border-neutral-900 flex items-center justify-center">
                        <div className="w-3.5 h-3.5 rounded-full bg-[#00BAF5]/50 animate-pulse shadow-md shadow-[#00BAF5]/35" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Camera Viewfinder Overlay Elements */}
                <div 
                  className="absolute inset-4 border border-white/20 pointer-events-none flex flex-col justify-between p-4 font-mono text-[9px] md:text-[10px] text-white uppercase tracking-wider transition-all duration-300 group-hover:border-white/45 z-20"
                  style={{ transform: "translateZ(35px)" }}
                >
                  {/* Top line row */}
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-1.5 text-red-500 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping inline-block" />
                      ● REC
                    </div>
                    <div className="text-[8px] md:text-[9px] text-white/80">RAW 8K 24.00p</div>
                    <div className="flex items-center gap-1">
                      BAT 100%
                      <div className="w-6 h-3 border border-white/40 p-0.5 flex gap-0.5 rounded-sm">
                        <div className="bg-emerald-500 h-full w-1" />
                        <div className="bg-emerald-500 h-full w-1" />
                        <div className="bg-emerald-500 h-full w-1" />
                      </div>
                    </div>
                  </div>

                  {/* Middle Crosshair indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-45 pointer-events-none">
                    <div className="relative">
                      {/* Center Cross */}
                      <div className="w-6 h-[1px] bg-white absolute -left-3" />
                      <div className="h-6 w-[1px] bg-white absolute -top-3" />
                      {/* Circle bracket */}
                      <div className="w-12 h-12 rounded-full border border-white absolute -left-6 -top-6" />
                    </div>
                  </div>

                  {/* Corner bracket lines */}
                  {/* Top Left */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white" />
                  {/* Top Right */}
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white" />
                  {/* Bottom Left */}
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white" />
                  {/* Bottom Right */}
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white" />

                  {/* Bottom parameters row */}
                  <div className="flex justify-between items-end w-full mt-auto">
                    <div className="flex items-center gap-1"><Focus className="w-3.5 h-3.5 text-[#00BAF5]" /> F/2.8</div>
                    <div>ISO 800</div>
                    <div>1/60</div>
                    <div className="flex items-center gap-1"><Volume2 className="w-3.5 h-3.5" /> -12dB</div>
                  </div>
                </div>

                {/* 3D Depth Card Glass Border Overlay */}
                <div 
                  className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none z-30 group-hover:border-white/20 transition-all duration-300"
                  style={{ transform: "translateZ(15px)" }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* DARK BG: Horizontal Scroll Section (Process) */}
        <section id="process-section" ref={horizontalSectionRef} className="relative bg-neutral-950 text-white overflow-hidden border-t border-neutral-900">
          <div className="h-screen w-full flex flex-col justify-between py-12 md:py-16">
            <div className="px-6 md:px-16 max-w-7xl mx-auto w-full">
              <Badge variant="dark" className="border-neutral-800 text-neutral-400 mb-2 bg-neutral-900">
                Our Workflow
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-tight leading-none font-anton">
                How We Capture Excellence
              </h2>
            </div>

            {/* Horizontal Scroll Track */}
            <div ref={horizontalTrackRef} className="flex flex-row items-center gap-12 px-6 md:px-16 w-max relative">
              {PRODUCTION_STAGES.map((stage, idx) => {
                const IconComp = stage.icon
                return (
                  <div 
                    key={idx}
                    className="horizontal-item w-[80vw] md:w-[45vw] h-[52vh] md:h-[48vh] flex-shrink-0 bg-neutral-900/60 rounded-3xl border border-neutral-850 p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group select-none"
                  >
                    {/* Background decoration */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-700" 
                      style={{ backgroundImage: `url('${stage.bgImage}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/80 to-transparent" />

                    <div className="relative z-10 flex justify-between items-start">
                      <div className="w-14 h-14 rounded-2xl bg-neutral-800 flex items-center justify-center border border-neutral-750">
                        <IconComp className="w-6 h-6" style={{ color: stage.accent }} />
                      </div>
                      <span className="text-4xl md:text-5xl font-black font-anton tracking-wide text-neutral-800 group-hover:text-neutral-700 transition-colors">
                        {stage.step}
                      </span>
                    </div>

                    <div className="relative z-10 mt-auto">
                      <h3 className="text-2xl md:text-3xl font-black uppercase text-white mb-4">
                        {stage.title}
                      </h3>
                      <p className="text-neutral-455 text-xs md:text-sm font-semibold leading-relaxed max-w-md font-sans">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* Final slide placeholder for visual pacing */}
              <div className="horizontal-item w-[45vw] md:w-[25vw] h-[48vh] flex-shrink-0 flex flex-col justify-center items-center p-8 text-center select-none">
                <Radio className="w-12 h-12 text-[#00BAF5] mb-4 animate-ping" />
                <h4 className="text-lg font-bold uppercase text-neutral-400 font-anton">Ready to Action?</h4>
                <p className="text-[10px] text-neutral-600 mt-2 font-semibold font-sans">Let's script your success story today.</p>
              </div>
            </div>

            {/* Pagination spacer helper */}
            <div className="px-6 md:px-16 text-xs text-neutral-600 max-w-7xl mx-auto w-full flex justify-between">
              <span>Swipe or Scroll horizontally</span>
              <span>Glintfox Cinema Unit</span>
            </div>
          </div>
        </section>

        {/* LIGHT BG: What's Included / Service Breakdown */}
        <section className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-black/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div>
                <Badge variant="outline" className="border-black/10 text-neutral-600 mb-4 bg-white">
                  Deliverables
                </Badge>
                <h2 className="text-4xl md:text-5xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
                  Comprehensive Film Assets
                </h2>
                <p className="mt-6 text-[#0A0A0A]/60 font-sans text-xs sm:text-sm font-semibold leading-relaxed">
                  We don't just deliver a single MP4 file. We equip your marketing teams with a diversified content bundle optimized for television, website heroes, paid advertisements, and social reels.
                </p>
              </div>

              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                {DELIVERABLES.map((del, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -5, borderColor: "#00BAF5" }}
                    className="p-8 rounded-3xl bg-white border border-[#0A0A0A]/5 transition-colors shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-4 h-4 text-[#00BAF5]" />
                      <h3 className="font-display font-black text-sm uppercase tracking-wider text-[#0A0A0A]">
                        {del.title}
                      </h3>
                    </div>
                    <p className="text-[#0A0A0A]/60 text-xs font-sans leading-relaxed font-semibold">
                      {del.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DARK BG: Behind The Scenes (BTS) Section */}
        <section className="relative w-full py-24 md:py-36 bg-neutral-900 text-white border-t border-neutral-850">
          <div className="absolute inset-0 bg-[radial-gradient(#FAF9F6_1px,transparent_1px)] opacity-[0.02] [background-size:24px_24px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-neutral-800 bg-neutral-950">
                Behind The Scenes
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight font-anton">
                On Set: Production Hardware
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-neutral-400 font-sans max-w-md font-semibold leading-relaxed">
                We bring elite cinema tools directly to your filming sprint. Here is a look at the equipment capturing your story.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BTS_ITEMS.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 flex flex-col relative group overflow-hidden shadow-xl"
                >
                  {/* Styled Gaffer Tape Label */}
                  <div className="absolute top-4 left-4 z-25 font-mono text-[9px] font-black tracking-widest px-3 py-1 rounded-sm shadow-md uppercase select-none transform -rotate-2 group-hover:-rotate-1 transition-transform bg-[#E38900] text-black">
                    {item.label}
                  </div>

                  {/* Photo frame placeholder */}
                  <div className="w-full aspect-[16/10] bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden mb-6 relative mt-6">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-103 transition-all duration-700" 
                    />
                  </div>

                  <h3 className="font-display font-black text-base md:text-lg uppercase text-white mb-2 tracking-wide flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#00BAF5]" />
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-xs font-sans leading-relaxed font-semibold">
                    {item.spec}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DARK BG: Stats Section */}
        <section className="relative w-full py-20 bg-neutral-950 text-white border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
              <div>
                <div className="font-anton text-6xl md:text-7xl font-black text-[#E38900] tracking-tight">
                  50M+
                </div>
                <p className="mt-3 text-[10px] md:text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  Organic Views Generated
                </p>
              </div>
              <div>
                <div className="font-anton text-6xl md:text-7xl font-black text-[#00BAF5] tracking-tight">
                  100%
                </div>
                <p className="mt-3 text-[10px] md:text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  Custom Scripts & Styling
                </p>
              </div>
              <div>
                <div className="font-anton text-6xl md:text-7xl font-black text-[#CD0140] tracking-tight">
                  4.8x
                </div>
                <p className="mt-3 text-[10px] md:text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  Average CTR Increase
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LIGHT BG: CTA Block */}
        <section className="relative w-full py-28 md:py-36 bg-[#FAF9F6] border-t border-black/5 overflow-hidden px-6 text-center">
          <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-cta-cinema" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0A0A0A" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-cta-cinema)" />
            </svg>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <Badge variant="outline" className="mb-6 border-black/10 text-neutral-600 bg-white">Let's Shoot</Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] tracking-tight leading-tight font-anton">
              Ready to shoot your brand film?
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-xl font-semibold leading-relaxed">
              Don't compromise on visual fidelity. Partner with our elite cinematography division and dominate your space.
            </p>
            <div className="mt-10">
              <Button 
                variant="primary" 
                className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Book a Director's Session <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
