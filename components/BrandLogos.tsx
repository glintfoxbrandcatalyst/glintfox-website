"use client";

import React from "react";
import Image from "next/image";
import homeContent from "@/content/home.json";

const BRAND_LOGOS_SECTION = homeContent.sections.brandLogos;

export interface BrandLogoConfig {
  name: string;
  asset: string;
  /** Optional custom width in px (overrides default w-32 md:w-40) */
  width?: number;
  /** Optional custom height in px (overrides default h-20 md:h-24) */
  height?: number;
  /** Optional scale multiplier (e.g. 1.25 or 0.85) */
  scale?: number;
}

// Optional per-logo size overrides by asset path (e.g. "/brands-logos/fossil.png": { width: 180, height: 90 } or { scale: 1.25 })
// You can also set `width`, `height`, or `scale` directly on any logo inside `content/home.json`.
const LOGO_SIZE_OVERRIDES: Record<string, { width?: number; height?: number; scale?: number }> = {};

// Logos with solid white backgrounds: invert + hue-rotate-180 + mix-blend-screen
// removes the white box on dark surfaces while keeping brand hues intact.
const solidBgLogos = new Set([
  "/brands-logos/mindspace-resilience.png",
  "/brands-logos/perceptions.png",
  "/brands-logos/ranyal.png",
  "/brands-logos/contradiction.png",
]);

const LogoItem = ({ logo }: { logo: BrandLogoConfig }) => {
  const isSolidBg = solidBgLogos.has(logo.asset);
  const override = LOGO_SIZE_OVERRIDES[logo.asset];

  const customWidth = logo.width ?? override?.width;
  const customHeight = logo.height ?? override?.height;
  const customScale = logo.scale ?? override?.scale;

  const containerStyle: React.CSSProperties = {
    ...(customWidth !== undefined ? { width: `${customWidth}px` } : {}),
    ...(customHeight !== undefined ? { height: `${customHeight}px` } : {}),
  };

  const innerStyle: React.CSSProperties | undefined =
    customScale !== undefined ? { transform: `scale(${customScale})` } : undefined;

  return (
    <div
      style={containerStyle}
      className={`group/logo relative flex shrink-0 items-center justify-center px-3 ${
        customWidth === undefined ? "w-32 md:w-40" : ""
      } ${customHeight === undefined ? "h-20 md:h-24" : ""}`}
    >
      <div className="relative h-full w-full" style={innerStyle}>
        <Image
          src={logo.asset}
          alt={logo.name}
          fill
          className={`object-contain select-none pointer-events-none transition-all duration-300 group-hover/logo:scale-105 ${
            isSolidBg
              ? "invert hue-rotate-180 mix-blend-screen brightness-110 contrast-110 opacity-90 group-hover/logo:opacity-100"
              : "brightness-105 contrast-105 drop-shadow-[0_2px_12px_rgba(255,255,255,0.22)] opacity-90 group-hover/logo:opacity-100"
          }`}
          draggable={false}
          sizes={customWidth ? `${customWidth}px` : "(max-width: 768px) 128px, 160px"}
        />
      </div>
    </div>
  );
};

export const BrandLogos = () => {
  const logos = BRAND_LOGOS_SECTION.logos as BrandLogoConfig[];
  const row1Logos = logos.filter((_, i) => i % 2 === 0);
  const row2Logos = logos.filter((_, i) => i % 2 !== 0);

  return (
    <section
      id="brands"
      className="relative overflow-hidden border-y border-white/10 bg-transparent py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto mb-12 max-w-7xl px-5 text-center sm:px-8 lg:px-12">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#00B4FF]">
          {BRAND_LOGOS_SECTION.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
          {BRAND_LOGOS_SECTION.heading}
        </h2>
      </div>

      {/* Container for dual transparent marquees */}
      <div className="relative flex flex-col gap-6 overflow-hidden bg-transparent py-4">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050507] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050507] to-transparent md:w-32" />

        {/* Row 1 - Sliding Left */}
        <div className="relative z-[1] flex overflow-x-hidden">
          <div
            className="animate-marquee flex items-center gap-10 py-1 select-none md:gap-14"
            style={{ animationDuration: "55s" }}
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
        <div className="relative z-[1] flex overflow-x-hidden">
          <div
            className="animate-marquee-reverse flex items-center gap-10 py-1 select-none md:gap-14"
            style={{ animationDuration: "55s" }}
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
