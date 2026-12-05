import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function HeroSection({ onOpenAudit, onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.12,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen items-center pt-24 pb-16 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left-Aligned Bold Editorial Column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
            <img
              src="/glintfox-mark.png"
              alt=""
              className="h-5 w-auto object-contain drop-shadow-[0_0_8px_rgba(255,164,27,0.45)]"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/85">
              Karachi, Pakistan • 3D Brand Motion &amp; Growth
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(3.35rem,7.8vw,6.85rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.015em] text-white">
            CATALYZE <br />
            <span className="text-gradient-catalyst">THE FUTURE.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-[17px]">
            We fuse 3D brand motion, cinematic storytelling, bespoke digital experiences,
            and aggressive growth strategy to propel ambitious brands.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_32px_rgba(255,107,26,0.38)] transition-all hover:scale-[1.02] hover:shadow-[0_0_44px_rgba(255,164,27,0.5)]"
            >
              <span>Get Your Free Audit</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="#cases"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#cases');
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#00B4FF]/35 bg-[#00B4FF]/[0.06] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white/95 backdrop-blur-md transition-colors hover:border-[#00B4FF] hover:bg-[#00B4FF]/15"
            >
              <span>Explore Cases</span>
              <ArrowDownRight className="h-4 w-4 text-[#00B4FF] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="hero-stagger mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.14em] text-white/50 sm:grid-cols-3">
            <div>
              <span className="block font-display text-2xl font-bold tracking-wide text-white">
                9,600+
              </span>
              <span className="font-mono text-[10px]">Real-Time WebGL Particles</span>
            </div>
            <div className="sm:border-l sm:border-white/10 sm:pl-6">
              <span className="block font-display text-2xl font-bold tracking-wide text-[#FFA41B]">
                7 Core
              </span>
              <span className="font-mono text-[10px]">Motion &amp; Growth Disciplines</span>
            </div>
            <div className="col-span-2 sm:col-span-1 sm:border-l sm:border-white/10 sm:pl-6">
              <span className="block font-display text-2xl font-bold tracking-wide text-[#00B4FF]">
                60 FPS
              </span>
              <span className="font-mono text-[10px]">Scroll-Driven Morphing</span>
            </div>
          </div>
        </div>

        {/* Right Column Reserved for 3D Particle Rocket */}
        <div className="hidden min-h-[420px] lg:col-span-5 lg:block" aria-hidden="true" />
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/40 md:flex">
        <span className="h-4 w-px animate-pulse bg-gradient-to-b from-[#F59E0B] to-transparent" />
        <span>Scroll to Morph</span>
      </div>
    </section>
  );
}
