import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AGENCY_PILLARS } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

export default function AgencySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.agency-pillar-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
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
    <section
      id="agency"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen items-center py-24 sm:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left Column Reserved for 3D Particle Geometric Core / Satellite */}
        <div className="hidden min-h-[460px] lg:col-span-5 lg:block" aria-hidden="true" />

        {/* Right-Aligned Editorial Copy */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#00B4FF]" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#00B4FF]">
              03 // AGENCY
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em] text-white">
            PRECISION CRAFT MEETS{' '}
            <span className="text-gradient-catalyst">COMMERCIAL VELOCITY.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            From our studio in DHA Phase 6, Karachi, GLINTFOX operates as a unified
            creative-growth unit — bridging cinema-grade CGI and hard revenue accountability.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {AGENCY_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="agency-pillar-card glass-panel group flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#FFA41B]">
                      {pillar.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00B4FF] transition-transform group-hover:scale-150 group-hover:bg-[#D9267A]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
