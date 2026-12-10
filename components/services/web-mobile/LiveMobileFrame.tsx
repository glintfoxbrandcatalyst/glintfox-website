"use client"

import React, { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { LINE_RECALC_EVENT } from "./ScrollLine"

export default function LiveMobileFrame() {
  const [offlineReady, setOfflineReady] = useState(true)
  const [alertsOn, setAlertsOn] = useState(false)
  const [activeNav, setActiveNav] = useState<0 | 1 | 2>(0)
  const prefersReducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    window.dispatchEvent(new Event(LINE_RECALC_EVENT))
  }, [])

  return (
    <div className="mx-auto flex h-[344px] w-full max-w-[244px] flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-[#080a0f] p-3">
      {/* Top speaker pill */}
      <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-white/15" aria-hidden="true" />

      {/* App header */}
      <div className="flex items-center justify-between px-1 pb-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--wm-violet-light)]">
            Mobile App
          </p>
          <p className="text-sm font-semibold text-foreground">Quick Controls</p>
        </div>
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-[var(--wm-violet)]"
        />
      </div>

      {/* Live interactive toggles inside the phone UI */}
      <div className="flex flex-1 flex-col gap-2.5">
        <button
          type="button"
          role="switch"
          aria-checked={offlineReady}
          onClick={() => setOfflineReady((v) => !v)}
          className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/10 bg-[#0e1118] px-3 text-left transition-colors duration-200 hover:border-[var(--wm-violet)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-violet)]"
        >
          <span className="text-xs font-medium text-foreground">Offline sync</span>
          <span
            className={`relative inline-flex h-5 w-9 items-center rounded-full border transition-colors duration-200 ${
              offlineReady
                ? "border-[var(--wm-violet)] bg-[var(--wm-violet-dark)]"
                : "border-white/15 bg-white/5"
            }`}
          >
            <motion.span
              className={`h-3.5 w-3.5 rounded-full ${
                offlineReady ? "bg-[var(--wm-violet)]" : "bg-white/45"
              }`}
              animate={{ x: offlineReady ? 17 : 3 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 360, damping: 26 }
              }
            />
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={alertsOn}
          onClick={() => setAlertsOn((v) => !v)}
          className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/10 bg-[#0e1118] px-3 text-left transition-colors duration-200 hover:border-[var(--wm-violet)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-violet)]"
        >
          <span className="text-xs font-medium text-foreground">Push alerts</span>
          <span
            className={`relative inline-flex h-5 w-9 items-center rounded-full border transition-colors duration-200 ${
              alertsOn
                ? "border-[var(--wm-violet)] bg-[var(--wm-violet-dark)]"
                : "border-white/15 bg-white/5"
            }`}
          >
            <motion.span
              className={`h-3.5 w-3.5 rounded-full ${
                alertsOn ? "bg-[var(--wm-violet)]" : "bg-white/45"
              }`}
              animate={{ x: alertsOn ? 17 : 3 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 360, damping: 26 }
              }
            />
          </span>
        </button>

        {/* Status card reacting to toggles */}
        <div className="mt-1 rounded-xl border border-white/10 bg-[#0e1118] p-3">
          <div className="flex items-center justify-between text-[11px] text-foreground-muted">
            <span>Status</span>
            <span className="text-[var(--wm-violet-light)]">
              {offlineReady ? "Synced" : "Online only"}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left rounded-full bg-[var(--wm-violet)]"
              animate={{
                scaleX: offlineReady && alertsOn ? 1 : offlineReady || alertsOn ? 0.65 : 0.3,
              }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
            />
          </div>
        </div>
      </div>

      {/* Bottom tab bar */}
      <div className="mt-3 grid grid-cols-3 gap-1 border-t border-white/10 pt-2">
        {(["Home", "Feed", "Profile"] as const).map((label, idx) => {
          const selected = activeNav === idx
          return (
            <button
              key={label}
              type="button"
              onClick={() => setActiveNav(idx as 0 | 1 | 2)}
              aria-pressed={selected}
              className={`min-h-[44px] rounded-lg text-[11px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-violet)] ${
                selected
                  ? "bg-[var(--wm-violet-dark)] text-[var(--wm-violet-light)]"
                  : "text-foreground-muted hover:text-foreground"
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
