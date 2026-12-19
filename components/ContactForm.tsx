"use client"

import { useActionState, useEffect, useRef } from "react"
import { ArrowUpRight, Loader2 } from "lucide-react"
import homeContent from "@/content/home.json"
import { submitContactForm, type ContactActionState } from "@/app/actions/contact"

const CONTACT_FORM = homeContent.sections.contactForm.form
const FORM_FIELDS = CONTACT_FORM.fields
const NAME_FIELD = FORM_FIELDS.find((f) => f.name === "name")
const EMAIL_FIELD = FORM_FIELDS.find((f) => f.name === "email")
const BRAND_FIELD = FORM_FIELDS.find((f) => f.name === "brand")
const INTEREST_FIELD = FORM_FIELDS.find((f) => f.name === "interest")
const MESSAGE_FIELD = FORM_FIELDS.find((f) => f.name === "message")
const AUDIT_INTERESTS = INTEREST_FIELD?.options ?? []

const CONTACT_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const INITIAL_STATE: ContactActionState = {
  status: "idle",
  message: "",
  submissionId: 0,
}

export function ContactForm({
  defaultInterest,
  headingAs = "h3",
}: {
  defaultInterest?: string
  headingAs?: "h2" | "h3"
} = {}) {
  const HeadingTag = headingAs
  const [state, formAction, isPending] = useActionState(submitContactForm, INITIAL_STATE)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === "success" && state.submissionId > 0) {
      formRef.current?.reset()
    }
  }, [state.status, state.submissionId])

  return (
    <form
      ref={formRef}
      id="contact-form"
      action={formAction}
      className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/50 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] md:backdrop-blur-xl sm:p-8 lg:col-span-7"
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
            {CONTACT_FORM.eyebrow}
          </p>
          <HeadingTag className="mt-2 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
            {CONTACT_FORM.heading}
          </HeadingTag>
        </div>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-white/80">
            {NAME_FIELD?.label ?? "Your Name *"}
            <input
              name="name"
              type="text"
              autoComplete="name"
              required={NAME_FIELD?.required ?? true}
              className="mt-2 w-full rounded-md border border-white/15 bg-[#0b0c12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#FFA41B]"
              placeholder={NAME_FIELD?.placeholder ?? "Enter your name"}
            />
          </label>
          <label className="text-sm font-medium text-white/80">
            {EMAIL_FIELD?.label ?? "Work Email *"}
            <input
              name="email"
              type="email"
              autoComplete="email"
              required={EMAIL_FIELD?.required ?? true}
              className="mt-2 w-full rounded-md border border-white/15 bg-[#0b0c12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#FFA41B]"
              placeholder={EMAIL_FIELD?.placeholder ?? "you@company.com"}
            />
          </label>
          <label className="text-sm font-medium text-white/80">
            {BRAND_FIELD?.label ?? "Brand / Website"}
            <input
              name="brand"
              type="text"
              autoComplete="organization"
              className="mt-2 w-full rounded-md border border-white/15 bg-[#0b0c12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#3A82A4]"
              placeholder={BRAND_FIELD?.placeholder ?? "Your brand"}
            />
          </label>
          <label className="text-sm font-medium text-white/80">
            {INTEREST_FIELD?.label ?? "Primary Interest"}
            <select
              name="interest"
              defaultValue={defaultInterest ?? AUDIT_INTERESTS[0] ?? ""}
              className="mt-2 w-full rounded-md border border-white/15 bg-[#0b0c12] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#3A82A4]"
            >
              {AUDIT_INTERESTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-white/80 sm:col-span-2">
            {MESSAGE_FIELD?.label ?? "Message"}
            <textarea
              name="message"
              rows={4}
              className="mt-2 w-full resize-y rounded-md border border-white/15 bg-[#0b0c12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#FF6B1A]"
              placeholder={MESSAGE_FIELD?.placeholder ?? "Tell us about your project..."}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <p
            aria-live="polite"
            className={`text-xs leading-relaxed ${
              !isPending && state.status === "success"
                ? "text-emerald-400"
                : !isPending && state.status === "error"
                  ? "text-rose-400"
                  : "text-white/45"
            }`}
          >
            {isPending
              ? "Sending your inquiry..."
              : state.status === "success" || state.status === "error"
                ? state.message
                : CONTACT_FORM.helperNote}
          </p>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:scale-100 sm:w-auto"
          >
            <span>{isPending ? "Sending..." : CONTACT_FORM.submitLabel}</span>
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowUpRight className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
