"use client";

import React from "react";
import Image from "next/image";

const logos = [
  "borage.png",
  "built-perception.png",
  "clover.png",
  "contradiction.png",
  "dear-croissant.png",
  "defirio.png",
  "eclat-de-nova.png",
  "elara.png",
  "fossil.png",
  "ghazi-security.png",
  "imanergy.png",
  "klay.png",
  "ktore.png",
  "lyte.png",
  "marcopolo-events.png",
  "marcopolo.png",
  "mindspace-resilience.png",
  "mizaaj.png",
  "nova-color.png",
  "perceptions.png",
  "poet.png",
  "prime-proper.png",
  "ranyal.png",
  "realspice.png",
  "rt.png",
  "seasons.png",
  "the-mansion.png",
  "vescaro.png",
  "yamata.png",
  "z-and-s.png",
  "silo.png",
  "suriya.png"
];

// These logos have a solid background, so brightness-0 turns the whole background black.
// We use mix-blend-multiply instead to make their white backgrounds disappear.
const solidBgLogos = [
  "mindspace-resilience.png",
  "perceptions.png",
  "ranyal.png",
  "contradiction.png"

];

const LogoItem = ({ logo }: { logo: string }) => {
  const isSolid = solidBgLogos.includes(logo);
  return (
    <div 
      className={`flex-shrink-0 w-32 md:w-40 h-20 md:h-24 relative transition-all duration-300 ${
        isSolid 
          ? "mix-blend-multiply grayscale opacity-60 hover:opacity-100" 
          : "brightness-0 opacity-40 hover:opacity-100"
      }`}
    >
      <Image
        src={`/brands-logos/${logo}`}
        alt={logo.replace('.png', '').replace(/-/g, ' ')}
        fill
        className="object-contain select-none pointer-events-none"
        draggable={false}
        sizes="(max-width: 768px) 128px, 160px"
      />
    </div>
  );
};

export const BrandLogos = () => {
  const row1Logos = logos.filter((_, i) => i % 2 === 0);
  const row2Logos = logos.filter((_, i) => i % 2 !== 0);

  return (
    <section className="py-16 bg-[#FAF9F6] overflow-hidden relative">
      <div className="mb-10 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-800 tracking-tight">
          Trusted by Top Brands
        </h2>
        <p className="text-neutral-500 mt-2 text-sm md:text-base max-w-2xl mx-auto">
          We collaborate with innovative companies to deliver exceptional digital experiences.
        </p>
      </div>
      
      {/* Container for dual marquees */}
      <div className="relative flex flex-col gap-6 overflow-hidden">
        {/* Gradient overlays for smooth fading edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10"></div>

        {/* Row 1 - Sliding Left */}
        <div className="relative flex overflow-x-hidden group">
          <div 
            className="animate-marquee flex gap-12 items-center py-2 select-none"
            style={{ animationDuration: '50s' }}
          >
            {row1Logos.map((logo, index) => (
              <LogoItem key={`row1-a-${index}`} logo={logo} />
            ))}
            {row1Logos.map((logo, index) => (
              <LogoItem key={`row1-b-${index}`} logo={logo} />
            ))}
          </div>
        </div>

        {/* Row 2 - Sliding Right */}
        <div className="relative flex overflow-x-hidden group">
          <div 
            className="animate-marquee-reverse flex gap-12 items-center py-2 select-none"
            style={{ animationDuration: '50s' }}
          >
            {row2Logos.map((logo, index) => (
              <LogoItem key={`row2-a-${index}`} logo={logo} />
            ))}
            {row2Logos.map((logo, index) => (
              <LogoItem key={`row2-b-${index}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
