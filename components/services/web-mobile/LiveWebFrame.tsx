"use client"

import React, { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { LINE_RECALC_EVENT } from "./ScrollLine"

const TABS = [
  { id: "site", label: "Website", url: "yourbrand.com" },
  { id: "app", label: "Web app", url: "app.yourbrand.com" },
  { id: "store", label: "Store", url: "shop.yourbrand.com" },
] as const

type TabId = (typeof TABS)[number]["id"]

export default function LiveWebFrame() {
  const [activeTab, setActiveTab] = useState<TabId>("site")
  const prefersReducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    window.dispatchEvent(new Event(LINE_RECALC_EVENT))
  }, [])

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0]

  return (
    <div className="flex h-[272px] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080a0f]">
      {/* Browser chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--wm-amber)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
        </div>

        <div className="truncate rounded-md bg-white/[0.04] px-3 py-1 text-xs text-foreground-muted">
          {currentTab.url}
        </div>

        <div className="w-8" aria-hidden="true" />
      </div>

      {/* Interactive mode switcher */}
      <div
        role="tablist"
        aria-label="Preview web project type"
        className="flex items-center gap-1 border-b border-white/10 px-3 py-1"
      >
        {TABS.map((tab) => {
          const selected = tab.id === activeTab
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] rounded-lg px-3 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-amber)] ${
                selected
                  ? "text-[var(--wm-amber)]"
                  : "text-foreground-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Live minimal UI canvas */}
      <div className="relative flex-1 p-4">
        <motion.div
          key={activeTab}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
          className="h-full w-full"
        >
          {activeTab === "site" && (
            <div className="flex h-full flex-col justify-between">
              <div className="space-y-2.5">
                <div className="h-2 w-16 rounded-full bg-[var(--wm-amber)]" />
                <div className="h-5 w-4/5 rounded bg-white/85" />
                <div className="h-3 w-3/5 rounded bg-white/25" />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="h-14 rounded-lg border border-white/10 bg-[#0e1118] p-2.5">
                  <div className="h-2 w-8 rounded-full bg-[var(--wm-amber)]/80" />
                  <div className="mt-2 h-2 w-12 rounded bg-white/20" />
                </div>
                <div className="h-14 rounded-lg border border-white/10 bg-[#0e1118] p-2.5">
                  <div className="h-2 w-8 rounded-full bg-white/30" />
                  <div className="mt-2 h-2 w-10 rounded bg-white/20" />
                </div>
                <div className="h-14 rounded-lg border border-white/10 bg-[#0e1118] p-2.5">
                  <div className="h-2 w-8 rounded-full bg-white/30" />
                  <div className="mt-2 h-2 w-11 rounded bg-white/20" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "app" && (
            <div className="grid h-full grid-cols-12 gap-3">
              <div className="col-span-3 flex flex-col gap-2 rounded-lg border border-white/10 bg-[#0e1118] p-2.5">
                <div className="h-2.5 w-full rounded bg-[var(--wm-amber)]" />
                <div className="h-2 w-4/5 rounded bg-white/20" />
                <div className="h-2 w-3/4 rounded bg-white/20" />
                <div className="mt-auto h-2 w-2/3 rounded bg-white/15" />
              </div>
              <div className="col-span-9 flex flex-col gap-2.5">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0e1118] px-3 py-2">
                  <div className="h-2.5 w-24 rounded bg-white/70" />
                  <div className="h-5 w-14 rounded-full bg-[var(--wm-amber-dark)] border border-[var(--wm-amber)]/60" />
                </div>
                <div className="grid flex-1 grid-cols-2 gap-2.5">
                  <div className="flex items-end gap-1.5 rounded-lg border border-white/10 bg-[#0e1118] p-3">
                    <div className="h-6 w-3 rounded-sm bg-white/15" />
                    <div className="h-10 w-3 rounded-sm bg-[var(--wm-amber)]/75" />
                    <div className="h-8 w-3 rounded-sm bg-white/20" />
                    <div className="h-12 w-3 rounded-sm bg-[var(--wm-amber)]" />
                  </div>
                  <div className="space-y-2 rounded-lg border border-white/10 bg-[#0e1118] p-3">
                    <div className="h-2 w-3/4 rounded bg-white/60" />
                    <div className="h-2 w-full rounded bg-white/15" />
                    <div className="h-2 w-2/3 rounded bg-white/15" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "store" && (
            <div className="grid h-full grid-cols-2 gap-3">
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0e1118] p-3">
                <div className="h-16 w-full rounded-md bg-[var(--wm-amber-dark)] border border-[var(--wm-amber)]/35" />
                <div className="flex items-center justify-between pt-2">
                  <div className="h-2.5 w-16 rounded bg-white/75" />
                  <div className="h-2.5 w-8 rounded bg-[var(--wm-amber)]" />
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0e1118] p-3">
                <div className="space-y-2">
                  <div className="h-2.5 w-20 rounded bg-white/75" />
                  <div className="h-2 w-full rounded bg-white/20" />
                  <div className="h-2 w-2/3 rounded bg-white/20" />
                </div>
                <div className="flex items-center justify-between rounded-full bg-[var(--wm-amber)] px-3 py-1.5 text-[11px] font-semibold text-[#050507]">
                  <span>Add to bag</span>
                  <span>+</span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
