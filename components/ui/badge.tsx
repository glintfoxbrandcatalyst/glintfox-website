import React from "react"
import { cn } from "@/components/utils"
export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "accent" | "dark"
}
export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase transition-colors duration-300",
        variant === "default" && "bg-[#0A0A0A]/5 text-[#0A0A0A]",
        variant === "outline" && "border border-[#0A0A0A]/20 text-[#0A0A0A]",
        variant === "accent" && "bg-accent text-[#0A0A0A]",
        variant === "dark" && "bg-[#FAF9F6]/10 border border-[#FAF9F6]/20 text-[#FAF9F6]",
        className
      )}
      {...props}
    />
  )
}
