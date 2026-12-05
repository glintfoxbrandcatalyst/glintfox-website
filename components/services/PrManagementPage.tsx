"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Newspaper, Send, Users, ShieldAlert, Award, FileText, CheckCircle, ArrowRight, Globe, TrendingUp, MessageSquare, Camera } from "lucide-react"

const TABS = [
  {
    id: "digital-pr",
    title: "Media Relations ",
    desc: "Build relationships with journalists, editors, and relevant media outlets through targeted outreach, thoughtful pitching, and consistent communication that connects your story with the right publications and audiences.",
    icon: Users
  },
  {
    id: "media",
    title: "Press Coverage",
    desc: "Secure meaningful press coverage through compelling story development, tailored media pitches, and publication opportunities that increase visibility, communicate key messages, and strengthen public recognition across relevant industry channels and platforms.",
    icon: Camera
  },
  {
    id: "leadership",
    title: "Reputation Management",
    desc: "Shape and protect public perception through consistent messaging, reputation monitoring, thoughtful communication, and proactive response planning that helps maintain trust during both everyday interactions and challenging moments for your organization.",
    icon: Award
  },
  {
    id: "reputation",
    title: "PR Campaigns & Events",
    desc: "Plan and coordinate focused PR campaigns, launches, and public events that bring brand stories to life, engage relevant audiences, and create timely opportunities for meaningful media attention and public engagement.",
    icon: ShieldAlert
  }
]

const STEPS = [
  { step: "01", title: ". Research & Discovery", desc: "Understand the brand, audience, industry, reputation, and communication goals to identify opportunities." },
  { step: "02", name: "Strategy & Planning", desc: "Define key messages, target publications, communication channels, and campaign direction around objectives." },
  { step: "03", name: "Media Outreach", desc: "Connect with journalists, editors, and relevant publications through tailored pitches and communication." },
  { step: "04", name: "Coverage & Monitoring", desc: "Track media placements, evaluate campaign performance, monitor public response, and identify opportunities." }
]

export default function PrManagementPage() {
  const [activeTab, setActiveTab] = useState("digital-pr")
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0]

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#EDA100]/30 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* Newspaper Editorial Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden border-b border-[#EDA100]/20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(237,161,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(237,161,0,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
          <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[380px] w-[520px] rounded-full bg-[#EDA100]/15 blur-[130px]" />

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-6 border-[#EDA100]/50 bg-[#EDA100]/15 text-[#EDA100]">
              PR MANAGEMENT & MEDIA RELATIONS
            </Badge>

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight leading-none text-foreground font-anton max-w-6xl">
              Where Influence<br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #EDA100" }}>
                Meets Impact.
              </span>
            </h1>

            <p className="mt-8 text-sm md:text-lg text-foreground-secondary leading-relaxed font-sans max-w-2xl font-medium">
              We turn brand stories into meaningful media opportunities, helping businesses and public figures strengthen their reputation, expand public visibility, and establish lasting industry credibility.
            </p>

            <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                className="w-full md:w-auto bg-[#EDA100] text-[#050507] border-[#EDA100] hover:bg-accent-hover hover:border-accent-hover hover:text-white uppercase text-xs tracking-wider"
                onClick={() => window.location.href = "/contact"}
              >
                Submit Pitch Request <Send className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="ghost"
                className="w-full md:w-auto uppercase text-xs tracking-wider"
                onClick={() => document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Capabilities
              </Button>
            </div>
          </div>
        </section>

        {/* Capabilities Sliding Tab Deck */}
        <section id="capabilities" className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden">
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
            <div className="flex border-b border-neutral-800 justify-center gap-4 md:gap-8 mb-12 flex-wrap md:flex-nowrap">
              {TABS.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 px-2 text-xs md:text-sm font-bold tracking-wider uppercase font-sans flex items-center gap-2 cursor-pointer transition-all border-b-2 ${isActive
                        ? "border-accent-hover text-accent-hover"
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
                      {React.createElement(currentTab.icon, { className: "w-5 h-5 text-[#EDA100]" })}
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
        <section className="relative w-full py-24 md:py-36 bg-background-elevated border-t border-border">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="outline" className="mb-4">Roadmap</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase text-foreground tracking-tight leading-tight">
                How we build influence
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-l md:border-l-0 md:border-t border-border pt-8 md:pt-12 pl-6 md:pl-0">
              {STEPS.map((s, idx) => (
                <div key={idx} className="relative flex flex-col items-start">
                  <span className="font-anton text-4xl font-black text-[#EDA100] leading-none mb-4">
                    {s.step}
                  </span>
                  <h3 className="font-display font-black text-sm uppercase text-foreground tracking-wide mb-3">
                    {s.title || s.name}
                  </h3>
                  <p className="text-foreground-secondary text-xs font-sans leading-relaxed font-medium">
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
            <div className="group">
              <span className="font-anton text-6xl md:text-8xl font-black text-[#EDA100] tracking-tight group-hover:scale-110 transition-transform inline-block">150+</span>
              <h4 className="mt-3 text-xs md:text-sm font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                <Camera className="w-4 h-4 text-[#EDA100]" /> Red Carpet Events
              </h4>
            </div>

            <div className="group">
              <span className="font-anton text-6xl md:text-8xl font-black text-[#EDA100] tracking-tight group-hover:scale-110 transition-transform inline-block">85%</span>
              <h4 className="mt-3 text-xs md:text-sm font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#EDA100]" /> Casting Success Rate
              </h4>
            </div>

            <div className="group">
              <span className="font-anton text-6xl md:text-8xl font-black text-[#EDA100] tracking-tight group-hover:scale-110 transition-transform inline-block">50+</span>
              <h4 className="mt-3 text-xs md:text-sm font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                <Award className="w-4 h-4 text-[#EDA100]" /> Global Brand Deals
              </h4>
            </div>
          </div>
        </section>

        {/* Trust-Focused CTA Block */}
        <section className="relative w-full py-28 md:py-40 bg-background border-t border-border text-center px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase text-foreground tracking-tight leading-none font-anton">
              Shape How the World <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #EDA100" }}>
                Sees You.
              </span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-foreground-secondary font-sans max-w-md font-medium leading-relaxed">
              Ready to strengthen your public image and expand your media presence? Let&apos;s create a PR strategy that builds credibility, earns meaningful attention, and connects your story with the right audience.
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="bg-[#EDA100] text-[#050507] border-[#EDA100] hover:bg-accent-hover hover:border-accent-hover hover:text-white"
                onClick={() => window.location.href = "/contact"}
              >
                Start Your PR Journey <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
