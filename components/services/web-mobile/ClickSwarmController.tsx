"use client"

import React, { useCallback, useEffect, useId, useRef, useState } from "react"
import Script from "next/script"
import { motion, useReducedMotion } from "framer-motion"

interface CursorSwarmInstance {
  state?: string
  init: () => CursorSwarmInstance
  destroy: () => CursorSwarmInstance
  stop: (opts?: { reveal?: boolean }) => CursorSwarmInstance
  on: (event: string, fn: () => void) => CursorSwarmInstance
}

interface CursorSwarmOptions {
  root?: HTMLElement | string | null
  cursors?: number
  names?: string[]
  colors?: string[]
  deconstruct?: boolean
  exitAfterBuild?: boolean | "edge" | "home"
  hud?: boolean
  labels?: boolean
  speed?: number
  trigger?: number
  respectReducedMotion?: boolean
  onDone?: () => void
}

declare global {
  interface Window {
    CursorSwarm?: new (options?: CursorSwarmOptions) => CursorSwarmInstance
  }
}

const TARGET_SELECTOR =
  "[data-swarm-target], h1, h2, h3, p, li, article, a, button"

interface HoverRect {
  left: number
  top: number
  width: number
  height: number
}

function findSwarmTarget(
  eventTarget: EventTarget | null,
  scope: HTMLElement
): HTMLElement | null {
  if (!(eventTarget instanceof Element)) return null
  if (eventTarget.closest("[data-cs-ignore]")) return null
  if (!scope.contains(eventTarget)) return null

  const matched = eventTarget.closest<HTMLElement>(TARGET_SELECTOR)
  if (!matched || !scope.contains(matched)) return null
  if (matched.closest("[data-cs-ignore]")) return null
  return matched
}

function describeElement(el: HTMLElement): string {
  const aria = el.getAttribute("aria-label")
  if (aria) return aria
  const text = (el.textContent || "").trim().replace(/\s+/g, " ")
  if (text) return text.length > 42 ? `${text.slice(0, 42)}…` : text
  return el.tagName.toLowerCase()
}

function readScopedColors(scope: HTMLElement): string[] {
  const styles = getComputedStyle(scope)
  const vars = [
    "--wm-blue-light",
    "--wm-mint",
    "--wm-amber",
    "--wm-violet",
    "--wm-coral",
  ]
  const resolved = vars
    .map((v) => styles.getPropertyValue(v).trim())
    .filter(Boolean)
  return resolved.length > 0 ? resolved : ["#6ec2e8"]
}

