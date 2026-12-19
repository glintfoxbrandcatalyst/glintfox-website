"use client"
import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/components/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "dark"
  size?: "sm" | "md" | "lg"
  children: React.ReactNode
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <motion.div
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex"
      >
        <button
          ref={ref}
          className={cn(
            "relative overflow-hidden font-heading font-semibold rounded-full tracking-wide inline-flex items-center justify-center transition-all duration-300 outline-none cursor-pointer focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-background",
            variant === "primary" &&
              "bg-foreground text-background border border-foreground hover:bg-accent-hover hover:border-accent-hover hover:text-white shadow-lg",
            variant === "secondary" &&
              "bg-brand-accent text-background border border-brand-accent hover:bg-accent-hover hover:border-accent-hover hover:text-white shadow-md",
            variant === "ghost" &&
              "bg-transparent text-foreground border border-border-strong hover:border-accent-hover hover:text-accent-hover hover:bg-surface-glass",
            variant === "dark" &&
              "bg-surface text-foreground border border-border-strong hover:border-accent-hover hover:text-accent-hover shadow-md",
            size === "sm" && "px-6 py-2.5 text-sm",
            size === "md" && "px-8 py-3.5 text-base",
            size === "lg" && "px-10 py-4.5 text-lg",
            className
          )}
          {...props}
        >
          <span className="relative z-10 flex items-center gap-2">{children}</span>
        </button>
      </motion.div>
    )
  }
)
Button.displayName = "Button"
