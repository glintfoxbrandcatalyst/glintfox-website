import { ChartColumnBig, MapPin, Phone, Workflow } from "lucide-react"
import homeContent from "@/content/home.json"
import { ContactForm } from "@/components/ContactForm"

const HIGHLIGHT_ICONS = [Workflow, ChartColumnBig]
const CONTACT_SECTION = homeContent.sections.contactForm

export type ContactBannerProps = {
  defaultInterest?: string
  headingAs?: "h1" | "h2"
}

export function ContactBanner({ defaultInterest, headingAs = "h2" }: ContactBannerProps = {}) {
  const HeadingTag = headingAs
  const formHeadingTag = headingAs === "h1" ? "h2" : "h3"

  return (
    <section id="contact" className="agency-home relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF6B1A]" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B1A]">
              {CONTACT_SECTION.eyebrow}
            </span>
          </div>
          <HeadingTag className="font-display text-[clamp(2.6rem,5.5vw,4.65rem)] font-extrabold uppercase leading-[0.9]">
            <span className="text-grain-white">{CONTACT_SECTION.heading.prefix}</span>{" "}
            <span className="text-gradient-catalyst">{CONTACT_SECTION.heading.highlight}</span>
          </HeadingTag>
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

        <ContactForm defaultInterest={defaultInterest} headingAs={formHeadingTag} />
      </div>
    </section>
  )
}

export default ContactBanner
