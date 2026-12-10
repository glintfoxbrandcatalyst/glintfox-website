"use client"

import React, { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import type { FaqItem } from "./content"
import { LINE_RECALC_EVENT } from "./ScrollLine"

interface FaqAccordionProps {
  items: FaqItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)
  const prefersReducedMotion = useReducedMotion() ?? false

  const triggerRecalc = () => {
    window.dispatchEvent(new Event(LINE_RECALC_EVENT))
  }

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
    requestAnimationFrame(triggerRecalc)
  }

  return (
    <div className="divide-y divide-white/10 border-t border-b border-white/10">
      {items.map((item) => {
        const isOpen = openId === item.id
        const panelId = `faq-panel-${item.id}`
        const buttonId = `faq-trigger-${item.id}`

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(item.id)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-[var(--wm-blue-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)]"
            >
              <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-muted sm:w-24 sm:shrink-0">
                  {item.topic}
                </span>
                <span className="text-base font-medium text-foreground sm:text-lg">
                  {item.question}
                </span>
              </span>

              <motion.span
                aria-hidden="true"
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
                className="shrink-0 text-foreground-muted"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </button>

            <AnimatePresence initial={false} onExitComplete={triggerRecalc}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeInOut" }}
                  onAnimationComplete={triggerRecalc}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-base leading-relaxed text-foreground-secondary sm:pl-28">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
