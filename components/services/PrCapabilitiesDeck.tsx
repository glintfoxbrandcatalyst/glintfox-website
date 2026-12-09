"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Award, Users, ShieldAlert, Camera } from "lucide-react"
import { GlassyNoiseCard } from "./ServiceThemeServer"

interface TabItem {
  id: string
  title: string
  description: string
}

const TAB_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "digital-pr": Users,
  media: Camera,
  leadership: Award,
  reputation: ShieldAlert,
}

export function PrCapabilitiesDeck({ tabs }: { tabs: TabItem[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "digital-pr")
  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0]
  const CurrentIcon = TAB_ICONS[currentTab?.id] ?? Users

  return (
    <>
      <div className="flex border-b border-white/10 justify-center gap-4 md:gap-8 mb-10 flex-wrap">
        {tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id] ?? Users
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-2 text-xs md:text-sm font-bold tracking-wider uppercase font-sans flex items-center gap-2 cursor-pointer transition-all border-b-2 ${
                isActive
                  ? "border-[#EDA100] text-[#ffd26a]"
                  : "border-transparent text-white/45 hover:text-white/80"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.title}
            </button>
          )
        })}
      </div>

      <GlassyNoiseCard accentHex="#EDA100" hoverLift={false} className="min-h-[210px] p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#EDA100]">
                <CurrentIcon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-black uppercase text-white">
                {currentTab.title}
              </h3>
            </div>
            <p className="text-foreground-secondary text-sm md:text-base leading-relaxed font-sans font-medium">
              {currentTab.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </GlassyNoiseCard>
    </>
  )
}
