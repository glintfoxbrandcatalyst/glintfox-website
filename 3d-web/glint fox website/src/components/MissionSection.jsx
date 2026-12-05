import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MissionSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0.15, y: 42, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="relative z-10 flex min-h-[85vh] items-center justify-center py-28 sm:py-36"
    >
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8 lg:px-12">
        <p className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.26em] text-[#FFA41B]">
          02 // The Catalyst Manifesto
        </p>

        <h2
          ref={textRef}
          className="font-display text-[clamp(2.5rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.01em] text-white"
        >
          WE MAKE BRANDS PEOPLE{' '}
          <span className="text-gradient-catalyst">ACTUALLY REMEMBER</span> — THEN WE
          CREATE <span className="text-gradient-cobalt">DEMAND.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
          Attention is earned in milliseconds through arresting 3D craft. Market leadership
          is engineered through relentless full-funnel demand architecture.
        </p>
      </div>
    </section>
  );
}
