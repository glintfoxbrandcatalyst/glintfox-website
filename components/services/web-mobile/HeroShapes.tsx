"use client"

import React, { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"
import type { HeroMode } from "./HeroInteractiveShell"

interface HeroShapesProps {
  heroRef: React.RefObject<HTMLElement | null>
  mode: HeroMode
  onToggleMode: () => void
  clickPulse: number
}

interface DraggableShapeProps {
  className: string
  heroRef: React.RefObject<HTMLElement | null>
  canDrag: boolean
  reducedMotion: boolean
  floatDistance: number
  floatDuration: number
  floatDelay: number
  offsetX?: ReturnType<typeof useTransform<number, number>>
  offsetY?: ReturnType<typeof useTransform<number, number>>
  onDragStart?: () => void
  onDragEnd?: () => void
  children: React.ReactNode
}

function DraggableShape({
  className,
  heroRef,
  canDrag,
  reducedMotion,
  floatDistance,
  floatDuration,
  floatDelay,
  offsetX,
  offsetY,
  onDragStart,
  onDragEnd,
  children,
}: DraggableShapeProps) {
  return (
    <motion.div
      className={`pointer-events-auto absolute select-none ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
      style={
        reducedMotion
          ? undefined
          : {
              x: offsetX,
              y: offsetY,
            }
      }
      drag={canDrag}
      dragConstraints={heroRef}
      dragSnapToOrigin
      dragElastic={0.18}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileDrag={canDrag ? { scale: 1.06 } : undefined}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { y: [-floatDistance, floatDistance, -floatDistance] }
        }
        transition={
          reducedMotion
            ? undefined
            : {
                duration: floatDuration,
                delay: floatDelay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

const PHONE_SCREENS = ["Feed layout", "Activity chart", "Profile grid"] as const
const PHONE_ANGLES = [0, -10, 10] as const

export function HeroShapes({
  heroRef,
  mode,
  onToggleMode,
  clickPulse,
}: HeroShapesProps) {
  const prefersReducedMotion = useReducedMotion() ?? false
  const [isFinePointer, setIsFinePointer] = useState(false)

  // Interactive states for each craft shape
  const [phoneScreen, setPhoneScreen] = useState(0)
  const [browserCompact, setBrowserCompact] = useState(false)
  const [bracketsOpen, setBracketsOpen] = useState(false)
  const [cursorLocalPulse, setCursorLocalPulse] = useState(0)

  // Hover/focus active states so colour becomes richer on hover, tap, or focus
  const [activeShape, setActiveShape] = useState<string | null>(null)

  // Track if user has flipped mode so wireframe -> finished plays the staggered fill-in
  const hasToggledRef = useRef(false)
  const draggedRef = useRef(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const pointerX = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.7 })
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.7 })

  const cursorDriftX = useTransform(pointerX, [-1, 1], [-26, 26])
  const cursorDriftY = useTransform(pointerY, [-1, 1], [-22, 22])
  const subtleX = useTransform(pointerX, [-1, 1], [-7, 7])
  const subtleY = useTransform(pointerY, [-1, 1], [-7, 7])

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)")
    const update = () => setIsFinePointer(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer) return

    const handlePointerMove = (e: PointerEvent) => {
      const el = heroRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1))
      rawX.set(nx)
      rawY.set(ny)
    }

    const handlePointerLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true })

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerleave", handlePointerLeave)
    }
  }, [prefersReducedMotion, isFinePointer, heroRef, rawX, rawY])

  const canDrag = isFinePointer && !prefersReducedMotion
  const isWireframe = mode === "wireframe"
  const activePulse = clickPulse + cursorLocalPulse

  // Staggered fill-in delay when flipping from wireframe -> finished
  const fillTransition = (stepIndex: number) => {
    if (prefersReducedMotion) return { duration: 0 }
    if (isWireframe) return { duration: 0.2 }
    const delay = hasToggledRef.current ? stepIndex * 0.09 : 0
    return { duration: 0.32, delay, ease: "easeOut" as const }
  }

  const markDragStart = () => {
    draggedRef.current = true
  }

  const markDragEnd = () => {
    window.setTimeout(() => {
      draggedRef.current = false
    }, 80)
  }

  const runIfNotDragged = (fn: () => void) => {
    if (draggedRef.current) return
    fn()
  }

  const cursorActive = activeShape === "cursor"
  const phoneActive = activeShape === "phone"
  const bracketsActive = activeShape === "brackets" || bracketsOpen
  const toggleActive = activeShape === "toggle"
  const browserActive = activeShape === "browser" || browserCompact

  return (
    <div className="pointer-events-none absolute inset-0 z-[15] overflow-hidden">
      {/* 1. CURSOR (CORAL) — Desktop only; drifts toward pointer & ripples on hero click */}
      <DraggableShape
        className="hidden md:block md:left-10 md:top-24 lg:left-[11%] lg:top-[22%]"
        heroRef={heroRef}
        canDrag={canDrag}
        reducedMotion={prefersReducedMotion}
        floatDistance={4}
        floatDuration={7.5}
        floatDelay={0}
        offsetX={cursorDriftX}
        offsetY={cursorDriftY}
        onDragStart={markDragStart}
        onDragEnd={markDragEnd}
      >
        <button
          type="button"
          onMouseEnter={() => setActiveShape("cursor")}
          onMouseLeave={() => setActiveShape((s) => (s === "cursor" ? null : s))}
          onFocus={() => setActiveShape("cursor")}
          onBlur={() => setActiveShape((s) => (s === "cursor" ? null : s))}
          onClick={(e) => {
            e.stopPropagation()
            runIfNotDragged(() => setCursorLocalPulse((n) => n + 1))
          }}
          aria-label="Interactive cursor shape — click to trigger ripple"
          className="relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-coral)]"
        >
          <AnimatePresence>
            {activePulse > 0 && !prefersReducedMotion && (
              <motion.span
                key={activePulse}
                aria-hidden="true"
                initial={{ scale: 0.35, opacity: 0.9 }}
                animate={{ scale: 2.15, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="pointer-events-none absolute left-2 top-2 h-6 w-6 rounded-full border border-[var(--wm-coral)]"
              />
            )}
          </AnimatePresence>

          <motion.svg
            key={`cursor-${activePulse}`}
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            animate={
              activePulse > 0 && !prefersReducedMotion
                ? { scale: [1, 0.86, 1] }
                : { scale: cursorActive && !prefersReducedMotion ? 1.08 : 1 }
            }
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            {/* Flat darker coral base + coral outline */}
            <motion.path
              d="M8 6L28 16.5L18.5 19.5L14.5 29L8 6Z"
              fill={cursorActive ? "var(--wm-coral-rich)" : "var(--wm-coral-dark)"}
              stroke={cursorActive ? "var(--wm-coral-light)" : "var(--wm-coral)"}
              strokeWidth="1.75"
              strokeDasharray={isWireframe ? "3 2" : undefined}
              strokeLinejoin="round"
              animate={{ fillOpacity: isWireframe ? 0 : 1 }}
              transition={fillTransition(3)}
            />
            {/* Inner accent notch that shifts slightly on hover/focus */}
            <motion.circle
              cx="14.5"
              cy="14.5"
              r="2"
              fill={cursorActive ? "var(--wm-coral-dark)" : "var(--wm-coral)"}
              animate={{
                opacity: isWireframe ? 0 : 1,
                scale: cursorActive && !prefersReducedMotion ? 1.25 : 1,
              }}
              transition={fillTransition(3)}
              style={{ transformOrigin: "14.5px 14.5px" }}
            />
          </motion.svg>
        </button>
      </DraggableShape>

      {/* 2. PHONE (VIOLET) — Mobile (top-left) & Desktop (top-right); tap/click rotates and cycles 3 screens */}
      <DraggableShape
        className="left-12 top-20 md:left-auto md:right-14 md:top-24 lg:right-[13%] lg:top-[20%]"
        heroRef={heroRef}
        canDrag={canDrag}
        reducedMotion={prefersReducedMotion}
        floatDistance={5}
        floatDuration={8.5}
        floatDelay={0.5}
        offsetX={subtleX}
        offsetY={subtleY}
        onDragStart={markDragStart}
        onDragEnd={markDragEnd}
      >
        <button
          type="button"
          onMouseEnter={() => setActiveShape("phone")}
          onMouseLeave={() => setActiveShape((s) => (s === "phone" ? null : s))}
          onFocus={() => setActiveShape("phone")}
          onBlur={() => setActiveShape((s) => (s === "phone" ? null : s))}
          onClick={(e) => {
            e.stopPropagation()
            runIfNotDragged(() => setPhoneScreen((prev) => (prev + 1) % 3))
          }}
          aria-label={`Phone preview showing ${PHONE_SCREENS[phoneScreen]}. Activate to cycle screen`}
          className="flex min-h-[48px] min-w-[44px] items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-violet)]"
        >
          <motion.svg
            width="34"
            height="52"
            viewBox="0 0 34 52"
            fill="none"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: PHONE_ANGLES[phoneScreen],
                    scale: phoneActive ? 1.06 : 1,
                  }
            }
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
          >
            <motion.rect
              x="2"
              y="2"
              width="30"
              height="48"
              rx="6.5"
              fill="var(--wm-violet-dark)"
              stroke={phoneActive ? "var(--wm-violet-rich)" : "var(--wm-violet)"}
              strokeWidth="1.65"
              strokeDasharray={isWireframe ? "3 2" : undefined}
              animate={{ fillOpacity: isWireframe ? 0 : 1 }}
              transition={fillTransition(1)}
            />
            <line
              x1="13"
              y1="7"
              x2="21"
              y2="7"
              stroke="var(--wm-violet-light)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="12"
              y1="44"
              x2="22"
              y2="44"
              stroke="var(--wm-violet)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* 3 tiny cycling app screens */}
            {phoneScreen === 0 && (
              <g>
                <motion.rect
                  x="7"
                  y="13"
                  width="20"
                  height="6"
                  rx="2"
                  fill={phoneActive ? "var(--wm-violet-rich)" : "var(--wm-violet)"}
                  stroke="var(--wm-violet-light)"
                  strokeWidth="0.9"
                  animate={{ fillOpacity: isWireframe ? 0 : 0.9 }}
                  transition={fillTransition(1)}
                />
                <motion.rect
                  x="7"
                  y="23"
                  width="20"
                  height="4"
                  rx="1.5"
                  fill="var(--wm-violet)"
                  animate={{ fillOpacity: isWireframe ? 0.35 : 0.7, x: phoneActive && !prefersReducedMotion ? 1 : 0 }}
                  transition={fillTransition(1)}
                />
                <motion.rect
                  x="7"
                  y="30"
                  width="14"
                  height="4"
                  rx="1.5"
                  fill="var(--wm-violet-light)"
                  animate={{ fillOpacity: isWireframe ? 0.25 : 0.65 }}
                  transition={fillTransition(1)}
                />
                <rect x="7" y="37" width="18" height="2.5" rx="1.25" fill="var(--wm-violet)" fillOpacity="0.45" />
              </g>
            )}

            {phoneScreen === 1 && (
              <g>
                <line x1="7" y1="38" x2="27" y2="38" stroke="var(--wm-violet)" strokeWidth="1" />
                <motion.rect
                  x="8"
                  y="27"
                  width="4.5"
                  height="11"
                  rx="1.2"
                  fill="var(--wm-violet)"
                  stroke="var(--wm-violet-light)"
                  strokeWidth="0.9"
                  animate={{ fillOpacity: isWireframe ? 0 : 0.8 }}
                  transition={fillTransition(1)}
                />
                <motion.rect
                  x="14.75"
                  y="19"
                  width="4.5"
                  height="19"
                  rx="1.2"
                  fill={phoneActive ? "var(--wm-violet-light)" : "var(--wm-violet-rich)"}
                  stroke="var(--wm-violet-light)"
                  strokeWidth="0.9"
                  animate={{ fillOpacity: isWireframe ? 0 : 1 }}
                  transition={fillTransition(1)}
                />
                <motion.rect
                  x="21.5"
                  y="23"
                  width="4.5"
                  height="15"
                  rx="1.2"
                  fill="var(--wm-violet)"
                  stroke="var(--wm-violet-light)"
                  strokeWidth="0.9"
                  animate={{ fillOpacity: isWireframe ? 0 : 0.8 }}
                  transition={fillTransition(1)}
                />
              </g>
            )}

            {phoneScreen === 2 && (
              <g>
                <motion.circle
                  cx="17"
                  cy="17"
                  r="4"
                  fill={phoneActive ? "var(--wm-violet-rich)" : "var(--wm-violet)"}
                  stroke="var(--wm-violet-light)"
                  strokeWidth="1.1"
                  animate={{ fillOpacity: isWireframe ? 0 : 0.9 }}
                  transition={fillTransition(1)}
                />
                <motion.rect x="7" y="25" width="9" height="6" rx="1.5" fill="var(--wm-violet)" stroke="var(--wm-violet-light)" strokeWidth="0.9" animate={{ fillOpacity: isWireframe ? 0 : 0.85 }} transition={fillTransition(1)} />
                <motion.rect x="18" y="25" width="9" height="6" rx="1.5" fill="var(--wm-violet-dark)" stroke="var(--wm-violet)" strokeWidth="0.9" animate={{ fillOpacity: isWireframe ? 0 : 1 }} transition={fillTransition(1)} />
                <motion.rect x="7" y="33" width="9" height="6" rx="1.5" fill="var(--wm-violet-dark)" stroke="var(--wm-violet)" strokeWidth="0.9" animate={{ fillOpacity: isWireframe ? 0 : 1 }} transition={fillTransition(1)} />
                <motion.rect x="18" y="33" width="9" height="6" rx="1.5" fill="var(--wm-violet-light)" stroke="var(--wm-violet-light)" strokeWidth="0.9" animate={{ fillOpacity: isWireframe ? 0 : 0.9 }} transition={fillTransition(1)} />
              </g>
            )}
          </motion.svg>
        </button>
      </DraggableShape>

      {/* 3. CODE BRACKETS (LIGHT BLUE) — Desktop only; hover or tap opens </> into a small UI button */}
      <DraggableShape
        className="hidden lg:block lg:left-[7%] lg:top-[55%]"
        heroRef={heroRef}
        canDrag={canDrag}
        reducedMotion={prefersReducedMotion}
        floatDistance={4}
        floatDuration={9}
        floatDelay={1}
        offsetX={subtleX}
        offsetY={subtleY}
        onDragStart={markDragStart}
        onDragEnd={markDragEnd}
      >
        <button
          type="button"
          onMouseEnter={() => {
            setActiveShape("brackets")
            if (isFinePointer) setBracketsOpen(true)
          }}
          onMouseLeave={() => {
            setActiveShape((s) => (s === "brackets" ? null : s))
            if (isFinePointer) setBracketsOpen(false)
          }}
          onFocus={() => {
            setActiveShape("brackets")
            setBracketsOpen(true)
          }}
          onBlur={() => {
            setActiveShape((s) => (s === "brackets" ? null : s))
            setBracketsOpen(false)
          }}
          onClick={(e) => {
            e.stopPropagation()
            runIfNotDragged(() => setBracketsOpen((prev) => !prev))
          }}
          aria-pressed={bracketsOpen}
          aria-label="Code brackets — hover or activate to transform code into a UI button"
          className="flex min-h-[44px] min-w-[74px] items-center justify-center rounded-xl px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)]"
        >
          <svg width="74" height="34" viewBox="0 0 74 34" fill="none">
            <motion.path
              d="M28 9L20 17L28 25"
              stroke={bracketsActive ? "var(--wm-blue-light)" : "var(--wm-blue)"}
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ x: bracketsOpen ? -14 : 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 300, damping: 24 }
              }
            />

            <motion.path
              d="M40 6L34 28"
              stroke="var(--wm-blue-light)"
              strokeWidth="1.75"
              strokeLinecap="round"
              animate={{ opacity: bracketsOpen ? 0 : 1, scale: bracketsOpen ? 0.6 : 1 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
              style={{ transformOrigin: "37px 17px" }}
            />

            <motion.g
              animate={{
                opacity: bracketsOpen ? 1 : 0,
                scale: bracketsOpen ? 1 : 0.6,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 320, damping: 22 }
              }
              style={{ transformOrigin: "37px 17px" }}
            >
              <motion.rect
                x="19"
                y="9"
                width="36"
                height="16"
                rx="8"
                fill="var(--wm-blue-light)"
                stroke="var(--wm-blue-light)"
                strokeWidth="1.25"
                strokeDasharray={isWireframe ? "2.5 2" : undefined}
                animate={{ fillOpacity: isWireframe ? 0 : 1 }}
                transition={fillTransition(4)}
              />
              <rect
                x="26"
                y="15.75"
                width="14"
                height="2.5"
                rx="1.25"
                fill={isWireframe ? "var(--wm-blue-light)" : "#050507"}
              />
              <circle
                cx="45.5"
                cy="17"
                r="2"
                fill={isWireframe ? "var(--wm-blue-light)" : "#050507"}
              />
            </motion.g>

            <motion.path
              d="M46 9L54 17L46 25"
              stroke={bracketsActive ? "var(--wm-blue-light)" : "var(--wm-blue)"}
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ x: bracketsOpen ? 14 : 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 300, damping: 24 }
              }
            />
          </svg>
        </button>
      </DraggableShape>

      {/* 4. TOGGLE SWITCH (MINT) — Main interaction (wireframe <-> finished) + quiet hint */}
      <DraggableShape
        className="bottom-8 left-12 md:bottom-12 md:left-14 lg:bottom-[14%] lg:left-[15%]"
        heroRef={heroRef}
        canDrag={canDrag}
        reducedMotion={prefersReducedMotion}
        floatDistance={3}
        floatDuration={7.5}
        floatDelay={0.25}
        offsetX={subtleX}
        offsetY={subtleY}
        onDragStart={markDragStart}
        onDragEnd={markDragEnd}
      >
        <button
          type="button"
          role="switch"
          aria-checked={isWireframe}
          aria-label="Flip hero between finished and wireframe view"
          onMouseEnter={() => setActiveShape("toggle")}
          onMouseLeave={() => setActiveShape((s) => (s === "toggle" ? null : s))}
          onFocus={() => setActiveShape("toggle")}
          onBlur={() => setActiveShape((s) => (s === "toggle" ? null : s))}
          onClick={(e) => {
            e.stopPropagation()
            runIfNotDragged(() => {
              hasToggledRef.current = true
              onToggleMode()
            })
          }}
          className="group/toggle flex min-h-[44px] items-center gap-3 rounded-full px-1 py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-mint)]"
        >
          <svg width="52" height="28" viewBox="0 0 52 28" fill="none" className="shrink-0">
            <motion.rect
              x="1.5"
              y="1.5"
              width="49"
              height="25"
              rx="12.5"
              fill="var(--wm-mint-dark)"
              stroke={toggleActive ? "var(--wm-mint-rich)" : "var(--wm-mint)"}
              strokeWidth="1.65"
              strokeDasharray={isWireframe ? "3 2" : undefined}
              animate={{ fillOpacity: isWireframe ? 0 : 1 }}
              transition={fillTransition(0)}
            />
            <motion.circle
              cx="15"
              cy="14"
              r="7.5"
              fill={toggleActive ? "var(--wm-mint-rich)" : "var(--wm-mint)"}
              stroke={toggleActive ? "var(--wm-mint-light)" : "var(--wm-mint)"}
              strokeWidth="1.6"
              animate={{
                x: isWireframe ? 0 : 22,
                scale: toggleActive && !prefersReducedMotion ? 1.08 : 1,
                fillOpacity: isWireframe ? 0 : 1,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      x: { type: "spring", stiffness: 360, damping: 26 },
                      fillOpacity: fillTransition(0),
                      scale: { duration: 0.2 },
                    }
              }
              style={{ transformOrigin: "15px 14px" }}
            />
          </svg>

          <span
            className={`text-xs font-medium tracking-wide transition-colors duration-200 ${
              isWireframe
                ? "text-[var(--wm-mint)]"
                : "text-foreground-muted group-hover/toggle:text-[var(--wm-mint-light)]"
            }`}
          >
            Flip to see how we build
          </span>
        </button>
      </DraggableShape>

      {/* 5. BROWSER WINDOW (AMBER) — Mobile (top-right) & Desktop (bottom-right); hover/tap rearranges desktop <-> mobile blocks */}
      <DraggableShape
        className="right-5 top-20 md:top-auto md:bottom-12 md:right-14 lg:bottom-[15%] lg:right-[14%]"
        heroRef={heroRef}
        canDrag={canDrag}
        reducedMotion={prefersReducedMotion}
        floatDistance={5}
        floatDuration={8}
        floatDelay={0.8}
        offsetX={subtleX}
        offsetY={subtleY}
        onDragStart={markDragStart}
        onDragEnd={markDragEnd}
      >
        <button
          type="button"
          onMouseEnter={() => {
            setActiveShape("browser")
            if (isFinePointer) setBrowserCompact(true)
          }}
          onMouseLeave={() => {
            setActiveShape((s) => (s === "browser" ? null : s))
            if (isFinePointer) setBrowserCompact(false)
          }}
          onFocus={() => {
            setActiveShape("browser")
            setBrowserCompact(true)
          }}
          onBlur={() => {
            setActiveShape((s) => (s === "browser" ? null : s))
            setBrowserCompact(false)
          }}
          onClick={(e) => {
            e.stopPropagation()
            runIfNotDragged(() => setBrowserCompact((prev) => !prev))
          }}
          aria-pressed={browserCompact}
          aria-label="Browser preview — hover or activate to switch between desktop and mobile layout"
          className="flex min-h-[44px] min-w-[60px] items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-amber)]"
        >
          <svg width="62" height="44" viewBox="0 0 62 44" fill="none">
            <motion.rect
              x="1.5"
              y="1.5"
              width="59"
              height="41"
              rx="6"
              fill="var(--wm-amber-dark)"
              stroke={browserActive ? "var(--wm-amber-rich)" : "var(--wm-amber)"}
              strokeWidth="1.6"
              strokeDasharray={isWireframe ? "3 2" : undefined}
              animate={{ fillOpacity: isWireframe ? 0 : 1 }}
              transition={fillTransition(2)}
            />
            <line
              x1="2"
              y1="11"
              x2="60"
              y2="11"
              stroke="var(--wm-amber)"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <circle cx="8" cy="6.25" r="1.4" fill="var(--wm-amber-light)" />
            <circle cx="13" cy="6.25" r="1.4" fill="var(--wm-amber)" />
            <circle cx="18" cy="6.25" r="1.4" fill="var(--wm-amber)" fillOpacity="0.5" />

            {/* Subtle mobile viewport guide frame when rearranged to mobile */}
            <motion.rect
              x="19"
              y="13.5"
              width="24"
              height="26"
              rx="2.5"
              fill="none"
              stroke="var(--wm-amber-light)"
              strokeWidth="0.9"
              strokeDasharray="2 2"
              animate={{ opacity: browserCompact ? 0.75 : 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
            />

            {/* Block A: Desktop sidebar -> Mobile top header */}
            <motion.rect
              x="7"
              y="15.5"
              width="12"
              height="22"
              rx="2"
              fill={browserActive ? "var(--wm-amber-rich)" : "var(--wm-amber)"}
              stroke="var(--wm-amber-light)"
              strokeWidth="0.9"
              animate={
                browserCompact
                  ? { x: 15, y: 0.5, scaleX: 1.5, scaleY: 0.26, fillOpacity: isWireframe ? 0 : 0.9 }
                  : { x: 0, y: 0, scaleX: 1, scaleY: 1, fillOpacity: isWireframe ? 0 : 0.5 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                      fillOpacity: fillTransition(2),
                    }
              }
              style={{ transformOrigin: "7px 15.5px" }}
            />

            {/* Block B: Desktop top-right hero -> Mobile middle block */}
            <motion.rect
              x="23"
              y="15.5"
              width="32"
              height="9.5"
              rx="2"
              fill={browserActive ? "var(--wm-amber-light)" : "var(--wm-amber)"}
              stroke="var(--wm-amber-light)"
              strokeWidth="0.9"
              animate={
                browserCompact
                  ? { x: -1, y: 8.5, scaleX: 0.56, scaleY: 0.65, fillOpacity: isWireframe ? 0 : 0.95 }
                  : { x: 0, y: 0, scaleX: 1, scaleY: 1, fillOpacity: isWireframe ? 0 : 0.85 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                      fillOpacity: fillTransition(2),
                    }
              }
              style={{ transformOrigin: "23px 15.5px" }}
            />

            {/* Block C: Desktop bottom-right card -> Mobile bottom block */}
            <motion.rect
              x="23"
              y="28"
              width="14.5"
              height="9.5"
              rx="2"
              fill="var(--wm-amber-light)"
              stroke="var(--wm-amber-light)"
              strokeWidth="0.9"
              animate={
                browserCompact
                  ? { x: -1, y: 4.5, scaleX: 1.24, scaleY: 0.52, fillOpacity: isWireframe ? 0 : 0.8 }
                  : { x: 0, y: 0, scaleX: 1, scaleY: 1, fillOpacity: isWireframe ? 0 : 0.65 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                      fillOpacity: fillTransition(2),
                    }
              }
              style={{ transformOrigin: "23px 28px" }}
            />

            {/* Block D: Desktop second bottom card -> fades cleanly in mobile stack */}
            <motion.rect
              x="40.5"
              y="28"
              width="14.5"
              height="9.5"
              rx="2"
              fill="var(--wm-amber)"
              stroke="var(--wm-amber)"
              strokeWidth="0.9"
              animate={
                browserCompact
                  ? { opacity: 0, scale: 0.7, fillOpacity: 0 }
                  : { opacity: 1, scale: 1, fillOpacity: isWireframe ? 0 : 0.45 }
              }
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
              style={{ transformOrigin: "47.75px 32.75px" }}
            />
          </svg>
        </button>
      </DraggableShape>
    </div>
  )
}
