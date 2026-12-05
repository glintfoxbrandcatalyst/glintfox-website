"use client"
import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Separator } from "@/components/ui/separator"
import { ArrowUp } from "lucide-react"
import Image from "next/image"

const FOOTER_NOISE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
)

const SOCIAL_LINKS = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/glintfox-brand-catalyst/", icon: LinkedinIcon },
  { name: "Instagram", url: "https://www.instagram.com/glint.fox", icon: InstagramIcon },
]

export function Footer() {
  const pathname = usePathname()

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    let hash = ""
    if (href.includes("#")) {
      hash = href.substring(href.indexOf("#"))
    } else if (href.startsWith("#")) {
      hash = href
    }

    if (hash) {
      try {
        const target = document.querySelector(hash)
        if (target) {
          e.preventDefault()
          target.scrollIntoView({ behavior: "smooth" })
        }
      } catch (err) {
        console.error("Invalid selector in footer", err)
      }
    } else if (pathname === href) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <footer className="relative z-20 w-full overflow-hidden border-t border-white/[0.14] bg-[#07090e]/75 px-6 py-14 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl md:px-12 md:py-16">
      {/* Frosted glass tonal gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-black/50"
      />

      {/* Subtle ambient brand glow behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 90% at 8% 100%, rgba(255, 164, 27, 0.14) 0%, transparent 68%), radial-gradient(48% 85% at 92% 0%, rgba(0, 180, 255, 0.14) 0%, transparent 68%)",
        }}
      />

      {/* Tactile analog film grain / noise overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28] mix-blend-overlay"
        style={{
          backgroundImage: FOOTER_NOISE_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
          filter: "contrast(165%) brightness(105%)",
        }}
      />

      {/* Top specular glass highlight edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-12 md:gap-12">
          {/* Column 1: Logo & Info */}
          <div className="col-span-1 flex flex-col justify-between md:col-span-6">
            <div className="flex flex-col items-start">
              <Link href="/" className="inline-block" onClick={(e) => handleScrollTo(e, "/")}>
                <Image
                  src="/logo.png"
                  alt="GlintFox Logo"
                  width={150}
                  height={50}
                  className="h-auto object-contain"
                />
              </Link>
              <p className="mt-4 max-w-sm font-sans text-base leading-relaxed text-white/70">
                A high-fidelity growth engineering and digital marketing studio. We partner with
                fast-growing brands to dominate modern search engines and paid channels.
              </p>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent-hover/60 hover:bg-accent-hover/15 hover:text-accent-hover"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="col-span-1 md:col-span-3">
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-white/50">
              Navigation
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <Link
                  href="/"
                  onClick={(e) => handleScrollTo(e, "/")}
                  className="inline-block text-sm font-bold text-white/80 transition-all hover:translate-x-1 hover:text-accent-hover"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/our-story"
                  onClick={(e) => handleScrollTo(e, "/our-story")}
                  className="inline-block text-sm font-bold text-white/80 transition-all hover:translate-x-1 hover:text-accent-hover"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  onClick={(e) => handleScrollTo(e, "/services")}
                  className="inline-block text-sm font-bold text-white/80 transition-all hover:translate-x-1 hover:text-accent-hover"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={(e) => handleScrollTo(e, "/contact")}
                  className="inline-block text-sm font-bold text-white/80 transition-all hover:translate-x-1 hover:text-accent-hover"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="col-span-1 md:col-span-3">
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-white/50">
              Contact
            </h4>
            <ul className="flex flex-col gap-4 font-sans text-sm font-semibold text-white/80">
              <li>
                <span className="mb-0.5 block text-xs font-bold uppercase tracking-wider text-white/45">
                  General Inquiries
                </span>
                <a
                  href="mailto:info@glintfoxbrandcatalyst.com"
                  className="transition-colors hover:text-accent-hover"
                >
                  info@glintfoxbrandcatalyst.com
                </a>
              </li>
              <li>
                <span className="mb-0.5 block text-xs font-bold uppercase tracking-wider text-white/45">
                  Direct Line
                </span>
                <a
                  href="tel:+923318999256"
                  className="transition-colors hover:text-accent-hover"
                >
                  +92 331 8999256
                </a>
              </li>
              <li>
                <span className="mb-0.5 block text-xs font-bold uppercase tracking-wider text-white/45">
                  Studio Location
                </span>
                <span>
                  Z Signature By Z house, DHA Phase 6,
                  <br />
                  Karachi, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/12" />

        {/* Bottom footer bar */}
        <div className="mt-2 flex flex-col items-center justify-between pt-8 text-xs font-bold uppercase tracking-widest text-white/50 md:flex-row">
          <span>&copy; {new Date().getFullYear()} GLINTFOX Ltd. All rights reserved.</span>

          <button
            onClick={handleScrollToTop}
            className="group mt-4 flex cursor-pointer items-center gap-2 text-white/70 transition-colors hover:text-accent-hover md:mt-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
