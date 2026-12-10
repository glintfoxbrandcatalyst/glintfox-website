import React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { WEB_MOBILE_TOKENS } from "./web-mobile/tokens"
import {
  FAQ_ITEMS,
  MOBILE_CAPABILITIES,
  PROCESS_STEPS,
  SELECTED_WORK,
  TOOL_GROUPS,
  WEB_CAPABILITIES,
} from "./web-mobile/content"
import { ScrollLine } from "./web-mobile/ScrollLine"
import { HeroInteractiveShell } from "./web-mobile/HeroInteractiveShell"
import { LazyLiveMobileFrame, LazyLiveWebFrame } from "./web-mobile/LazyFrames"
import { FaqAccordion } from "./web-mobile/FaqAccordion"

export default function WebDevelopmentPage() {
  const isProduction = process.env.NODE_ENV === "production"
  const visibleWork = isProduction
    ? SELECTED_WORK.filter((project) => !project.isPlaceholder)
    : SELECTED_WORK
  const visibleFaqs = isProduction
    ? FAQ_ITEMS.filter((item) => !item.isPlaceholder)
    : FAQ_ITEMS

  const workAnchor = visibleWork.length > 0 ? "#selected-work" : "#what-we-build"

  return (
    <div
      style={WEB_MOBILE_TOKENS}
      className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-background font-display text-foreground selection:bg-[var(--wm-blue)]/35 selection:text-foreground"
    >
      <main
        data-scroll-line-root
        data-no-scroll-parallax
        className="relative flex-grow overflow-x-clip"
      >
        {/* Signature continuous blue SVG line behind all content */}
        <ScrollLine />

        {/* SECTION 1 — HERO */}
        <HeroInteractiveShell>
          <div
            data-line-avoid="hero-content"
            className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-start rounded-2xl border border-transparent p-3 text-left transition-colors duration-300 group-data-[hero-mode=wireframe]/hero:border-dashed group-data-[hero-mode=wireframe]/hero:border-[var(--wm-blue)]/45 md:items-center md:p-6 md:text-center lg:max-w-3xl"
          >
            <p className="mb-6 rounded-full border border-transparent px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--wm-blue-light)] transition-colors duration-300 group-data-[hero-mode=wireframe]/hero:border-dashed group-data-[hero-mode=wireframe]/hero:border-[var(--wm-blue)]/60">
              Web &amp; Mobile Development
            </p>

            <h1
              id="web-mobile-hero-heading"
              className="font-display normal-case font-semibold leading-[1.08] tracking-[-0.03em] text-foreground text-[clamp(2.1rem,5.6vw,4.65rem)] transition-colors duration-300 group-data-[hero-mode=wireframe]/hero:text-[var(--wm-blue-light)]/18 group-data-[hero-mode=wireframe]/hero:[-webkit-text-stroke:1.15px_var(--wm-blue-light)]"
            >
              We build websites and apps people{" "}
              <span className="inline-block rounded-2xl border border-[var(--wm-blue)]/40 bg-[var(--wm-blue)]/20 px-3 py-0.5 text-[var(--wm-blue-light)] transition-colors duration-300 group-data-[hero-mode=wireframe]/hero:border-dashed group-data-[hero-mode=wireframe]/hero:border-[var(--wm-blue-light)]/80 group-data-[hero-mode=wireframe]/hero:bg-transparent group-data-[hero-mode=wireframe]/hero:text-[var(--wm-blue-light)]/20 md:px-4">
                enjoy
              </span>{" "}
              using.
            </h1>

            <p className="mt-7 max-w-xl rounded-lg border border-transparent px-3 py-1.5 text-base leading-relaxed text-foreground-secondary transition-colors duration-300 group-data-[hero-mode=wireframe]/hero:border-dashed group-data-[hero-mode=wireframe]/hero:border-[var(--wm-blue)]/40 group-data-[hero-mode=wireframe]/hero:text-[var(--wm-blue-light)]/85 md:text-lg">
              Websites, web applications, and iOS and Android apps crafted to feel
              clear, fast, and dependable from the first tap.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 md:justify-center md:gap-6">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-transparent bg-[var(--wm-blue)] px-7 py-3 text-base font-semibold text-[#050507] transition-colors duration-200 hover:bg-[var(--wm-blue-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)] group-data-[hero-mode=wireframe]/hero:border-dashed group-data-[hero-mode=wireframe]/hero:border-[var(--wm-blue-light)] group-data-[hero-mode=wireframe]/hero:bg-transparent group-data-[hero-mode=wireframe]/hero:text-[var(--wm-blue-light)] group-data-[hero-mode=wireframe]/hero:hover:bg-[var(--wm-blue)]/15"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={workAnchor}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-base font-medium text-foreground-secondary underline decoration-[var(--wm-blue)]/60 underline-offset-8 transition-colors duration-200 hover:text-foreground hover:decoration-[var(--wm-blue-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)] group-data-[hero-mode=wireframe]/hero:border-dashed group-data-[hero-mode=wireframe]/hero:border-[var(--wm-blue)]/50 group-data-[hero-mode=wireframe]/hero:text-[var(--wm-blue-light)] group-data-[hero-mode=wireframe]/hero:no-underline"
              >
                <span>See our work</span>
                <ArrowRight className="h-4 w-4 text-[var(--wm-blue-light)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </HeroInteractiveShell>

        {/* SECTION 2 — WHAT WE BUILD (Two asymmetric editorial panels) */}
        <section
          id="what-we-build"
          aria-labelledby="what-we-build-heading"
          className="relative z-10 py-20 pl-12 pr-5 md:py-28 md:pl-20 md:pr-12 lg:px-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-muted">
                What we build
              </p>
              <h2
                id="what-we-build-heading"
                className="mt-3 font-display normal-case text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground"
              >
                Built for browsers and pockets, with the same care.
              </h2>
            </div>

            <div className="mt-14 space-y-10 md:mt-16 md:space-y-14">
              {/* Panel 1: WEB (Landscape editorial split, amber accent) */}
              <article className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-[#0b0d13] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-11">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[var(--wm-amber)]"
                    />
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--wm-amber)]">
                      01 / Web
                    </span>
                  </div>

                  <h3 className="mt-4 font-display normal-case text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                    Web
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-foreground-secondary">
                    Fast, responsive sites and browser software designed to load
                    quickly and stay easy to manage as you grow.
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {WEB_CAPABILITIES.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm font-medium text-foreground sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--wm-amber)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7">
                  <LazyLiveWebFrame />
                </div>
              </article>

              {/* Panel 2: MOBILE (Offset portrait-led editorial split, violet accent) */}
              <article className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-[#0b0d13] p-6 sm:p-8 lg:ml-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-11">
                <div className="order-2 lg:order-1 lg:col-span-5">
                  <LazyLiveMobileFrame />
                </div>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[var(--wm-violet)]"
                    />
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--wm-violet-light)]">
                      02 / Mobile
                    </span>
                  </div>

                  <h3 className="mt-4 font-display normal-case text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                    Mobile
                  </h3>

                  <p className="mt-3 max-w-lg text-base leading-relaxed text-foreground-secondary">
                    Thoughtful mobile products for iOS and Android, backed by
                    clean APIs so data stays reliable on every connection.
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {MOBILE_CAPABILITIES.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm font-medium text-foreground sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--wm-violet)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 3 — HOW WE WORK (4 steps placed along the blue line) */}
        <section
          id="how-we-work"
          aria-labelledby="how-we-work-heading"
          className="relative z-10 py-20 pl-12 pr-5 md:py-28 md:pl-20 md:pr-12 lg:px-24"
        >
          <div className="mx-auto max-w-5xl">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-muted">
                How we work
              </p>
              <h2
                id="how-we-work-heading"
                className="mt-3 font-display normal-case text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground"
              >
                One clear path from idea to launch.
              </h2>
            </div>

            <div className="relative mt-14 md:mt-16">
              {/* Dedicated vertical spine anchor for the continuous blue line on >= 768px */}
              <div
                aria-hidden="true"
                data-line-rail="how-we-work"
                className="pointer-events-none absolute top-4 bottom-4 left-3 hidden w-px md:block"
              />

              <ol className="space-y-10 md:space-y-12">
                {PROCESS_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="relative flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8 md:pl-12"
                  >
                    {/* Coloured node aligned right on the blue line rail on md+ */}
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: step.accentDarkVar,
                        borderColor: step.accentVar,
                      }}
                      className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.75px] md:absolute md:top-1.5 md:left-0 md:flex"
                    >
                      <span
                        style={{ backgroundColor: step.accentVar }}
                        className="h-2 w-2 rounded-full"
                      />
                    </span>

                    <div className="flex items-baseline gap-3 md:w-48 md:shrink-0">
                      <span
                        style={{ color: step.accentVar }}
                        className="text-xs font-semibold tracking-[0.14em]"
                      >
                        {step.number}
                      </span>
                      <h3 className="font-display normal-case text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-2xl">
                        {step.title}
                      </h3>
                    </div>

                    <p className="max-w-xl text-base leading-relaxed text-foreground-secondary">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* SECTION 4 — SELECTED WORK (Uneven 3-project layout; hidden in production until placeholders are filled) */}
        {visibleWork.length > 0 && (
          <section
            id="selected-work"
            aria-labelledby="selected-work-heading"
            className="relative z-10 py-20 pl-12 pr-5 md:py-28 md:pl-20 md:pr-12 lg:px-24"
          >
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-xl">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-muted">
                    Selected work
                  </p>
                  <h2
                    id="selected-work-heading"
                    className="mt-3 font-display normal-case text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground"
                  >
                    Recent projects.
                  </h2>
                </div>

                {!isProduction && (
                  <p className="text-xs text-foreground-muted">
                    Placeholder cards are hidden automatically in production builds.
                  </p>
                )}
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12">
                {visibleWork.map((project, index) => {
                  const isLead = index === 0
                  const gridClass = isLead
                    ? "md:col-span-12"
                    : index === 1
                      ? "md:col-span-7"
                      : "md:col-span-5 md:mt-10"

                  return (
                    <article
                      key={project.id}
                      className={`flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0b0d13] p-6 sm:p-8 ${gridClass}`}
                    >
                      <div>
                        {/* Placeholder visual frame */}
                        <div
                          className={`flex w-full items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#07090e] px-4 text-center text-xs text-foreground-muted ${
                            isLead ? "h-56 sm:h-64" : "h-44 sm:h-48"
                          }`}
                        >
                          [PLACEHOLDER: Project screenshot or cover visual]
                        </div>

                        <div className="mt-6 flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: project.accentVar }}
                            className="h-2 w-2 rounded-full"
                          />
                          <span className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-muted">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display normal-case text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-foreground-secondary sm:text-base">
                          {project.summary}
                        </p>
                      </div>

                      <p className="mt-6 text-xs text-foreground-muted">
                        Link: {project.href}
                      </p>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 5 — TOOLS (Quiet typographic list, no logo wall) */}
        <section
          id="tools"
          aria-labelledby="tools-heading"
          className="relative z-10 py-20 pl-12 pr-5 md:py-28 md:pl-20 md:pr-12 lg:px-24"
        >
          <div className="mx-auto max-w-5xl">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-muted">
                Tools we use
              </p>
              <h2
                id="tools-heading"
                className="mt-3 font-display normal-case text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground"
              >
                Chosen for speed and long-term maintainability.
              </h2>
            </div>

            <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10 md:mt-14">
              {TOOL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <h3 className="font-display normal-case text-xs font-medium uppercase tracking-[0.16em] text-foreground-muted sm:col-span-4">
                    {group.label}
                  </h3>
                  <p className="text-base leading-relaxed text-foreground sm:col-span-8">
                    {group.items.join("  ·  ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — FAQ (Hidden in production while answers remain placeholders) */}
        {visibleFaqs.length > 0 && (
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="relative z-10 py-20 pl-12 pr-5 md:py-28 md:pl-20 md:pr-12 lg:px-24"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-muted">
                    Questions
                  </p>
                  <h2
                    id="faq-heading"
                    className="mt-3 font-display normal-case text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground"
                  >
                    Common questions.
                  </h2>
                </div>

                {!isProduction && (
                  <p className="text-xs text-foreground-muted">
                    Unanswered FAQs are hidden automatically in production builds.
                  </p>
                )}
              </div>

              <div className="mt-10 md:mt-12">
                <FaqAccordion items={visibleFaqs} />
              </div>
            </div>
          </section>
        )}

        {/* SECTION 7 — CLOSING CTA (The blue line ends by looping around the button) */}
        <section
          aria-labelledby="closing-cta-heading"
          className="relative z-10 py-28 pl-12 pr-5 md:py-36 md:pl-20 md:pr-12 lg:px-24"
        >
          <div className="mx-auto flex max-w-2xl flex-col items-start text-left md:items-center md:text-center">
            <h2
              id="closing-cta-heading"
              className="font-display normal-case text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-foreground"
            >
              Have a website or app in mind?
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-foreground-secondary md:text-lg">
              Tell us what you are planning. We will reply with clear next steps
              and honest advice.
            </p>

            <div className="mt-12">
              <Link
                href="/contact"
                data-line-cta="closing-button"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--wm-blue)] px-8 py-3.5 text-base font-semibold text-[#050507] transition-colors duration-200 hover:bg-[var(--wm-blue-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wm-blue-light)]"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