export function ClickSwarmController() {
  const hintId = useId()
  const prefersReducedMotion = useReducedMotion() ?? false
  const [scriptReady, setScriptReady] = useState(
    () => typeof window !== "undefined" && Boolean(window.CursorSwarm)
  )
  const [enabled, setEnabled] = useState(false)
  const [hoverRect, setHoverRect] = useState<HoverRect | null>(null)
  const [announcement, setAnnouncement] = useState("")

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null)
  const activeSwarmRef = useRef<CursorSwarmInstance | null>(null)
  const cleanupTimerRef = useRef<number | null>(null)

  const destroyActiveSwarm = useCallback(() => {
    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current)
      cleanupTimerRef.current = null
    }
    if (activeSwarmRef.current) {
      try {
        activeSwarmRef.current.destroy()
      } catch {
        // Ignore teardown errors if DOM changed
      }
      activeSwarmRef.current = null
    }
  }, [])

  const runSwarmOnTarget = useCallback(
    (target: HTMLElement, scope: HTMLElement) => {
      if (typeof window === "undefined" || !window.CursorSwarm) return

      destroyActiveSwarm()
      setHoverRect(null)

      const isMobile = window.innerWidth < 768
      const colors = readScopedColors(scope)
      setAnnouncement(`Swarming ${describeElement(target)}.`)

      const instance = new window.CursorSwarm({
        root: target,
        cursors: isMobile ? 2 : 3,
        names: isMobile ? ["UI·01", "TYPE·02"] : ["ARCH·01", "TYPE·02", "UI·03"],
        colors,
        deconstruct: false,
        exitAfterBuild: "edge",
        hud: false,
        labels: true,
        speed: 1.4,
        trigger: 1,
        respectReducedMotion: true,
        onDone: () => {
          cleanupTimerRef.current = window.setTimeout(() => {
            if (activeSwarmRef.current === instance) {
              instance.destroy()
              activeSwarmRef.current = null
            }
          }, 950)
        },
      }).init()

      activeSwarmRef.current = instance
    },
    [destroyActiveSwarm]
  )

  useEffect(() => {
    return () => {
      destroyActiveSwarm()
    }
  }, [destroyActiveSwarm])

  useEffect(() => {
    if (!enabled || prefersReducedMotion) {
      setHoverRect(null)
      destroyActiveSwarm()
      return
    }

    const scope = document.querySelector<HTMLElement>("[data-swarm-scope]")
    if (!scope) return

    const updateHighlight = (target: HTMLElement | null) => {
      if (!target) {
        setHoverRect(null)
        return
      }
      const r = target.getBoundingClientRect()
      setHoverRect({
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
      })
    }

    const handlePointerMove = (e: PointerEvent) => {
      updateHighlight(findSwarmTarget(e.target, scope))
    }

    const handleFocusIn = (e: FocusEvent) => {
      updateHighlight(findSwarmTarget(e.target, scope))
    }

    const handleScroll = () => {
      setHoverRect(null)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEnabled(false)
        setAnnouncement("Swarm mode disabled.")
        toggleButtonRef.current?.focus()
        return
      }

      if (e.key === "Enter" || e.key === " ") {
        const target = findSwarmTarget(e.target, scope)
        if (!target) return
        e.preventDefault()
        e.stopPropagation()
        runSwarmOnTarget(target, scope)
      }
    }

    const handleClickCapture = (e: MouseEvent) => {
      const target = findSwarmTarget(e.target, scope)
      if (!target) return

      e.preventDefault()
      e.stopPropagation()
      runSwarmOnTarget(target, scope)
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true })
    scope.addEventListener("focusin", handleFocusIn)
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("keydown", handleKeyDown, true)
    scope.addEventListener("click", handleClickCapture, true)

    return () => {
      document.removeEventListener("pointermove", handlePointerMove)
      scope.removeEventListener("focusin", handleFocusIn)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("keydown", handleKeyDown, true)
      scope.removeEventListener("click", handleClickCapture, true)
    }
  }, [enabled, prefersReducedMotion, destroyActiveSwarm, runSwarmOnTarget])

  const handleToggle = () => {
    if (prefersReducedMotion) return
    setEnabled((prev) => {
      const next = !prev
      if (next) {
        setAnnouncement(
          "Swarm mode enabled. Click or press Enter on any text or component to animate it. Press Escape to exit."
        )
      } else {
        destroyActiveSwarm()
        setHoverRect(null)
        setAnnouncement("Swarm mode disabled.")
      }
      return next
    })
  }

  const isDisabled = prefersReducedMotion || !scriptReady

  return (
    <>
      <Script
        src="/cursor-swarm.js"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />

      {/* Screen-reader live status announcements */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* Non-layout-shifting target preview outline when Swarm mode is active */}
      {enabled && hoverRect && (
        <div
          aria-hidden="true"
          data-cs-ignore
          className="pointer-events-none fixed top-0 left-0 z-40 rounded-lg border border-dashed border-[var(--wm-blue-light)]/80"
          style={{
            transform: `translate3d(${hoverRect.left - 4}px, ${hoverRect.top - 4}px, 0)`,
            width: hoverRect.width + 8,
            height: hoverRect.height + 8,
          }}
        />
      )}

      {/* Compact Swarm toggle anchored below the header on tablet/desktop only */}
      <aside
        aria-label="Swarm interaction control"
        data-cs-ignore
        className="fixed top-[76px] right-8 z-40 hidden flex-col items-end gap-1.5 md:flex"
      >
        <button
          ref={toggleButtonRef}
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-describedby={hintId}
          disabled={isDisabled}
          onClick={handleToggle}
          className={`group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 py-1.5 text-left backdrop-blur-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)] disabled:cursor-not-allowed disabled:opacity-50 ${
            enabled
              ? "border-[var(--wm-mint)]/75 bg-[#0b0e15]/95 text-foreground"
              : "border-white/15 bg-[#0b0d13]/85 text-foreground-secondary hover:border-[var(--wm-blue)] hover:text-foreground"
          }`}
        >
          {/* Compact flat dual-cursor icon */}
          <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 22 22"
            fill="none"
            className="shrink-0"
          >
            <path
              d="M4 3.5L13.5 8.5L9 10L7.2 14.5L4 3.5Z"
              fill={enabled ? "var(--wm-mint)" : "var(--wm-blue-light)"}
            />
            <path
              d="M11 10.5L18.5 14.2L15 15.4L13.6 18.8L11 10.5Z"
              fill={enabled ? "var(--wm-blue-light)" : "var(--wm-blue)"}
            />
          </svg>

          <span className="text-xs font-medium tracking-wide">Swarm</span>

          {/* Compact sliding toggle track */}
          <span
            aria-hidden="true"
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-200 ${
              enabled
                ? "border-[var(--wm-mint)] bg-[var(--wm-mint-dark)]"
                : "border-white/20 bg-[#141925]"
            }`}
          >
            <motion.span
              className={`h-3.5 w-3.5 rounded-full ${
                enabled ? "bg-[var(--wm-mint)]" : "bg-white/55"
              }`}
              animate={{ x: enabled ? 17 : 2.5 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 360, damping: 26 }
              }
            />
          </span>
        </button>

        {/* Quiet helper hint: sr-only when off, tiny caption only while active */}
        <span
          id={hintId}
          className={
            enabled
              ? "rounded-lg border border-white/10 bg-[#0b0d13]/90 px-2.5 py-1 text-[11px] text-foreground-secondary"
              : "sr-only"
          }
        >
          {prefersReducedMotion
            ? "Swarm mode is disabled for reduced motion."
            : enabled
              ? "Click any text or block · Esc to exit"
              : "Enable to click any text or component and animate it."}
        </span>
      </aside>
    </>
  )
}
