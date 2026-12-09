"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check } from "lucide-react"
import { GlassyNoiseCard } from "./ServiceThemeServer"

interface DomainItem {
  id: string
  title: string
  description: string
}

export function BrandDesignDomains({ items }: { items: DomainItem[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => {
        const isOpen = expandedId === item.id
        return (
          <GlassyNoiseCard key={item.id} accentHex="#a852ad" hoverLift={false} className="cursor-pointer select-none">
            <div className="p-6 md:p-8" onClick={() => setExpandedId(isOpen ? null : item.id)}>
              <div className="flex justify-between items-center gap-4">
                <h3 className="font-display font-black text-base md:text-xl uppercase text-white tracking-wide flex items-center gap-3">
                  <Check className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "text-[#e0a8e3] scale-110" : "text-white/35"}`} />
                  {item.title}
                </h3>
                <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#e0a8e3]">
                  {isOpen ? "Collapse" : "Expand"}
                </span>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-foreground-secondary text-xs md:text-sm font-sans leading-relaxed max-w-3xl font-medium">
                      {item.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </GlassyNoiseCard>
        )
      })}
    </div>
  )
}
