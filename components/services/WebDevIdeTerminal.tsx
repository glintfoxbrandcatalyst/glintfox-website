"use client"

import React, { useEffect, useState } from "react"
import { GlassyNoiseCard } from "./ServiceThemeServer"

interface WebDevIdeTerminalProps {
  filename: string
  payload: unknown
}

export function WebDevIdeTerminal({ filename, payload }: WebDevIdeTerminalProps) {
  const fullCode = JSON.stringify(payload, null, 2)
  const [typedCode, setTypedCode] = useState(fullCode)

  useEffect(() => {
    // Only run typing animation on desktop; mobile shows full code immediately
    if (!window.matchMedia("(min-width: 1024px)").matches) return
    let i = 0
    setTypedCode("")
    const interval = setInterval(() => {
      i += 2
      setTypedCode(fullCode.substring(0, i))
      if (i >= fullCode.length) clearInterval(interval)
    }, 22)
    return () => clearInterval(interval)
  }, [fullCode])

  return (
    <GlassyNoiseCard accentHex="#3A82A4" hoverLift={false} className="overflow-hidden font-mono text-xs">
      <div className="bg-black/50 px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-[#D70145]" />
          <span className="w-3 h-3 rounded-full bg-[#EDA100]" />
          <span className="w-3 h-3 rounded-full bg-[#22c55e]" />
        </div>
        <span className="text-[11px] text-white/50 tracking-wider">{filename}</span>
      </div>
      <div className="p-6 text-[#8fd7f7] min-h-[290px] overflow-x-auto leading-relaxed">
        <pre className="whitespace-pre-wrap">
          <code>{typedCode}</code>
          <span className="inline-block w-2 h-4 bg-[#6ec2e8] animate-pulse ml-0.5 align-middle" />
        </pre>
      </div>
    </GlassyNoiseCard>
  )
}
