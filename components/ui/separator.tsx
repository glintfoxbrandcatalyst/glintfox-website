import React from "react"
import { cn } from "@/components/utils"
export function Separator({ className }: { className?: string }) {
  return <div className={cn("h-[1px] w-full bg-[#0A0A0A]/10", className)} />
}
