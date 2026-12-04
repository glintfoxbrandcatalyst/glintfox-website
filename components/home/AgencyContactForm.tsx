"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, MapPin, Phone } from "lucide-react"
import { AUDIT_INTERESTS, CONTACT_INFO } from "../../3d-web/glint fox website/src/data/agencyData"

type AgencyContactFormProps = {
  interest: string
  onInterestChange: (interest: string) => void
}

export default function AgencyContactForm({ interest, onInterestChange }: AgencyContactFormProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const name = String(values.get("name") ?? "")
    const email = String(values.get("email") ?? "")
    const brand = String(values.get("brand") ?? "")
    const message = String(values.get("message") ?? "")
    const subject = encodeURIComponent(`[GLINTFOX Inquiry] ${interest} - ${brand || name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBrand / Website: ${brand}\nPrimary interest: ${interest}\n\n${message}`
    )

    setSubmitted(true)
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative border-t border-white/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF6B1A]" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B1A]">
              Start a conversation
            </span>
          </div>
          <h2 className="font-display text-[clamp(2.6rem,5.5vw,4.65rem)] font-extrabold uppercase leading-[0.9] text-white">
            Ready to become <span className="text-gradient-catalyst">impossible to ignore?</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
            Tell us what you are building. Our team will follow up to discuss the right creative
            and growth strategy for your brand.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={CONTACT_INFO.phoneHref}
              className="glass-panel group flex items-start gap-4 rounded-lg p-5 transition-colors hover:border-[#00B4FF]/50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#00B4FF]/15 text-[#00B4FF]">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Direct line
                </span>
                <span className="mt-1 block text-base font-semibold text-white">{CONTACT_INFO.phone}</span>
              </span>
            </a>
            <div className="glass-panel flex items-start gap-4 rounded-lg p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFA41B]/15 text-[#FFA41B]">
                <MapPin className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Karachi studio
                </span>
                <span className="mt-1 block text-sm leading-snug text-white/90">{CONTACT_INFO.address}</span>
              </span>
            </div>
          </div>
        </div>

        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="glass-panel rounded-xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FFA41B]">
              Growth diagnostic
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
              Get your free audit
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="text-xs font-medium text-white/70">
              Full name *
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#FFA41B]"
                placeholder="Your name"
              />
            </label>
            <label className="text-xs font-medium text-white/70">
              Work email *
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#FFA41B]"
                placeholder="you@brand.com"
              />
            </label>
            <label className="text-xs font-medium text-white/70">
              Brand / website
              <input
                name="brand"
                type="text"
                autoComplete="organization"
                className="mt-2 w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#00B4FF]"
                placeholder="Your brand"
              />
            </label>
            <label className="text-xs font-medium text-white/70">
              Primary interest
              <select
                value={interest}
                onChange={(event) => onInterestChange(event.target.value)}
                className="mt-2 w-full rounded-md border border-white/15 bg-[#0b0c12] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#00B4FF]"
              >
                {AUDIT_INTERESTS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-medium text-white/70 sm:col-span-2">
              What are you launching or scaling?
              <textarea
                name="message"
                rows={4}
                className="mt-2 w-full resize-y rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#FF6B1A]"
                placeholder="Share your goals, timeline, or current challenge..."
              />
            </label>
          </div>

          <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <p aria-live="polite" className="text-xs leading-relaxed text-white/45">
              {submitted ? "Your email app should open with your inquiry ready to send." : "Your inquiry opens in your email app."}
            </p>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <span>Send inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}