import React from "react"
import { Badge } from "@/components/ui/badge"
import { GrainHeading } from "@/components/ui/GrainHeading"
import {
  Cpu,
  Code2,
  Layers,
  Search,
  Sparkles,
  ChevronRight,
  ShoppingCart,
  Smartphone,
  WrenchIcon,
} from "lucide-react"
import webDevContent from "@/content/services/web-development.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemeServer"
import { WebDevIdeTerminal } from "./WebDevIdeTerminal"

const {
  hero: HERO,
  capabilities: CAPABILITIES,
  techStack: TECH_STACK_SECTION,
  lighthouseScores: LIGHTHOUSE,
  cta: CTA,
} = webDevContent.sections

const CYAN_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(110,194,232,0.82) 38%, rgba(58,130,164,0.95) 72%, rgba(255,255,255,0.22) 100%)"
const CYAN_BADGE_CLASS = "border-[#3A82A4]/60 bg-[#3A82A4]/20 text-[#6ec2e8]"

const PANEL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  perf: Cpu,
  sec: WrenchIcon,
  cms: Layers,
  "seo-opt": Search,
  ecommerce: ShoppingCart,
  mobile: Smartphone,
}

const PANELS = CAPABILITIES.panels.map((p) => ({
  id: p.id,
  title: p.title,
  icon: PANEL_ICONS[p.id] ?? Cpu,
  desc: p.description,
  code: `const ${p.id.replace(/[^a-zA-Z0-9]/g, "_")} = ${JSON.stringify(p.codePreview, null, 2)};`,
}))

export default function WebDevelopmentPage() {

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#3A82A4]/40 selection:text-white overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — TERMINAL IDE HERO */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-6 bg-background">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(48% 52% at 22% 35%, rgba(58, 130, 164, 0.22) 0%, transparent 72%), radial-gradient(45% 50% at 82% 70%, rgba(110, 194, 232, 0.14) 0%, transparent 72%)",
            }}
          />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <Badge variant="outline" className={`mb-6 font-mono tracking-widest text-[10px] uppercase ${CYAN_BADGE_CLASS}`}>
                {HERO.badge}
              </Badge>

              <GrainHeading
                as="h1"
                gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
                className="whitespace-normal px-0 py-0 font-display font-black uppercase text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.92] tracking-tight"
                style={{
                  backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)`,
                  backgroundSize: "110px 110px, 100% 100%",
                  backgroundBlendMode: "multiply, normal",
                }}
              >
                {HERO.headline.line1}
              </GrainHeading>

              <GrainHeading
                as="span"
                gradient={CYAN_GRADIENT}
                className="whitespace-normal px-0 py-0 font-display font-black uppercase text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.94] tracking-tight"
              >
                {HERO.headline.outlined}
              </GrainHeading>

              <p className="mt-6 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans font-medium max-w-lg">
                {HERO.description}
              </p>

              <div className="mt-8">
                <a
                  href="#tech-breakdown"
                  className="inline-flex items-center justify-center rounded-full bg-[#3A82A4] text-white border border-[#3A82A4] hover:bg-[#4c9ac0] font-bold px-8 py-4 transition-colors"
                >
                  {HERO.cta.label}
                </a>
              </div>
            </div>

            {/* Glassy Noisy IDE Mockup (Client Island) */}
            <div className="lg:col-span-6 w-full">
              <WebDevIdeTerminal
                filename={HERO.terminalPreview.windowTitle}
                payload={HERO.terminalPreview.payload}
              />
            </div>
          </div>
        </section>

        {/* SECTION 2 — STICKY CAPABILITIES BREAKDOWN */}
        <section className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32 flex flex-col gap-4">
              <Badge variant="outline" className={`w-max font-mono tracking-widest text-[10px] uppercase ${CYAN_BADGE_CLASS}`}>
                {CAPABILITIES.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={CYAN_GRADIENT}
                className="whitespace-normal px-0 text-[clamp(1.75rem,3.6vw,2.9rem)]"
              >
                {CAPABILITIES.heading}
              </GrainHeading>

              <div className="mt-6 flex flex-col gap-2">
                {PANELS.map((p) => {
                  const Icon = p.icon
                  return (
                    <a
                      key={p.id}
                      href={`#content-${p.id}`}
                      className="text-left py-3 px-4 rounded-2xl border border-transparent hover:bg-[#3A82A4]/15 hover:border-[#3A82A4]/45 text-white/65 hover:text-[#6ec2e8] transition-all text-xs font-bold tracking-wider uppercase font-sans flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {p.title}
                      </span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-8 pl-0 lg:pl-8">
              {PANELS.map((p) => {
                const Icon = p.icon
                return (
                  <div key={p.id} id={`content-${p.id}`} className="scroll-mt-32">
                    <GlassyNoiseCard accentHex="#3A82A4" className="p-8 md:p-10">
                      <div className="flex items-center gap-3.5 mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#6ec2e8]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-xl md:text-2xl font-black uppercase text-white">
                          {p.title}
                        </h3>
                      </div>
                      <p className="text-foreground-secondary text-sm md:text-base font-medium font-sans leading-relaxed mb-6">
                        {p.desc}
                      </p>
                      <div className="bg-black/55 rounded-2xl p-5 border border-white/10 font-mono text-[11px] md:text-xs text-[#7dd3fc]/90 whitespace-pre overflow-x-auto">
                        {p.code}
                      </div>
                    </GlassyNoiseCard>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3 — TECH STACK GLASSY GRID */}
        {/* <section id="tech-breakdown" className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${CYAN_BADGE_CLASS}`}>
                {TECH_STACK_SECTION.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={CYAN_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.75rem,4.4vw,3.5rem)]"
              >
                {TECH_STACK_SECTION.heading}
              </GrainHeading>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {TECH_STACK_SECTION.items.map((tech) => (
                <GlassyNoiseCard key={tech.name} accentHex="#3A82A4" className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-[#6ec2e8]" />
                    <h4 className="font-display font-black text-sm uppercase text-white">{tech.name}</h4>
                  </div>
                  <span className="text-[10px] font-mono text-white/50 font-bold uppercase tracking-wider">
                    {tech.type}
                  </span>
                </GlassyNoiseCard>
              ))}
            </div>
          </div>
        </section> */}

        {/* SECTION 4 — LIGHTHOUSE AUDIT SCORES */}
        {/* <section className="relative w-full py-16 bg-background px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {LIGHTHOUSE.items.map((item) => (
              <GlassyNoiseCard key={item.label} accentHex="#3A82A4" className="p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-18 h-18 rounded-full border-4 border-emerald-400/90 flex items-center justify-center text-emerald-400 font-anton text-2xl font-black">
                    {item.score}
                  </div>
                  <p className="mt-3 text-[10px] font-mono font-bold text-white/65 uppercase tracking-widest">
                    {item.label}
                  </p>
                </div>
              </GlassyNoiseCard>
            ))}
          </div>
        </section> */}

        {/* SECTION 5 — CTA */}
        <ServiceCtaSection
          heading={`${CTA.headline.line1} ${CTA.headline.outlined}`}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="58, 130, 164"
          gradient={CYAN_GRADIENT}
          badgeClassName={CYAN_BADGE_CLASS}
          buttonClassName="bg-[#3A82A4] text-white border-[#3A82A4] hover:bg-[#4c9ac0]"
          icon={<Code2 className="w-4 h-4" />}
        />
      </main>
    </div>
  )
}
