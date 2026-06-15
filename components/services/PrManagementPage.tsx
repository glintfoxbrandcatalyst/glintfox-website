"use client"

import React, { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Newspaper, Send, Users, ShieldAlert, Award, FileText, CheckCircle, ArrowRight } from "lucide-react"

const TABS = [
  {
    id: "media",
    title: "Media Relations",
    desc: "We place your brand story directly inside high-authority news publications (Forbes, Bloomberg, TechCrunch, etc.). Our deep journalist network ensures organic coverage, editorial write-ups, and interview features.",
    icon: Newspaper
  },
  {
    id: "reputation",
    title: "Reputation Design",
    desc: "Strategic narrative control, defensive SEO setups, and authoritative bio architectures across critical indexable outlets. We curate how the public and potential investors perceive your team.",
    icon: ShieldAlert
  },
  {
    id: "crisis",
    title: "Crisis Mitigation",
    desc: "Rapid response messaging, media training guidelines, and targeted publication outreach designed to defuse negative press cycles and redirect brand conversations under high-stress conditions.",
    icon: Users
  }
]

const STEPS = [
  { step: "01", title: "Narrative Discovery", desc: "Audit existing press assets, define competitive angles, and script pitch architectures." },
  { step: "02", name: "Journalist Seeding", desc: "Targeted outreach to specialized beat writers under embargo conditions." },
  { step: "03", name: "Publication Capture", desc: "Coordinating interviews, checking copy facts, and managing live publications." },
  { step: "04", name: "Amplification Run", desc: "Distributing coverage badges across owned channels to maximize credibility factors." }
]

export default function PrManagementPage() {
  const [activeTab, setActiveTab] = useState("media")
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0]

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#00BAF5]/20 selection:text-[#0A0A0A] overflow-x-clip">
      <Navbar />

      <main className="flex-grow pt-16 md:pt-20">
        {/* Newspaper Editorial Hero */}
        <section className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 border-b border-[#0A0A0A]/10">
          {/* Top Date Banner */}
          <div className="w-full flex justify-between items-center border-b-2 border-double border-[#0A0A0A]/20 pb-2 mb-8 text-[10px] md:text-xs font-bold tracking-widest font-sans text-[#0A0A0A]/60 uppercase">
            <span>GLINTFOX AUTHORITY REPORT</span>
            <span>VOL. 09 // NO. 24</span>
            <span>LONDON — NEW YORK</span>
          </div>

          <div className="text-center flex flex-col items-center">
            <Badge variant="outline" className="mb-6 border-[#0A0A0A]/20 text-[#0A0A0A]">
              PR Management
            </Badge>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none text-[#0A0A0A] font-anton max-w-5xl">
              Command The Press. <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                Own The Narrative.
              </span>
            </h1>

            <p className="mt-8 text-sm md:text-base text-[#0A0A0A]/70 leading-relaxed font-sans max-w-xl font-semibold">
              We engineer strategic media coverage, crisis protection frameworks, and authoritative press campaigns that position founders as industry benchmark leaders.
            </p>

            <div className="mt-10">
              <Button 
                variant="primary"
                className="bg-[#0A0A0A] text-white hover:bg-transparent hover:text-[#0A0A0A] uppercase text-xs tracking-wider"
                onClick={() => window.location.href = "/contact"}
              >
                Submit Pitch Request <Send className="w-4 h-4 text-[#00BAF5]" />
              </Button>
            </div>
          </div>
        </section>

        {/* Capabilities Sliding Tab Deck */}
        <section className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-neutral-800 bg-neutral-900">
                Outreach Core
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                Strategic Media Capabilities
              </h2>
            </div>

            {/* Tab Selection */}
            <div className="flex border-b border-neutral-800 justify-center gap-4 md:gap-8 mb-12">
              {TABS.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 px-2 text-xs md:text-sm font-bold tracking-wider uppercase font-sans flex items-center gap-2 cursor-pointer transition-all border-b-2 ${
                      isActive
                        ? "border-[#00BAF5] text-[#00BAF5]"
                        : "border-transparent text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.title}
                  </button>
                )
              })}
            </div>

            {/* Tab Content Window */}
            <div className="min-h-[220px] bg-neutral-900 border border-neutral-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center border border-neutral-700">
                      {React.createElement(currentTab.icon, { className: "w-5 h-5 text-[#00BAF5]" })}
                    </div>
                    <h3 className="text-2xl font-black uppercase text-white">
                      {currentTab.title}
                    </h3>
                  </div>
                  <p className="text-neutral-400 text-sm md:text-base font-semibold font-sans leading-relaxed max-w-3xl">
                    {currentTab.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Structured Outreach Roadmap Column Layout */}
        <section className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="outline" className="mb-4 border-black/10 text-neutral-600">Roadmap</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase text-[#0A0A0A] tracking-tight leading-tight">
                Our Editorial Timeline
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-l md:border-l-0 md:border-t border-[#0A0A0A]/10 pt-8 md:pt-12 pl-6 md:pl-0">
              {STEPS.map((s, idx) => (
                <div key={idx} className="relative flex flex-col items-start">
                  <span className="font-anton text-4xl font-black text-[#00BAF5] leading-none mb-4">
                    {s.step}
                  </span>
                  <h3 className="font-display font-black text-sm uppercase text-[#0A0A0A] tracking-wide mb-3">
                    {s.title || s.name}
                  </h3>
                  <p className="text-[#0A0A0A]/60 text-xs font-sans leading-relaxed font-semibold">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newspaper Bold Stats */}
        <section className="relative w-full bg-neutral-950 text-white py-16 md:py-24 border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <span className="font-anton text-6xl font-black text-[#00BAF5] tracking-tight">150+</span>
              <h4 className="mt-3 text-xs font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                <FileText className="w-4 h-4 text-[#00BAF5]" /> Editorial Placements
              </h4>
            </div>

            <div>
              <span className="font-anton text-6xl font-black text-[#E38900] tracking-tight">85%</span>
              <h4 className="mt-3 text-xs font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#E38900]" /> Pitch Capture Rate
              </h4>
            </div>

            <div>
              <span className="font-anton text-6xl font-black text-[#CD0140] tracking-tight">12M+</span>
              <h4 className="mt-3 text-xs font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                <Award className="w-4 h-4 text-[#CD0140]" /> Reader Reach Pool
              </h4>
            </div>
          </div>
        </section>

        {/* Trust-Focused CTA Block */}
        <section className="relative w-full py-28 md:py-40 bg-[#FAF9F6] border-t border-black/5 text-center px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase text-[#0A0A0A] tracking-tight leading-none font-anton">
              COMMAND THE NARRATIVE. <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                SECURE MATURITY.
              </span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-md font-semibold leading-relaxed">
              Don't leave your public image to chance. Let our elite media placement desk establish your market authority.
            </p>
            <div className="mt-10">
              <Button 
                variant="primary" 
                className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Schedule Press Audit <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
