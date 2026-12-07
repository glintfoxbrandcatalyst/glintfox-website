"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, ChartColumnBig, MapPin, Phone, Workflow } from "lucide-react"
import homeContent from "@/content/home.json"

const HIGHLIGHT_ICONS = [Workflow, ChartColumnBig]

const CONTACT_SECTION = homeContent.sections.contactForm
const FORM_FIELDS = CONTACT_SECTION.form.fields
const NAME_FIELD = FORM_FIELDS.find((f) => f.name === "name")
const EMAIL_FIELD = FORM_FIELDS.find((f) => f.name === "email")
const BRAND_FIELD = FORM_FIELDS.find((f) => f.name === "brand")
const INTEREST_FIELD = FORM_FIELDS.find((f) => f.name === "interest")
const MESSAGE_FIELD = FORM_FIELDS.find((f) => f.name === "message")
const AUDIT_INTERESTS = INTEREST_FIELD?.options ?? []

const CONTACT_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export type ContactBannerProps = {
  interest?: string
  onInterestChange?: (interest: string) => void
}

export function ContactBanner({ interest: controlledInterest, onInterestChange }: ContactBannerProps = {}) {
  const [internalInterest, setInternalInterest] = useState(AUDIT_INTERESTS[0] ?? "")
  const [submitted, setSubmitted] = useState(false)

  const interest = controlledInterest ?? internalInterest
  const handleInterestChange = (value: string) => {
    setInternalInterest(value)
    onInterestChange?.(value)
  }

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
    window.location.href = `mailto:${CONTACT_SECTION.contactDetails.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="agency-home relative border-t border-white/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF6B1A]" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B1A]">
              {CONTACT_SECTION.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-[clamp(2.6rem,5.5vw,4.65rem)] font-extrabold uppercase leading-[0.9] text-white">
            {CONTACT_SECTION.heading.prefix}{" "}
            <span className="text-gradient-catalyst">{CONTACT_SECTION.heading.highlight}</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
            {CONTACT_SECTION.description}
          </p>

          {CONTACT_SECTION.highlights && CONTACT_SECTION.highlights.length > 0 && (
            <div className="mt-6 flex flex-col gap-3">
              {CONTACT_SECTION.highlights.map((text, idx) => {
                const IconComp = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length]
                return (
                  <div key={text} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFA41B]/30 bg-[#FFA41B]/15 text-[#FFA41B]">
                      <IconComp className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                      {text}
                    </span>
                  </div>
                )
              })}
            </div>
          )}

          <div className="mt-8 space-y-4">
            <a
              href={CONTACT_SECTION.contactDetails.phone.href}
              className="glass-panel group flex items-start gap-4 rounded-lg p-5 transition-colors hover:border-[#00B4FF]/50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#00B4FF]/15 text-[#00B4FF]">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  {CONTACT_SECTION.contactDetails.phone.label}
                </span>
                <span className="mt-1 block text-base font-semibold text-white">
                  {CONTACT_SECTION.contactDetails.phone.value}
                </span>
              </span>
            </a>
            <div className="glass-panel flex items-start gap-4 rounded-lg p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFA41B]/15 text-[#FFA41B]">
                <MapPin className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  {CONTACT_SECTION.contactDetails.studio.label}
                </span>
                <span className="mt-1 block text-sm leading-snug text-white/90">
                  {CONTACT_SECTION.contactDetails.studio.value}
                </span>
              </span>
            </div>
          </div>
        </div>

        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/50 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl sm:p-8 lg:col-span-7"
        >
          {/* Ambient glass refraction glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(62% 72% at 6% 96%, rgba(237, 161, 0, 0.16) 0%, transparent 68%), radial-gradient(56% 68% at 94% 6%, rgba(58, 130, 164, 0.18) 0%, transparent 68%)",
            }}
          />

          {/* Tactile monochrome film grain / noise overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.3] mix-blend-overlay"
            style={{
              backgroundImage: CONTACT_GRAIN_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "175px 175px",
              filter: "contrast(165%) brightness(105%)",
            }}
          />

          {/* Top glass specular highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          <div className="relative z-10">
            <div className="mb-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FFA41B]">
                {CONTACT_SECTION.form.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                {CONTACT_SECTION.form.heading}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-medium text-white/70">
                {NAME_FIELD?.label ?? "Your Name *"}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required={NAME_FIELD?.required ?? true}
                  className="mt-2 w-full rounded-md border border-white/15 bg-black/30 px-4 py-3 text-sm text-white backdrop-blur-md outline-none transition-colors placeholder:text-white/30 focus:border-[#FFA41B]"
                  placeholder={NAME_FIELD?.placeholder ?? "Enter your name"}
                />
              </label>
              <label className="text-xs font-medium text-white/70">
                {EMAIL_FIELD?.label ?? "Work Email *"}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required={EMAIL_FIELD?.required ?? true}
                  className="mt-2 w-full rounded-md border border-white/15 bg-black/30 px-4 py-3 text-sm text-white backdrop-blur-md outline-none transition-colors placeholder:text-white/30 focus:border-[#FFA41B]"
                  placeholder={EMAIL_FIELD?.placeholder ?? "you@company.com"}
                />
              </label>
              <label className="text-xs font-medium text-white/70">
                {BRAND_FIELD?.label ?? "Brand / Website"}
                <input
                  name="brand"
                  type="text"
                  autoComplete="organization"
                  className="mt-2 w-full rounded-md border border-white/15 bg-black/30 px-4 py-3 text-sm text-white backdrop-blur-md outline-none transition-colors placeholder:text-white/30 focus:border-[#3A82A4]"
                  placeholder={BRAND_FIELD?.placeholder ?? "Your brand"}
                />
              </label>
              <label className="text-xs font-medium text-white/70">
                {INTEREST_FIELD?.label ?? "Primary Interest"}
                <select
                  value={interest}
                  onChange={(event) => handleInterestChange(event.target.value)}
                  className="mt-2 w-full rounded-md border border-white/15 bg-[#0b0c12]/90 px-4 py-3 text-sm text-white backdrop-blur-md outline-none transition-colors focus:border-[#3A82A4]"
                >
                  {AUDIT_INTERESTS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-medium text-white/70 sm:col-span-2">
                {MESSAGE_FIELD?.label ?? "Message"}
                <textarea
                  name="message"
                  rows={4}
                  className="mt-2 w-full resize-y rounded-md border border-white/15 bg-black/30 px-4 py-3 text-sm text-white backdrop-blur-md outline-none transition-colors placeholder:text-white/30 focus:border-[#FF6B1A]"
                  placeholder={MESSAGE_FIELD?.placeholder ?? "Tell us about your project..."}
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <p aria-live="polite" className="text-xs leading-relaxed text-white/45">
                {submitted ? CONTACT_SECTION.form.submittedNote : CONTACT_SECTION.form.helperNote}
              </p>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.02] sm:w-auto"
              >
                <span>{CONTACT_SECTION.form.submitLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default ContactBanner
