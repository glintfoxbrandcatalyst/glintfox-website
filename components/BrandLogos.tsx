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

const LogoItem = ({ logo }: { logo: BrandLogoConfig }) => {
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
      className={`group/logo relative flex shrink-0 items-center justify-center px-1.5 sm:px-3 ${
        customWidth === undefined ? "w-24 sm:w-32 md:w-40" : ""
      } ${customHeight === undefined ? "h-14 sm:h-20 md:h-24" : ""}`}
    >
      <div className="relative h-full w-full" style={innerStyle}>
        <Image
          src={logo.asset}
          alt={logo.name}
          fill
          className="object-contain select-none pointer-events-none transition-transform duration-300 group-hover/logo:scale-105"
          draggable={false}
          sizes={customWidth ? `${customWidth}px` : "(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"}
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
      className="relative overflow-hidden border-y border-white/10 bg-transparent py-14 sm:py-20 md:py-24"
    >
      <div className="relative z-10 mx-auto mb-8 max-w-7xl px-4 text-center sm:mb-12 sm:px-8 lg:px-12">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#00B4FF] sm:text-xs sm:tracking-[0.22em]">
          {BRAND_LOGOS_SECTION.eyebrow}
        </p>
        <h2 className="mt-2.5 font-display text-2xl font-bold uppercase tracking-tight text-white sm:mt-3 sm:text-3xl md:text-4xl">
          {BRAND_LOGOS_SECTION.heading}
        </h2>
      </div>

      {/* Container for dual transparent blurred marquees */}
      <div className="relative flex flex-col gap-4 overflow-hidden border-y border-white/[0.07] bg-white/[0.02] py-5 backdrop-blur-md sm:gap-6 sm:py-6">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#050507] to-transparent sm:w-16 md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#050507] to-transparent sm:w-16 md:w-32" />

        {/* Row 1 - Sliding Left */}
        <div className="relative z-[1] flex overflow-x-hidden py-1">
          <div
            className="animate-marquee flex items-center gap-6 py-1 select-none sm:gap-10 md:gap-14"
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
        <div className="relative z-[1] flex overflow-x-hidden py-1">
          <div
            className="animate-marquee-reverse flex items-center gap-6 py-1 select-none sm:gap-10 md:gap-14"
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
