"use client"
import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { cn } from "@/components/utils"
const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Why Us", href: "#why-us" },
  { name: "Testimonials", href: "#testimonials" },
]
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 md:px-8">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{
            y: isScrolled ? 15 : 24,
            opacity: 1,
            backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.75)" : "rgba(255, 255, 255, 0)",
            borderColor: isScrolled ? "rgba(10, 10, 10, 0.08)" : "rgba(10, 10, 10, 0)",
            boxShadow: isScrolled ? "0 10px 30px -10px rgba(10, 10, 10, 0.08)" : "0 0 0 rgba(0, 0, 0, 0)",
            backdropFilter: isScrolled ? "blur(16px)" : "blur(0px)",
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "w-full max-w-5xl rounded-full border px-6 py-3 md:py-4 flex items-center justify-between transition-all duration-300",
            !isScrolled && "border-transparent"
          )}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-1.5 focus:outline-none">
            <span className="font-display text-xl md:text-2xl font-black tracking-tight text-[#0A0A0A]">
              GLINTFOX<span className="text-[#C8FF00] font-black">.</span>
            </span>
          </a>
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative px-4 py-2 text-sm font-bold text-[#0A0A0A]/70 hover:text-[#0A0A0A] transition-colors focus:outline-none"
              >
                <span className="relative z-10">{link.name}</span>
                {hoveredIdx === idx && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute inset-0 bg-[#0A0A0A]/5 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>
          {/* Right Action */}
          <div className="flex items-center gap-4">
            <Button
              variant="primary"
              size="sm"
              className="hidden md:inline-flex"
              onClick={() => {
                const target = document.querySelector("#contact")
                if (target) target.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Let's Talk
            </Button>
            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-[#0A0A0A]/5 transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-[#0A0A0A]" />
            </button>
          </div>
        </motion.nav>
      </div>
      {/* Mobile Drawer */}
      <Sheet isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
        <div className="flex flex-col h-full justify-between pt-10">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="font-display text-3xl font-bold text-[#0A0A0A] hover:text-[#C8FF00] hover:-translate-x-1 transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto pt-8 border-t border-[#0A0A0A]/10">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => {
                setIsMobileMenuOpen(false)
                const target = document.querySelector("#contact")
                if (target) target.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Let's Talk
            </Button>
          </div>
        </div>
      </Sheet>
    </>
  )
}