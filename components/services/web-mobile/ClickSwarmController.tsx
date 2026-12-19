"use client"

import React, { useCallback, useEffect, useId, useRef, useState } from "react"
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
  startPosition?:
    | string
    | { x: number; y: number }
    | ((index: number, total: number) => { x: number; y: number })
  deconstruct?: boolean
  exitAfterBuild?: boolean | "edge" | "home"
  hud?: boolean
  labels?: boolean
  speed?: number
  typeDuration?: number
  adaptiveSpeed?: boolean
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
const CONTAINER_TAGS = new Set(["ARTICLE", "LI", "DIV", "SECTION"])

let swarmScriptPromise: Promise<boolean> | null = null

function loadSwarmScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false)
  if (window.CursorSwarm) return Promise.resolve(true)
  if (swarmScriptPromise) return swarmScriptPromise

  swarmScriptPromise = new Promise<boolean>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-cursor-swarm="true"]'
    )
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.CursorSwarm)), {
        once: true,
      })
      existing.addEventListener("error", () => resolve(false), { once: true })
      return
    }

    const script = document.createElement("script")
    script.src = "/cursor-swarm.js"
    script.async = true
    script.dataset.cursorSwarm = "true"
    script.onload = () => resolve(Boolean(window.CursorSwarm))
    script.onerror = () => {
      swarmScriptPromise = null
      resolve(false)
    }
    document.body.appendChild(script)
  })

  return swarmScriptPromise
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
  const [enabled, setEnabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [announcement, setAnnouncement] = useState("")

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null)
  const hoverBoxRef = useRef<HTMLDivElement | null>(null)
  const lastHoveredElRef = useRef<HTMLElement | null>(null)
  const hoverRafRef = useRef<number | null>(null)

  const cachedColorsRef = useRef<string[] | null>(null)
  const activeSwarmRef = useRef<CursorSwarmInstance | null>(null)
  const fadeTimerRef = useRef<number | null>(null)
  const destroyTimerRef = useRef<number | null>(null)

  const hideHoverBox = useCallback(() => {
    lastHoveredElRef.current = null
    if (hoverRafRef.current !== null) {
      cancelAnimationFrame(hoverRafRef.current)
      hoverRafRef.current = null
    }
    if (hoverBoxRef.current) {
      hoverBoxRef.current.style.opacity = "0"
    }
  }, [])

  const clearTimers = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
    if (destroyTimerRef.current !== null) {
      window.clearTimeout(destroyTimerRef.current)
      destroyTimerRef.current = null
    }
  }, [])

  const destroyActiveSwarm = useCallback(() => {
    clearTimers()
    if (activeSwarmRef.current) {
      try {
        activeSwarmRef.current.destroy()
      } catch {
        // Ignore teardown errors if DOM changed
      }
      activeSwarmRef.current = null
    }
  }, [clearTimers])

  const runSwarmOnTarget = useCallback(
    (target: HTMLElement, scope: HTMLElement, origin?: { x: number; y: number }) => {
      if (typeof window === "undefined" || !window.CursorSwarm) return

      destroyActiveSwarm()
      hideHoverBox()

      const rect = target.getBoundingClientRect()
      const cx = origin?.x ?? rect.left + rect.width / 2
      const cy = origin?.y ?? rect.top + rect.height / 2

      const isContainer =
        CONTAINER_TAGS.has(target.tagName) ||
        target.hasAttribute("data-swarm-target") ||
        rect.height > 120
      const cursorCount = isContainer ? 3 : 2
      const names = isContainer ? ["ARCH·01", "TYPE·02", "UI·03"] : ["TYPE·01", "UI·02"]

      if (!cachedColorsRef.current) {
        cachedColorsRef.current = readScopedColors(scope)
      }

      setAnnouncement(`Swarming ${describeElement(target)}.`)

      const instance = new window.CursorSwarm({
        root: target,
        cursors: cursorCount,
        names,
        colors: cachedColorsRef.current,
        // Spawn agents smoothly in a small ring around the click point
        startPosition: (i, n) => {
          const angle = (i / Math.max(1, n)) * Math.PI * 2 - Math.PI / 4
          const radius = 52
          return {
            x: Math.max(24, Math.min(window.innerWidth - 24, cx + Math.cos(angle) * radius)),
            y: Math.max(24, Math.min(window.innerHeight - 24, cy + Math.sin(angle) * radius)),
          }
        },
        deconstruct: false,
        exitAfterBuild: "home",
        hud: false,
        labels: true,
        speed: 1.25,
        typeDuration: 1.15,
        adaptiveSpeed: true,
        trigger: 1,
        respectReducedMotion: true,
        onDone: () => {
          // Gracefully fade cursors out before restoring DOM to avoid any visual pop or jank
          fadeTimerRef.current = window.setTimeout(() => {
            if (activeSwarmRef.current !== instance) return
            instance.stop({ reveal: true })
            destroyTimerRef.current = window.setTimeout(() => {
              if (activeSwarmRef.current !== instance) return
              const finish = () => {
                if (activeSwarmRef.current !== instance) return
                instance.destroy()
                activeSwarmRef.current = null
              }
              if ("requestIdleCallback" in window) {
                window.requestIdleCallback(finish, { timeout: 300 })
              } else {
                finish()
              }
            }, 480)
          }, 260)
        },
      }).init()

      activeSwarmRef.current = instance
    },
    [destroyActiveSwarm, hideHoverBox]
  )

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      hideHoverBox()
      destroyActiveSwarm()
    }
  }, [hideHoverBox, destroyActiveSwarm])

  // Auto-disable if viewport shrinks below tablet/desktop breakpoint
  useEffect(() => {
    if (!enabled) return
    const mq = window.matchMedia("(min-width: 768px)")
    const handleChange = () => {
      if (!mq.matches) {
        setEnabled(false)
        hideHoverBox()
        destroyActiveSwarm()
      }
    }
    mq.addEventListener("change", handleChange)
    return () => mq.removeEventListener("change", handleChange)
  }, [enabled, hideHoverBox, destroyActiveSwarm])

  // Zero-re-render hover highlight + capture click/keyboard to swarm ONLY the chosen element
  useEffect(() => {
    if (!enabled || prefersReducedMotion) {
      hideHoverBox()
      destroyActiveSwarm()
      return
    }

    const scope = document.querySelector<HTMLElement>("[data-swarm-scope]")
    if (!scope) return

    cachedColorsRef.current = readScopedColors(scope)

    const positionHoverBox = (target: HTMLElement | null) => {
      if (target === lastHoveredElRef.current) return
      lastHoveredElRef.current = target

      if (hoverRafRef.current !== null) {
        cancelAnimationFrame(hoverRafRef.current)
      }

      hoverRafRef.current = requestAnimationFrame(() => {
        hoverRafRef.current = null
        const box = hoverBoxRef.current
        if (!box) return
        if (!target) {
          box.style.opacity = "0"
          return
        }
        const r = target.getBoundingClientRect()
        box.style.transform = `translate3d(${r.left - 4}px, ${r.top - 4}px, 0)`
        box.style.width = `${r.width + 8}px`
        box.style.height = `${r.height + 8}px`
        box.style.opacity = "1"
      })
    }

    const handlePointerMove = (e: PointerEvent) => {
      positionHoverBox(findSwarmTarget(e.target, scope))
    }

    const handleFocusIn = (e: FocusEvent) => {
      positionHoverBox(findSwarmTarget(e.target, scope))
    }

    const handleScroll = () => {
      hideHoverBox()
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
      runSwarmOnTarget(target, scope, { x: e.clientX, y: e.clientY })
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
      hideHoverBox()
    }
  }, [enabled, prefersReducedMotion, hideHoverBox, destroyActiveSwarm, runSwarmOnTarget])

  const prefetchScript = () => {
    if (!prefersReducedMotion) {
      void loadSwarmScript()
    }
  }

  const handleToggle = async () => {
    if (prefersReducedMotion || loading) return

    if (enabled) {
      setEnabled(false)
      hideHoverBox()
      destroyActiveSwarm()
      setAnnouncement("Swarm mode disabled.")
      return
    }

    setLoading(true)
    const ok = await loadSwarmScript()
    setLoading(false)

    if (!ok) {
      setAnnouncement("Unable to load swarm animation.")
      return
    }

    setEnabled(true)
    setAnnouncement(
      "Swarm mode enabled. Click or press Enter on any text or component to animate it. Press Escape to exit."
    )
  }

  const isDisabled = prefersReducedMotion || loading

  return (
    <>
      {/* Screen-reader live status announcements */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* Zero-re-render GPU-composited target highlight box */}
      <div
        ref={hoverBoxRef}
        aria-hidden="true"
        data-cs-ignore
        className="pointer-events-none fixed top-0 left-0 z-40 rounded-lg border border-dashed border-[var(--wm-blue-light)]/80 opacity-0 transition-[transform,width,height,opacity] duration-150 ease-out will-change-transform"
        style={{ transform: "translate3d(-9999px, -9999px, 0)" }}
      />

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
          onMouseEnter={prefetchScript}
          onFocus={prefetchScript}
          onClick={handleToggle}
          className={`group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 py-1.5 text-left backdrop-blur-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)] disabled:cursor-not-allowed disabled:opacity-50 ${
            enabled
              ? "border-[var(--wm-mint)]/75 bg-[#0b0e15]/95 text-foreground"
              : "border-white/15 bg-[#0b0d13]/85 text-foreground-secondary hover:border-[var(--wm-blue)] hover:text-foreground"
          }`}
        >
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

          <span className="text-xs font-medium tracking-wide">
            {loading ? "Loading…" : "Swarm"}
          </span>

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
