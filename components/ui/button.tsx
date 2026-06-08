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
            "relative overflow-hidden font-heading font-semibold rounded-full tracking-wide inline-flex items-center justify-center transition-all duration-300 outline-none cursor-pointer focus:ring-2 focus:ring-accent focus:ring-offset-2",
            // Variants
            variant === "primary" && "bg-[#0A0A0A] text-[#FAF9F6] border border-[#0A0A0A] hover:bg-transparent hover:text-[#0A0A0A] shadow-lg",
            variant === "secondary" && "bg-accent text-[#0A0A0A] border border-accent hover:bg-transparent hover:text-[#0A0A0A] shadow-md",
            variant === "ghost" && "bg-transparent text-[#0A0A0A] border border-[#0A0A0A]/20 hover:border-[#0A0A0A] hover:bg-[#0A0A0A]/5",
            variant === "dark" && "bg-[#FAF9F6] text-[#0A0A0A] border border-[#FAF9F6] hover:bg-[#0A0A0A] hover:text-[#FAF9F6] shadow-md",
            // Sizes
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
