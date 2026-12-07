"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Terminal, Shield, Cpu, Code2, Layers, Search, Sparkles, ChevronRight, ShoppingCart, Smartphone, Wrench, WrenchIcon } from "lucide-react"
import webDevContent from "@/content/services/web-development.json"

gsap.registerPlugin(ScrollTrigger)

const {
  hero: HERO,
  capabilities: CAPABILITIES,
  techStack: TECH_STACK_SECTION,
  lighthouseScores: LIGHTHOUSE,
  cta: CTA,
} = webDevContent.sections

const PANEL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  perf: Cpu,
  sec: WrenchIcon,
  cms: Layers,
  "seo-opt": Search,
  ecommerce: ShoppingCart,
  mobile: Smartphone,
}

const PANELS = CAPABILITIES.panels.map((p) => ({
  id: p.id,
  title: p.title,
  icon: PANEL_ICONS[p.id] ?? Cpu,
  desc: p.description,
  code: `const ${p.id.replace(/[^a-zA-Z0-9]/g, "_")} = ${JSON.stringify(p.codePreview, null, 2)};`,
}))

const TECH_STACK = TECH_STACK_SECTION.items

export default function WebDevelopmentPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activePanel, setActivePanel] = useState("perf")
  const [typedCode, setTypedCode] = useState("")

  // Interactive Typing Terminal
  useEffect(() => {
    const code = JSON.stringify(HERO.terminalPreview.payload, null, 2)
    let i = 0
    const interval = setInterval(() => {
      setTypedCode(code.substring(0, i))
      i++
      if (i > code.length) clearInterval(interval)
    }, 25)
    return () => clearInterval(interval)
  }, [])

  // GSAP ScrollTrigger for Sticky Panel Highlight
  useEffect(() => {
    const ctx = gsap.context(() => {
      PANELS.forEach((panel) => {
        ScrollTrigger.create({
          trigger: `#content-${panel.id}`,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) {
              setActivePanel(panel.id)
            }
          }
        })
      })
    })

    return () => ctx.revert()
  }, [])

  const handleSidebarClick = (id: string) => {
    document.getElementById(`content-${id}`)?.scrollIntoView({ behavior: "smooth" })
    setActivePanel(id)
  }

  return (
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col bg-[#070b10] text-[#F3F4F6] selection:bg-[#3A82A4]/30 selection:text-white overflow-x-clip">
      <main className="flex-grow">
        {/* Terminal Ide Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(58,130,164,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(58,130,164,0.08)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
          <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-[#3A82A4]/15 blur-[130px] rounded-full pointer-events-none z-0" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
            {/* Typographic details */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <Badge variant="dark" className="mb-6 border-[#3A82A4]/45 bg-[#3A82A4]/12 text-[#6ec2e8]">
                {HERO.badge}
              </Badge>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none text-white font-anton">
                {HERO.headline.line1} <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #3A82A4" }}>
                  {HERO.headline.outlined}
                </span>
              </h1>

              <p className="mt-6 text-sm md:text-base text-gray-400 leading-relaxed font-sans font-semibold max-w-lg">
                {HERO.description}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <Button
                  variant="primary"
                  className="bg-[#3A82A4] text-white border-[#3A82A4] hover:bg-transparent hover:text-[#6ec2e8]"
                  onClick={() => document.getElementById("tech-breakdown")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {HERO.cta.label}
                </Button>
              </div>
            </div>

            {/* IDE Mockup */}
            <div className="lg:col-span-6 w-full">
              <div className="w-full bg-[#0e151f] border border-[#3A82A4]/25 rounded-3xl overflow-hidden shadow-2xl">
                {/* Window header */}
                <div className="bg-[#121c29] border-b border-[#3A82A4]/20 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500/80" />
                    <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80" />
                    <span className="w-3.5 h-3.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 font-sans flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#3A82A4]" /> {HERO.terminalPreview.windowTitle}
                  </span>
                  <div className="w-8" />
                </div>
                {/* Code body */}
                <div className="p-6 md:p-8 font-mono text-xs sm:text-sm text-[#7dd3fc] min-h-[260px] select-none whitespace-pre-wrap leading-relaxed">
                  {typedCode}
                  <span className="animate-pulse bg-[#3A82A4] w-2 h-4 inline-block ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Sidebar Section */}
        <section  className="relative w-full py-24 md:py-36 bg-[#0E111A] border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Sticky Left Sidebar Outline */}
              <div className="lg:col-span-4 lg:sticky lg:top-32 flex flex-col gap-4">
                <Badge variant="dark" className="w-max border-gray-800 mb-2">{CAPABILITIES.badge}</Badge>
                <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight">
                  {CAPABILITIES.heading}
                </h2>
                <div className="mt-8 flex flex-col gap-2">
                  {PANELS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSidebarClick(p.id)}
                      className={`text-left py-3 px-5 rounded-2xl border transition-all text-xs font-bold tracking-wider uppercase font-sans flex items-center justify-between cursor-pointer ${activePanel === p.id
                          ? "bg-accent-hover/15 border-accent-hover text-accent-hover"
                          : "border-transparent text-gray-500 hover:text-gray-300"
                        }`}
                    >
                      <span className="flex items-center gap-2">
                        {React.createElement(p.icon, { className: "w-4 h-4" })}
                        {p.title.split(" ")[0]} {p.title.split(" ").slice(1).join(" ")}
                      </span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${activePanel === p.id ? "translate-x-1" : "opacity-0"}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Scrolling Content Cards */}
              <div className="lg:col-span-8 flex flex-col gap-12 pl-0 lg:pl-8">
                {PANELS.map((p) => {
                  const Icon = p.icon
                  return (
                    <div
                      key={p.id}
                      id={`content-${p.id}`}
                      className="p-8 md:p-12 bg-[#131722]/60 border border-gray-800 rounded-3xl flex flex-col gap-6 scroll-mt-32"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#3A82A4]/15 flex items-center justify-center border border-[#3A82A4]/30">
                          <Icon className="w-5 h-5 text-[#6ec2e8]" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-black uppercase text-white">
                          {p.title}
                        </h3>
                      </div>
                      <p className="text-gray-400 text-sm md:text-base font-semibold font-sans leading-relaxed">
                        {p.desc}
                      </p>
                      {/* Code Snippet Preview */}
                      <div className="bg-[#070b10] rounded-2xl p-5 border border-[#3A82A4]/25 font-mono text-[11px] md:text-xs text-[#7dd3fc]/90 whitespace-pre">
                        {p.code}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Tech Grid */}
        <section id="tech-breakdown" className="relative w-full py-24 md:py-36 bg-[#0B0D13] border-t border-gray-900 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="border-gray-800 text-gray-400 mb-4 bg-neutral-900">
                {TECH_STACK_SECTION.badge}
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                {TECH_STACK_SECTION.heading}
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {TECH_STACK.map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-[#131722] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between group hover:border-accent-hover/50 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-[#3A82A4] opacity-75 group-hover:opacity-100 transition-opacity" />
                    <h4 className="font-display font-black text-sm uppercase text-white">
                      {tech.name}
                    </h4>
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-sans">
                    {tech.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lighthouse Audit Performance Stats */}
        <section className="relative w-full py-20 bg-[#0E111A] border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {LIGHTHOUSE.items.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-anton text-2xl font-black shadow-lg shadow-emerald-950/20">
                  {item.score}
                </div>
                <p className="mt-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* IDE Neon Styled CTA Block */}
        <section className="relative w-full py-28 bg-[#070b10] border-t border-gray-900 text-center px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3A82A4]/15 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight leading-none font-anton">
              {CTA.headline.line1} <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #3A82A4" }}>
                {CTA.headline.outlined}
              </span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-gray-400 font-sans max-w-md font-semibold leading-relaxed">
              {CTA.description}
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="bg-[#3A82A4] text-white border-[#3A82A4] hover:bg-transparent hover:text-[#6ec2e8]"
                onClick={() => (window.location.href = CTA.button.href)}
              >
                {CTA.button.label} <Code2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
