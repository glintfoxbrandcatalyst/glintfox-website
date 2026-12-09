"use client"

import React, { useEffect, useRef, useState } from "react"
import { cn } from "@/components/utils"

interface OptimizedVideoProps {
  src: string
  className?: string
  priority?: boolean
}

/**
 * High-performance preloading video component:
 * - Preloads hero/priority videos immediately (`preload="auto"`).
 * - Pre-buffers below-the-fold videos when within 450px of the viewport,
 *   and automatically plays/pauses based on visibility so mobile GPUs
 *   never decode offscreen HD streams simultaneously.
 * - Fades in smoothly once the first frame is ready.
 */
export function OptimizedVideo({
  src,
  className,
  priority = false,
}: OptimizedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [shouldLoad, setShouldLoad] = useState(priority)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    // Pre-buffer well before entering viewport so playback is instant on scroll
    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true)
          preloadObserver.disconnect()
        }
      },
      { rootMargin: "500px 0px" }
    )

    if (!priority) {
      preloadObserver.observe(el)
    }

    // Play only when near/in viewport; pause when far offscreen to save mobile GPU
    const playObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting
        if (visible) {
          el.play().catch(() => {
            // Autoplay fallback handled silently
          })
        } else {
          el.pause()
        }
      },
      { rootMargin: "120px 0px" }
    )

    playObserver.observe(el)

    return () => {
      preloadObserver.disconnect()
      playObserver.disconnect()
    }
  }, [priority])

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      autoPlay
      loop
      muted
      playsInline
      preload={priority || shouldLoad ? "auto" : "metadata"}
      disablePictureInPicture
      disableRemotePlayback
      onLoadedData={() => setIsReady(true)}
      onCanPlay={() => setIsReady(true)}
      className={cn(
        "transition-opacity duration-300",
        isReady ? "opacity-100" : "opacity-0",
        className
      )}
    />
  )
}
