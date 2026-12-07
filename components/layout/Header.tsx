"use client"
import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, ChevronDown, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { cn } from "@/components/utils"
import { HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import layoutContent from "@/content/layout.json"

const NAV_LINKS = layoutContent.sections.header.navLinks
const SERVICES_DROPDOWN_DATA = layoutContent.sections.header.servicesDropdown
const HEADER_LOGO = layoutContent.sections.header.logo
const HEADER_CTA = layoutContent.sections.header.cta

export const Header = () => {
  const router = useRouter()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)

  // Dropdown states
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const lastHoveredRef = useRef<number>(0)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("touchstart", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("touchstart", handleClickOutside)
    }
  }, [])

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>, idx: number, name: string) => {
    setHoveredIdx(idx)

    if (name === "Services") {
      lastHoveredRef.current = Date.now()
      openDropdown()
    } else {
      closeDropdown()
    }
  }

  const handleMouseLeave = () => {
    setHoveredIdx(null)
    closeDropdown()
  }

  const openDropdown = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current)
    setIsDropdownOpen(true)
  }

  const closeDropdown = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current)
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false)
    }, 200)
  }

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false)

    // Direct page link - if already on the page, scroll to top smoothly
    if (pathname === href) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { name: string, href: string }) => {
    if (link.name === "Services") {
      e.preventDefault()
      // Toggle dropdown, but guard against instant hover/touch sequence
      const timeSinceHover = Date.now() - lastHoveredRef.current
      if (timeSinceHover < 350) {
        setIsDropdownOpen(true)
      } else {
        setIsDropdownOpen((prev) => !prev)
      }
    } else {
      handleScrollTo(e, link.href)
    }
  }

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-xl border-b transition-all duration-200",
          isScrolled
            ? "bg-background/90 border-border shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-background/75 border-border/80"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="relative flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center focus:outline-none">
              <Image
                src={HEADER_LOGO.src}
                alt={HEADER_LOGO.alt}
                width={200}
                height={130}
                className="h-10 md:h-18 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-2 relative">
              {NAV_LINKS.map((link, idx) => {
                const isActive = pathname === link.href
                const isServicesOpen = link.name === "Services" && isDropdownOpen
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    onMouseEnter={(e) => handleMouseEnter(e, idx, link.name)}
                    onMouseLeave={handleMouseLeave}
                    className={cn(
                      "relative px-4 py-2 text-sm font-bold transition-all duration-300 focus:outline-none z-10 flex items-center gap-1 cursor-pointer rounded-full",
                      isServicesOpen
                        ? "bg-white/10 text-accent-hover"
                        : isActive
                          ? "text-foreground"
                          : "text-foreground-secondary hover:text-accent-hover"
                    )}
                  >
                    <span className="relative z-10 flex items-center gap-1">
                      {link.name}
                      {link.name === "Services" && (
                        <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", isDropdownOpen && "rotate-180")} />
                      )}
                    </span>
                  </Link>
                )
              })}
            </div>

            {/* Right Action */}
            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                size="sm"
                className="hidden lg:inline-flex"
                onClick={() => {
                  router.push(HEADER_CTA.href)
                }}
              >
                {HEADER_CTA.label}
              </Button>

              {/* Mobile Hamburger Menu */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-full hover:bg-surface-glass transition-colors cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Desktop Mega Dropdown */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  className="hidden lg:block absolute top-[calc(100%+8px)] left-0 right-0 z-40 pointer-events-none"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    className="w-full relative pointer-events-auto"
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                  >
                    {/* Invisible Hover Bridge */}
                    <div className="absolute -top-4 left-0 right-0 h-4 bg-transparent" />

                    {/* Centered Blurry Grained Glass Dropdown Card */}
                    <div className="relative overflow-hidden w-full bg-[#07090e]/85 backdrop-blur-2xl border border-white/[0.16] shadow-[0_28px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.18)] rounded-3xl p-8 md:p-10">
                      {/* Tactile monochrome film grain overlay */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.3] mix-blend-overlay"
                        style={{
                          backgroundImage: HEADING_GRAIN_URI,
                          backgroundRepeat: "repeat",
                          backgroundSize: "175px 175px",
                          filter: "contrast(165%) brightness(105%)",
                        }}
                      />

                      {/* Top specular glass highlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />

                      {/* 2-Column Grid */}
                      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                        {SERVICES_DROPDOWN_DATA.map((srv) => (
                          <Link
                            key={srv.title}
                            href={srv.href}
                            className="group flex flex-col gap-1 p-2.5 -m-2.5 rounded-xl hover:bg-white/[0.06] transition-colors duration-200 focus:outline-none"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            <h4 className="font-display font-black text-sm uppercase tracking-wider text-foreground group-hover:text-accent-hover transition-colors duration-300">
                              {srv.title}
                            </h4>
                            <p className="font-sans text-xs text-foreground-muted leading-relaxed font-medium">
                              {srv.description}
                            </p>
                          </Link>
                        ))}
                      </div>

                      {/* Footer View All Link */}
                      <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex justify-end">
                        <Link
                          href="/services"
                          className="font-display font-black text-xs uppercase tracking-wider text-accent-hover hover:text-foreground transition-colors duration-300 flex items-center gap-1 group/btn"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          View All Services
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Sheet isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
        <div className="flex flex-col h-full justify-between pt-10">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => {
              if (link.name === "Services") {
                return (
                  <div key={link.name} className="flex flex-col gap-4">
                    <button
                      onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                      className="font-display text-3xl font-bold text-foreground hover:text-accent-hover text-left transition-colors duration-300 flex items-center gap-2 cursor-pointer focus:outline-none"
                    >
                      {link.name}
                      <ChevronDown className={cn("w-6 h-6 transition-transform duration-300", isMobileServicesOpen && "rotate-180")} />
                    </button>

                    <AnimatePresence>
                      {isMobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="flex flex-col gap-4 pl-4 overflow-hidden border-l border-accent-hover/40"
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          {SERVICES_DROPDOWN_DATA.map((srv) => (
                            <Link
                              key={srv.title}
                              href={srv.href}
                              onClick={() => {
                                setIsMobileMenuOpen(false)
                                setIsMobileServicesOpen(false)
                              }}
                              className="font-sans text-lg font-semibold text-foreground-secondary hover:text-accent-hover transition-colors"
                            >
                              {srv.title}
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={() => {
                              setIsMobileMenuOpen(false)
                              setIsMobileServicesOpen(false)
                            }}
                            className="font-sans text-lg font-bold text-accent-hover hover:text-foreground transition-colors"
                          >
                            View All Services
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="font-display text-3xl font-bold text-foreground hover:text-accent-hover hover:-translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </Link>
              )
            })}
          </div>
          <div className="mt-auto pt-8 border-t border-border">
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
    </>
  )
}

export default Header