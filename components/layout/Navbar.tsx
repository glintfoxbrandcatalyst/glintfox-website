"use client"
import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { cn } from "@/components/utils"

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Our Story", href: "/our-story" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Gooey hover states
  const containerRef = useRef<HTMLDivElement>(null)
  const [blobStyle, setBlobStyle] = useState({ left: 0, width: 0, height: 0, opacity: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Sync blob style with active link on mount and pathname change
  useEffect(() => {
    if (containerRef.current) {
      const activeLinkEl = containerRef.current.querySelector(`a[href="${pathname}"]`) as HTMLAnchorElement
      if (activeLinkEl) {
        setBlobStyle({
          left: activeLinkEl.offsetLeft,
          width: activeLinkEl.offsetWidth,
          height: activeLinkEl.offsetHeight,
          opacity: 1
        })
      } else {
        setBlobStyle((prev) => ({ ...prev, opacity: 0 }))
      }
    }
  }, [pathname])

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>, idx: number) => {
    setHoveredIdx(idx)
    const el = e.currentTarget
    setBlobStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1
    })
  }

  const handleMouseLeave = () => {
    setHoveredIdx(null)
    if (containerRef.current) {
      const activeLinkEl = containerRef.current.querySelector(`a[href="${pathname}"]`) as HTMLAnchorElement
      if (activeLinkEl) {
        setBlobStyle({
          left: activeLinkEl.offsetLeft,
          width: activeLinkEl.offsetWidth,
          height: activeLinkEl.offsetHeight,
          opacity: 1
        })
      } else {
        setBlobStyle((prev) => ({ ...prev, opacity: 0 }))
      }
    }
  }

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false)

    // Direct page link - if already on the page, scroll to top smoothly
    if (pathname === href) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 md:px-8">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{
            y: 24,
            opacity: 1,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-5xl rounded-full p-[1.2px] relative overflow-hidden flex items-center justify-center transition-all duration-300"
          style={{
            boxShadow: "0 0 10px px rgba(0, 186, 245, 0.5), 0 0 10px 0px rgb(205, 1, 64), 0 0px 10px 0px rgb(227, 137, 0)",
          }}
        >
          {/* Rotating Conic Gradient Border */}
          <motion.div
            className="absolute w-[110%] aspect-square pointer-events-none z-0 left-1/2 top-1/2"
            style={{
              background: "conic-gradient(from 0deg, #00BAF5, #CD0140, #7C0170, #E38900, #00BAF5)",
              x: "-50%",
              y: "-50%",
            }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          />

          {/* Main Navbar Inner Content */}
          <nav
            className={cn(
              "w-full rounded-full px-6 py-3 md:py-4 flex items-center justify-between transition-all duration-300 z-10",
              "bg-white"
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center focus:outline-none">
              <Image
                src="/logoblack.png"
                alt="Glintfox Logo"
                width={190}
                height={68}
                className="h-9 w-auto md:h-11 object-contain"
                priority
              />
            </Link>
            {/* Desktop Nav Links */}
            <div ref={containerRef} className="hidden md:flex items-center gap-2 relative">
              {/* Gooey Background Layer */}
              <div
                className="absolute inset-0 pointer-events-none z-0 overflow-visible"
                style={{ filter: "url(#gooey-menu)" }}
              >
                {/* Static Anchor Dots */}
                <div className="absolute inset-0 flex items-center gap-2">
                  {NAV_LINKS.map((link) => (
                    <div
                      key={link.name}
                      className="px-4 py-2 text-sm font-bold opacity-0 relative flex justify-center items-center select-none"
                    >
                      <span>{link.name}</span>
                      <div className="absolute w-3 h-3 rounded-full bg-[#00BAF5]/25" />
                    </div>
                  ))}
                </div>

                {/* Moving Viscous Blob */}
                <motion.div
                  className="absolute bg-[#00BAF5] rounded-full"
                  animate={{
                    left: blobStyle.left,
                    width: blobStyle.width,
                    height: blobStyle.height,
                    opacity: blobStyle.opacity
                  }}
                  style={{
                    top: 0
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 20,
                    mass: 1.4
                  }}
                />
              </div>

              {/* Nav Links */}
              {NAV_LINKS.map((link, idx) => {
                const isActive = pathname === link.href
                const isHovered = hoveredIdx === idx
                const isWhiteText = isHovered || (hoveredIdx === null && isActive)
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    onMouseEnter={(e) => handleMouseEnter(e, idx)}
                    onMouseLeave={handleMouseLeave}
                    className="relative px-4 py-2 text-sm font-bold transition-colors duration-500 focus:outline-none z-10"
                    style={{
                      color: isWhiteText ? "#FFFFFF" : "rgba(10, 10, 10, 0.65)"
                    }}
                  >
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                )
              })}
            </div>
            {/* Right Action */}
            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                size="sm"
                className="hidden md:inline-flex"
                onClick={() => {
                  router.push("/contact")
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
          </nav>
        </motion.div>
      </div>
      {/* Mobile Drawer */}
      <Sheet isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
        <div className="flex flex-col h-full justify-between pt-10">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="font-display text-3xl font-bold text-[#0A0A0A] hover:text-[#00BAF5] hover:-translate-x-1 transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-8 border-t border-[#0A0A0A]/10">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => {
                setIsMobileMenuOpen(false)
                router.push("/contact")
              }}
            >
              Let's Talk
            </Button>
          </div>
        </div>
      </Sheet>

      {/* Invisible SVG filter for Gooey menu effect */}
      <svg className="absolute w-0 h-0 pointer-events-none" style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="gooey-menu">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" />
          </filter>
        </defs>
      </svg>
    </>
  )
}