import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers } from 'lucide-react';
import { FEATURED_CASES } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

export default function CasesSection({ onOpenAudit }) {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(FEATURED_CASES[0].id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="cases" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FF6B1A]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B1A]">
                04 // SOLUTIONS &amp; CASES
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.45rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em] text-white">
              ENGINEERED FOR <span className="text-gradient-catalyst">CATEGORY LEADERS.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-right">
            Selected flagship engagements across luxury hospitality, next-gen connectivity,
            and sustainable agribusiness.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FEATURED_CASES.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <article
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                data-cursor="interactive"
                className={`case-card glass-panel group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-500 sm:p-8 ${
                  isActive ? 'border-white/25 shadow-[0_24px_80px_rgba(0,0,0,0.65)]' : ''
                }`}
              >
                {/* Ambient top edge accent */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                  }}
                />

                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
                      <Layers className="h-3 w-3" style={{ color: item.accent }} />
                      Case 0{idx + 1}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: `0 0 14px ${item.accent}`,
                      }}
                    />
                  </div>

                  <p
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.16em]"
                    style={{ color: item.accent }}
                  >
                    {item.category}
                  </p>

                  <h3 className="mt-3 font-display text-[clamp(2rem,3vw,2.65rem)] font-extrabold uppercase leading-[0.95] tracking-[0.01em] text-white">
                    {item.brand}
                  </h3>

                  <p className="mt-3 font-serif text-lg italic leading-snug text-white/95">
                    &ldquo;{item.headline}&rdquo;
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-white/65">{item.summary}</p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="mb-5 flex flex-wrap gap-2">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/75"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAudit('Full Digital Scaling')}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#F59E0B]"
                  >
                    <span>Build Similar System</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
