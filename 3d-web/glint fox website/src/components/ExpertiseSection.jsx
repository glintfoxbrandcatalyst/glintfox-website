import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EXPERTISE_COLUMNS } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'Area of expertise • Services',
  'Area of expertise • Services',
  'Area of expertise • Services',
  'Area of expertise • Services',
];

export default function ExpertiseSection({ onOpenAudit }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.expertise-col',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="expertise" ref={sectionRef} className="relative z-10 overflow-hidden py-24 sm:py-32">
      {/* Kinetic Marquee Heading */}
      <div className="marquee-group mb-14 border-y border-white/10 bg-white/[0.015] py-5">
        <div className="flex w-max animate-marquee-slow items-center whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, index) => (
            <div key={index} className="flex items-center">
              <span className="px-7 font-display text-[clamp(2.5rem,5.8vw,5rem)] font-extrabold uppercase tracking-[0.015em] text-white/95">
                {text}
              </span>
              <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-[#FFA41B] to-[#00B4FF] shadow-[0_0_16px_#00B4FF]" />
            </div>
          ))}
        </div>
      </div>

      {/* 4-Column Services Grid + Right Space for Glowing 3D Particle Growth Catalyst */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9 xl:col-span-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FFA41B]">
                  05 // FULL-STACK CAPABILITIES
                </p>
                <p className="mt-2 max-w-xl text-sm text-white/65">
                  Seven core disciplines united across Strategy, Creative, Tech, and
                  Production.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAudit('Social & Branding')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FFA41B] hover:text-[#FFA41B]"
              >
                <span>Request Capabilities Deck</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EXPERTISE_COLUMNS.map((col) => (
                <div
                  key={col.pillar}
                  className="expertise-col glass-panel flex h-full min-w-0 flex-col justify-between rounded-2xl p-5"
                >
                  <div className="min-w-0">
                    <div className="mb-5 border-b border-white/10 pb-4">
                      <span
                        className="block font-mono text-[10px] font-medium uppercase tracking-[0.16em]"
                        style={{ color: col.accent }}
                      >
                        {col.tag}
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                        {col.pillar}
                      </h3>
                    </div>

                    <ul className="space-y-5">
                      {col.services.map((service) => (
                        <li key={service.name} className="group">
                          <h4 className="font-heading text-sm font-semibold leading-snug text-white transition-colors group-hover:text-[#FFA41B]">
                            {service.name}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                            {service.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                    <span>{col.services.length} Pillars</span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: col.accent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Negative Space for 3D Particle Planet/Sphere */}
          <div className="hidden min-h-[380px] lg:col-span-3 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
