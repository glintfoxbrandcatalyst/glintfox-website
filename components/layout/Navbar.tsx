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

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Our Story", href: "/our-story" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/blog" },
]

const SERVICES_DROPDOWN_DATA = [
  {
    title: "Cinematography",
    description: "Cinematic storytelling, scripting, filming, and production handled end to end.",
    href: "/services/cinematography",
  },
  {
    title: "CGI Animation",
    description: "Premium CGI, 3D motion design, and visual effects to bring your concepts to life.",
    href: "/services/cgi-animation",
  },
  {
    title: "Branding & Design",
    description: "Distinct identity creation, brand story architectures, and visual asset rollouts.",
    href: "/services/brand-design",
  },
  {
    title: "Website Development",
    description: "High-performance, modern, and speed-optimized websites built for maximum conversions.",
    href: "/services/web-development",
  },
  {
    title: "PR Management",
    description: "Reputation design, press releases, media relations, and authoritative outreach campaigns.",
    href: "/services/pr-management",
  },
  {
    title: "Social Media Marketing",
    description: "Platform growth frameworks, high-impact asset strategies, and active audience management.",
    href: "/services/social-media",
  },
  {
    title: "Visual Storytelling",
    description: "Next-gen content, AI integration, and cinematic virtual narratives that drive engagement.",
    href: "/services/visual-storytelling",
  },
]

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)

  // Gooey hover states
  const containerRef = useRef<HTMLDivElement>(null)
  const [blobStyle, setBlobStyle] = useState({ left: 0, width: 0, height: 0, opacity: 0 })

  // Dropdown states
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const lastHoveredRef = useRef<number>(0)
  const navbarRef = useRef<HTMLDivElement>(null)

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

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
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
    const el = e.currentTarget
    setBlobStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1
    })

    if (name === "Services") {
      lastHoveredRef.current = Date.now()
      openDropdown()
    } else {
      closeDropdown()
    }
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
    }, 150)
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
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 md:px-8">
        <motion.div
          ref={navbarRef}
          initial={{ y: -50, opacity: 0 }}
          animate={{
            y: 24,
            opacity: 1,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-5xl rounded-full p-[1.2px] relative flex items-center justify-center transition-all duration-300"
          // style={{
          //   boxShadow: "0 0 2px rgba(0, 186, 245, 0.5), 0 0 2px 0px rgb(205, 1, 64), 0 0px 2px 0px rgb(227, 137, 0)",
          // }}
        >
          {/* Inner border mask to allow child overflow dropdowns */}
          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none z-0">
            {/* Rotating Conic Gradient Border */}
            <motion.div 
              className="absolute w-[110%] aspect-square left-1/2 top-1/2"
              style={{
                background: "conic-gradient(from 0deg, #00BAF5, #CD0140, #7C0170, #E38900, #00BAF5)",
                x: "-50%",
                y: "-50%",
              }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            />
          </div>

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
                    onClick={(e) => handleLinkClick(e, link)}
                    onMouseEnter={(e) => handleMouseEnter(e, idx, link.name)}
                    onMouseLeave={handleMouseLeave}
                    className="relative px-4 py-2 text-sm font-bold transition-colors duration-500 focus:outline-none z-10 flex items-center gap-1 cursor-pointer"
                    style={{
                      color: isWhiteText ? "#FFFFFF" : "rgba(10, 10, 10, 0.65)"
                    }}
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

          {/* Desktop Mega Dropdown */}
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                className="absolute top-[calc(100%+12px)] left-0 right-0 bg-white border border-[#0A0A0A]/8 shadow-xl rounded-3xl p-8 md:p-10 z-40"
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  {SERVICES_DROPDOWN_DATA.map((srv) => (
                    <Link
                      key={srv.title}
                      href={srv.href}
                      className="group flex flex-col gap-1 focus:outline-none"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <h4 className="font-display font-black text-sm uppercase tracking-wider text-[#0A0A0A] group-hover:text-[#00BAF5] transition-colors duration-300">
                        {srv.title}
                      </h4>
                      <p className="font-sans text-xs text-[#0A0A0A]/60 leading-relaxed font-semibold">
                        {srv.description}
                      </p>
                    </Link>
                  ))}
                </div>
                {/* Footer View All Link */}
                <div className="mt-8 pt-6 border-t border-[#0A0A0A]/10 flex justify-end">
                  <Link
                    href="/services"
                    className="font-display font-black text-xs uppercase tracking-wider text-[#00BAF5] hover:text-[#0A0A0A] transition-colors duration-300 flex items-center gap-1 group/btn"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    View All Services
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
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
                      className="font-display text-3xl font-bold text-[#0A0A0A] hover:text-[#00BAF5] text-left transition-colors duration-300 flex items-center gap-2 cursor-pointer focus:outline-none"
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
                          className="flex flex-col gap-4 pl-4 overflow-hidden border-l border-[#00BAF5]/20"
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
                              className="font-sans text-lg font-semibold text-[#0A0A0A]/70 hover:text-[#00BAF5] transition-colors"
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
                            className="font-sans text-lg font-bold text-[#00BAF5] hover:text-[#0A0A0A] transition-colors"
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
                  className="font-display text-3xl font-bold text-[#0A0A0A] hover:text-[#00BAF5] hover:-translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </Link>
              )
            })}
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