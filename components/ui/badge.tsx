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
        variant === "default" && "bg-surface-glass text-foreground",
        variant === "outline" && "border border-border-strong bg-surface-glass text-foreground-secondary",
        variant === "accent" && "bg-brand-accent text-background",
        variant === "dark" && "bg-surface-glass border border-border-strong text-foreground",
        className
      )}
      {...props}
    />
  )
}
