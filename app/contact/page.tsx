import type { Metadata } from "next"
import React from "react"
import { ContactBanner } from "@/components/ContactBanner"
import { Badge } from "@/components/ui/badge"
import { MapPin, Mail, Phone } from "lucide-react"
import contactContent from "@/content/contact.json"

export const metadata: Metadata = {
  title: "Contact Us",
  description: contactContent.metadata.description,
  alternates: {
    canonical: "/contact",
  },
}

const HQ = contactContent.sections.headquarters

const DETAIL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  location: MapPin,
  email: Mail,
  phone: Phone,
}

export default function ContactPage() {
  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col bg-background text-foreground selection:bg-brand-accent/30 selection:text-foreground overflow-x-clip">
      {/* Main Sections */}
      <main className="flex-grow pt-24 md:pt-32">
        {/* Dark Mode Contact Form */}
        <ContactBanner headingAs="h1" />

        {/* Embedded Map Section */}
        <section className="relative w-full pb-20 md:pb-28 bg-background text-foreground px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(28% 45% at 10% 55%, rgba(237, 161, 0, 0.1) 0%, rgba(237, 161, 0, 0.03) 45%, transparent 75%)",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Office Details */}
            <div className="col-span-1 lg:col-span-5 flex flex-col items-start">
              <Badge variant="outline" className="mb-6 font-mono tracking-widest text-[10px] uppercase">
                {HQ.badge}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-black uppercase text-foreground tracking-tight leading-none font-anton mb-8">
                {HQ.heading}
              </h2>

              <div className="flex flex-col gap-4 w-full">
                {HQ.details.map((detail) => {
                  const IconComponent = DETAIL_ICONS[detail.type] ?? MapPin
                  return (
                    <div
                      key={detail.label}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-surface/90 border border-border hover:border-accent-hover/50 hover:bg-surface-hover transition-all duration-300 group shadow-sm"
                    >
                      <div className="w-12 h-12 rounded-xl bg-surface-glass border border-border flex items-center justify-center text-brand-accent shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground-muted mb-1">
                          {detail.label}
                        </h3>
                        {detail.href ? (
                          <a
                            href={detail.href}
                            className="text-sm font-medium text-foreground hover:text-accent-hover transition-colors"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium leading-relaxed text-foreground">
                            {detail.value}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Google Maps Iframe */}
            <div className="col-span-1 lg:col-span-7 w-full">
              <div className="relative w-full rounded-3xl overflow-hidden border border-border bg-surface shadow-2xl aspect-[16/10] md:aspect-[16/9]">
                <iframe
                  title="GlintFox Brand Catalyst Location Map"
                  src={HQ.mapEmbedUrl}
                  className="absolute inset-0 w-full h-full border-0  invert-[0.9] contrast-[0.92] transition-opacity duration-300 hover:opacity-95"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
