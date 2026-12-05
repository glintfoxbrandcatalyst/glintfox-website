import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Quote } from 'lucide-react';
import {
  CLIENT_BRANDS,
  CLIENT_PORTFOLIO_LOGOS,
  CLIENT_TESTIMONIALS,
} from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

function ClientLogoBadge({ client }) {
  if (client.logo) {
    return (
      <div
        className={`flex h-16 w-full items-center justify-center rounded-xl px-3 ${
          client.lightStage ? 'bg-white/95' : 'bg-white/[0.03]'
        }`}
      >
        <img
          src={client.logo}
          alt={client.name}
          className="max-h-12 w-auto max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="flex h-16 w-full items-center justify-center gap-3 rounded-xl bg-white/[0.03] px-3">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 font-mono text-xs font-semibold tracking-wider text-white"
        style={{
          boxShadow: `inset 0 0 18px ${client.accent}24`,
          borderColor: `${client.accent}55`,
        }}
      >
        {client.monogram}
      </span>
      <span
        className={`truncate text-white transition-colors group-hover:text-[#FFA41B] ${
          client.wordmarkStyle === 'serif'
            ? 'font-serif text-xl italic tracking-normal'
            : client.wordmarkStyle === 'minimal'
              ? 'font-heading text-xs font-semibold uppercase tracking-[0.28em]'
              : 'font-display text-xl font-bold uppercase tracking-[0.06em]'
        }`}
      >
        {client.name}
      </span>
    </div>
  );
}

export default function ClientsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="clients" ref={sectionRef} className="relative z-10 overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FFA41B]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FFA41B]">
                06 // CLIENT VOICES &amp; TRUSTED BRANDS
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em] text-white">
              TRUSTED BY <span className="text-gradient-catalyst">AMBITIOUS FOUNDERS.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-right">
            Leaders across hospitality, fine dining, luxury interiors, audio hardware, and
            SaaS rely on GLINTFOX to turn brand motion into measurable momentum.
          </p>
        </div>

        {/* Client Testimonials Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CLIENT_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="testimonial-card glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <Quote className="mb-4 h-6 w-6 opacity-80" style={{ color: item.accent }} />
                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <cite className="block font-heading text-sm font-bold not-italic text-white">
                    {item.name}
                  </cite>
                  <span className="text-xs text-white/55">{item.role}</span>
                </div>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: item.accent,
                    boxShadow: `0 0 10px ${item.accent}`,
                  }}
                />
              </footer>
            </blockquote>
          ))}
        </div>

        {/* 11 Featured Client Brand Logos Roster */}
        <div className="mt-20">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#00B4FF]">
                Featured Client Roster
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
                Brands We&apos;ve Scaled
              </h3>
            </div>
            <p className="text-xs text-white/55">
              Tap any brand to view their live social presence
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CLIENT_PORTFOLIO_LOGOS.map((client) => (
              <a
                key={client.id}
                href={client.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex flex-col justify-between rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5"
              >
                <ClientLogoBadge client={client} />

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                  <div className="min-w-0">
                    <span className="block truncate font-heading text-xs font-semibold text-white">
                      {client.name}
                    </span>
                    <span className="block truncate font-mono text-[10px] text-white/45">
                      {client.sector}
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFA41B]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Infinite Client Brands Marquee */}
      <div className="mt-16 border-y border-white/10 bg-black/35 py-7 backdrop-blur-md">
        <div className="mx-auto mb-4 max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-white/40">
            Trusted Partner Ecosystem
          </p>
        </div>

        <div className="marquee-group overflow-hidden">
          <div className="flex w-max animate-marquee-fast items-center whitespace-nowrap">
            {[...CLIENT_BRANDS, ...CLIENT_BRANDS].map((brand, idx) => (
              <div key={`${brand}-${idx}`} className="flex items-center">
                <span className="px-7 font-display text-2xl font-bold uppercase tracking-[0.08em] text-white/55 transition-colors hover:text-[#FFA41B] sm:px-9 sm:text-3xl">
                  {brand}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
