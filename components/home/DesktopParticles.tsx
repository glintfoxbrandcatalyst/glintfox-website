"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), {
  ssr: false,
  loading: () => null,
})

export default function DesktopParticles() {
  const [enableParticles, setEnableParticles] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnableParticles(mq.matches && !reducedMotion.matches)
    update()
    mq.addEventListener("change", update)
    reducedMotion.addEventListener("change", update)
    return () => {
      mq.removeEventListener("change", update)
      reducedMotion.removeEventListener("change", update)
    }
  }, [])

  if (!enableParticles) return null
  return <ParticleCanvas />
}
