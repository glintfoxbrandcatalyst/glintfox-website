"use client"

import React from "react"

export type ServiceArtVariant =
  | "rocket"
  | "globe"
  | "magnifier"
  | "cube"
  | "lens"
  | "loudspeaker"
  | "play"

interface ServiceGlassArtProps {
  variant: ServiceArtVariant
  accentColor: string
  secondaryColor: string
  idPrefix: string
}

/**
 * Volumetric 3D frosted/crystal acrylic glass sculptures.
 * Combines clipped internal caustic glows, smoky glass depth, dual-wall acrylic bevels,
 * and feathered studio softbox specular reflections so each icon looks deeply dimensional.
 */
export default function ServiceGlassArt({
  variant,
  accentColor,
  secondaryColor,
  idPrefix,
}: ServiceGlassArtProps) {
  const id = (name: string) => `${idPrefix}-${name}`

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full select-none overflow-visible"
    >
      <defs>
        {/* Smoky volumetric glass fill: luminous on bottom-left, deep obsidian crystal on top-right */}
        <linearGradient id={id("glass-vol")} x1="12%" y1="90%" x2="88%" y2="10%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.62" />
          <stop offset="34%" stopColor={secondaryColor} stopOpacity="0.34" />
          <stop offset="68%" stopColor="#14161d" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
        </linearGradient>

        {/* Secondary tinted inner crystal fill */}
        <linearGradient id={id("glass-inner")} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="30%" stopColor={accentColor} stopOpacity="0.26" />
          <stop offset="70%" stopColor="#090a0f" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>

        {/* Razor-crisp acrylic edge bevel gradient */}
        <linearGradient id={id("bevel-rim")} x1="10%" y1="88%" x2="90%" y2="12%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="22%" stopColor={accentColor} stopOpacity="0.88" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="82%" stopColor={secondaryColor} stopOpacity="0.52" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.72" />
        </linearGradient>

        {/* Top-left studio softbox gloss gradient */}
        <linearGradient id={id("softbox")} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Hot internal caustic light trapped inside the glass */}
        <radialGradient id={id("caustic")} cx="32%" cy="76%" r="58%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="26%" stopColor={accentColor} stopOpacity="0.72" />
          <stop offset="62%" stopColor={secondaryColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Ambient halo behind sculpture */}
        <radialGradient id={id("ambient")} cx="44%" cy="62%" r="54%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.46" />
          <stop offset="52%" stopColor={secondaryColor} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Grounded 3D crystal drop shadow + subtle colored refraction bloom */}
        <filter id={id("drop")} x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow
            dx="-10"
            dy="22"
            stdDeviation="18"
            floodColor="#000000"
            floodOpacity="0.68"
          />
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="10"
            floodColor={accentColor}
            floodOpacity="0.26"
          />
        </filter>

        {/* Soft internal blur for liquid caustics and specular pools */}
        <filter id={id("blur-md")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="11" />
        </filter>

        <filter id={id("blur-sm")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        {/* Clip paths for volumetric internal caustics */}
        <clipPath id={id("clip-rocket")}>
          <path d="M180 34 C216 74 228 140 222 218 C208 228 152 228 138 218 C132 140 144 74 180 34 Z" />
        </clipPath>
        <clipPath id={id("clip-globe")}>
          <circle cx="180" cy="180" r="112" />
        </clipPath>
        <clipPath id={id("clip-magnifier-lens")}>
          <circle cx="152" cy="148" r="70" />
        </clipPath>
        <clipPath id={id("clip-cube")}>
          <polygon points="180,44 294,110 294,242 180,308 66,242 66,110" />
        </clipPath>
        <clipPath id={id("clip-lens")}>
          <ellipse cx="204" cy="184" rx="88" ry="104" />
        </clipPath>
        <clipPath id={id("clip-horn")}>
          <path d="M76 144 L128 144 L246 78 C258 78 264 120 264 174 C264 228 258 270 246 270 L128 204 L76 204 C62 204 54 194 54 180 L54 168 C54 154 62 144 76 144 Z" />
        </clipPath>
        <clipPath id={id("clip-play")}>
          <rect x="54" y="76" width="252" height="208" rx="52" />
        </clipPath>
      </defs>

      {/* Atmospheric ambient glow */}
      <ellipse cx="172" cy="200" rx="124" ry="102" fill={`url(#${id("ambient")})`} />

      {/* 1. GLASSMORPHIC ROCKET */}
      {variant === "rocket" && (
        <g filter={`url(#${id("drop")})`} transform="rotate(38 180 180)">
          {/* Luminous plasma exhaust plume */}
          <path
            d="M156 238 C154 278 170 306 180 326 C190 306 206 278 204 238 Z"
            fill={accentColor}
            fillOpacity="0.45"
            filter={`url(#${id("blur-sm")})`}
          />
          <path
            d="M164 236 C164 268 174 288 180 302 C186 288 196 268 196 236 Z"
            fill="#ffffff"
            fillOpacity="0.58"
            filter={`url(#${id("blur-sm")})`}
          />

          {/* Extruded thick acrylic back wall */}
          <path
            d="M180 34 C216 74 228 140 222 218 C208 228 152 228 138 218 C132 140 144 74 180 34 Z"
            fill="#000000"
            fillOpacity="0.34"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.5"
            transform="translate(-10, 9)"
          />

          {/* Swept sculpted glass fins */}
          <path
            d="M140 164 C112 182 94 210 92 238 C114 234 132 226 142 216 Z"
            fill={`url(#${id("glass-vol")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M220 164 C248 182 266 210 268 238 C246 234 228 226 218 216 Z"
            fill={`url(#${id("glass-inner")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />

          {/* Main volumetric rocket fuselage */}
          <path
            d="M180 34 C216 74 228 140 222 218 C208 228 152 228 138 218 C132 140 144 74 180 34 Z"
            fill={`url(#${id("glass-vol")})`}
          />

          {/* Trapped internal caustic glow & curved softbox reflection */}
          <g clipPath={`url(#${id("clip-rocket")})`}>
            <ellipse
              cx="146"
              cy="196"
              rx="66"
              ry="78"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <path
              d="M142 62 C156 104 156 168 146 220 L124 220 L124 58 Z"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />
            {/* Nose cone refraction seam */}
            <path
              d="M146 94 C166 104 194 104 214 94"
              stroke="#ffffff"
              strokeOpacity="0.34"
              strokeWidth="2"
            />
          </g>

          {/* Outer & inner acrylic bevel rim */}
          <path
            d="M180 34 C216 74 228 140 222 218 C208 228 152 228 138 218 C132 140 144 74 180 34 Z"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M180 46 C208 80 218 140 212 209 C200 217 160 217 148 209 C142 140 152 80 180 46 Z"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />

          {/* Engine nozzle collar */}
          <rect
            x="150"
            y="222"
            width="60"
            height="18"
            rx="8"
            fill={`url(#${id("glass-inner")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.4"
          />

          {/* Recessed crystal porthole window */}
          <circle
            cx="180"
            cy="142"
            r="28"
            fill="#05060a"
            fillOpacity="0.45"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3"
          />
          <circle
            cx="180"
            cy="142"
            r="19"
            fill={`url(#${id("caustic")})`}
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
          <path
            d="M167 134 A16 16 0 0 1 186 126"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Razor-sharp left specular highlight */}
          <path
            d="M168 62 C152 102 146 154 148 204"
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 2. GLASSMORPHIC WEB GLOBE */}
      {variant === "globe" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Extruded crystal depth sphere */}
          <circle
            cx="170"
            cy="190"
            r="112"
            fill="#000000"
            fillOpacity="0.32"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.2"
          />

          {/* Main frosted crystal sphere */}
          <circle cx="180" cy="180" r="112" fill={`url(#${id("glass-vol")})`} />

          {/* Internal volumetric caustics, grid ribs & softbox dome reflection */}
          <g clipPath={`url(#${id("clip-globe")})`}>
            <ellipse
              cx="126"
              cy="226"
              rx="88"
              ry="84"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <ellipse
              cx="144"
              cy="118"
              rx="74"
              ry="46"
              transform="rotate(-24 144 118)"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />

            {/* Precision curved meridian & latitude glass ribs */}
            <ellipse
              cx="180"
              cy="180"
              rx="62"
              ry="112"
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.2"
              strokeOpacity="0.85"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="24"
              ry="112"
              stroke="#ffffff"
              strokeOpacity="0.32"
              strokeWidth="1.5"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="112"
              ry="34"
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.2"
              strokeOpacity="0.85"
            />
            <path
              d="M72 126 C122 150 238 150 288 126"
              stroke="#ffffff"
              strokeOpacity="0.42"
              strokeWidth="1.8"
            />
            <path
              d="M72 234 C122 210 238 210 288 234"
              stroke="#ffffff"
              strokeOpacity="0.36"
              strokeWidth="1.8"
            />
          </g>

          {/* Outer double acrylic rim */}
          <circle
            cx="180"
            cy="180"
            r="112"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.4"
          />
          <circle
            cx="180"
            cy="180"
            r="102"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />

          {/* Tilted orbiting glass ring */}
          <ellipse
            cx="180"
            cy="180"
            rx="144"
            ry="38"
            transform="rotate(-22 180 180)"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.8"
            strokeDasharray="240 90 120 40"
          />
          {/* Glowing glass orbital node */}
          <circle
            cx="296"
            cy="132"
            r="11"
            fill={`url(#${id("caustic")})`}
            stroke="#ffffff"
            strokeOpacity="0.85"
            strokeWidth="2"
          />

          {/* Crisp specular crescent glint */}
          <path
            d="M102 110 A100 100 0 0 1 206 84"
            stroke="#ffffff"
            strokeOpacity="0.86"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 3. GLASSMORPHIC MAGNIFYING GLASS */}
      {variant === "magnifier" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Extruded depth backplate */}
          <g transform="translate(-10, 10)">
            <circle
              cx="152"
              cy="148"
              r="94"
              fill="#000000"
              fillOpacity="0.32"
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.4"
            />
            <path
              d="M222 216 L288 282 C298 292 298 306 288 316 C278 326 264 326 254 316 L188 250 Z"
              fill="#000000"
              fillOpacity="0.34"
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.2"
            />
          </g>

          {/* Sculpted glass handle */}
          <path
            d="M222 216 L288 282 C298 292 298 306 288 316 C278 326 264 326 254 316 L188 250 Z"
            fill={`url(#${id("glass-vol")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line
            x1="214"
            y1="234"
            x2="274"
            y2="294"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Collar joint */}
          <rect
            x="200"
            y="214"
            width="28"
            height="14"
            rx="6"
            transform="rotate(45 214 221)"
            fill={`url(#${id("glass-inner")})`}
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth="1.8"
          />

          {/* Thick beveled outer acrylic lens ring */}
          <circle
            cx="152"
            cy="148"
            r="94"
            fill={`url(#${id("glass-vol")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.6"
          />
          <circle
            cx="152"
            cy="148"
            r="84"
            stroke="#ffffff"
            strokeOpacity="0.26"
            strokeWidth="1.4"
          />

          {/* Convex optical magnifying lens with trapped refraction */}
          <circle cx="152" cy="148" r="70" fill={`url(#${id("glass-inner")})`} />
          <g clipPath={`url(#${id("clip-magnifier-lens")})`}>
            <ellipse
              cx="118"
              cy="188"
              rx="58"
              ry="52"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            {/* Curved studio softbox reflection across domed lens */}
            <path
              d="M94 128 C110 88 158 76 196 96 C164 98 124 114 108 148 Z"
              fill="#ffffff"
              fillOpacity="0.38"
              filter={`url(#${id("blur-sm")})`}
            />
            <path
              d="M112 204 L196 106"
              stroke="#ffffff"
              strokeOpacity="0.18"
              strokeWidth="18"
              strokeLinecap="round"
              filter={`url(#${id("blur-sm")})`}
            />
          </g>

          {/* Crisp inner lens bezel & specular glints */}
          <circle
            cx="152"
            cy="148"
            r="70"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.4"
          />
          <path
            d="M104 124 A56 56 0 0 1 168 94"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M84 104 A82 82 0 0 1 174 66"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 4. GLASSMORPHIC 3D CGI HYPERCUBE (TESSERACT CRYSTAL) */}
      {variant === "cube" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Extruded depth shadow frame */}
          <polygon
            points="180,44 294,110 294,242 180,308 66,242 66,110"
            fill="#000000"
            fillOpacity="0.34"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.2"
            strokeLinejoin="round"
            transform="translate(-9, 10)"
          />

          {/* Three distinct 3D faceted crystal faces */}
          {/* Left face: catches the bright cyan/accent glow */}
          <polygon
            points="66,110 180,176 180,308 66,242"
            fill={`url(#${id("glass-vol")})`}
          />
          {/* Right face: deep smoky obsidian crystal */}
          <polygon
            points="294,110 180,176 180,308 294,242"
            fill="#060b14"
            fillOpacity="0.62"
          />
          {/* Top face: frosted studio softbox reflection */}
          <polygon
            points="180,44 294,110 180,176 66,110"
            fill={`url(#${id("glass-inner")})`}
          />

          {/* Clipped volumetric caustics & internal glass reflections */}
          <g clipPath={`url(#${id("clip-cube")})`}>
            <ellipse
              cx="116"
              cy="236"
              rx="92"
              ry="84"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <ellipse
              cx="256"
              cy="132"
              rx="70"
              ry="58"
              fill={secondaryColor}
              fillOpacity="0.36"
              filter={`url(#${id("blur-md")})`}
            />
            {/* Top face softbox sheen */}
            <polygon
              points="180,44 294,110 180,152 66,110"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />
          </g>

          {/* Back hidden wireframe edges of outer cube (subtle 3D CGI glass transparency) */}
          <g stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.4" strokeDasharray="5 5">
            <line x1="180" y1="44" x2="180" y2="176" />
            <line x1="66" y1="242" x2="180" y2="176" />
            <line x1="294" y1="242" x2="180" y2="176" />
          </g>

          {/* Diagonal tesseract struts connecting outer vertices to inner crystal core */}
          <g stroke={`url(#${id("bevel-rim")})`} strokeOpacity="0.55" strokeWidth="1.5">
            <line x1="180" y1="44" x2="180" y2="110" />
            <line x1="294" y1="110" x2="236" y2="143" />
            <line x1="294" y1="242" x2="236" y2="209" />
            <line x1="180" y1="308" x2="180" y2="242" />
            <line x1="66" y1="242" x2="124" y2="209" />
            <line x1="66" y1="110" x2="124" y2="143" />
          </g>

          {/* Suspended glowing inner 3D crystal cube */}
          <g>
            <polygon
              points="180,110 236,143 180,176 124,143"
              fill="#ffffff"
              fillOpacity="0.28"
              stroke="#ffffff"
              strokeOpacity="0.86"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="124,143 180,176 180,242 124,209"
              fill={`url(#${id("caustic")})`}
              stroke="#ffffff"
              strokeOpacity="0.78"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="236,143 180,176 180,242 236,209"
              fill={secondaryColor}
              fillOpacity="0.34"
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>

          {/* Crisp outer crystal bevel edges */}
          <polygon
            points="180,44 294,110 294,242 180,308 66,242 66,110"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M66 110 L180 176 L294 110 M180 176 L180 308"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Razor-sharp white specular edge highlights */}
          <path
            d="M74 114 L180 52 L286 114"
            stroke="#ffffff"
            strokeOpacity="0.86"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="180"
            y1="176"
            x2="180"
            y2="298"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Subtle glowing 3D CGI vertex nodes */}
          <circle cx="180" cy="44" r="4.5" fill="#ffffff" fillOpacity="0.92" />
          <circle cx="66" cy="110" r="4" fill={accentColor} fillOpacity="0.95" />
          <circle cx="294" cy="110" r="4" fill="#ffffff" fillOpacity="0.8" />
          <circle cx="180" cy="176" r="5" fill="#ffffff" fillOpacity="0.96" />
          <circle cx="180" cy="308" r="4.5" fill={accentColor} fillOpacity="0.95" />
        </g>
      )}

      {/* 5. GLASSMORPHIC CINEMA PRIME LENS (3/4 PERSPECTIVE) */}
      {variant === "lens" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Rear mount flange (stepped back-left of the 3D barrel) */}
          <path
            d="M114 96 L156 86 C198 86 226 128 226 184 C226 240 198 282 156 282 L114 272 C76 272 52 234 52 184 C52 134 76 96 114 96 Z"
            fill="#06080c"
            fillOpacity="0.48"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.4"
          />
          {/* Rear mount specular edge */}
          <path
            d="M84 114 C64 134 58 164 60 198"
            stroke="#ffffff"
            strokeOpacity="0.46"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Main 3D cylindrical glass focus barrel */}
          <path
            d="M148 76 L204 72 C258 72 296 122 296 184 C296 246 258 296 204 296 L148 292 C98 292 68 244 68 184 C68 124 98 76 148 76 Z"
            fill={`url(#${id("glass-vol")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.2"
          />

          {/* Machined cinema gear/focus ring ridges along the barrel */}
          <path
            d="M112 96 C84 126 84 242 112 272"
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="2"
          />
          <path
            d="M132 84 C102 122 102 246 132 284"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.4"
          />
          <path
            d="M150 79 C120 120 120 248 150 289"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          {/* Barrel top specular streak */}
          <path
            d="M104 104 L182 82"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M88 134 L152 118"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Front beveled filter ring (3/4 elliptical opening) */}
          <ellipse
            cx="204"
            cy="184"
            rx="92"
            ry="110"
            fill="#070a0f"
            fillOpacity="0.72"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.6"
          />

          {/* Recessed inner matte baffle ring */}
          <ellipse
            cx="204"
            cy="184"
            rx="80"
            ry="96"
            fill="#04070b"
            fillOpacity="0.82"
            stroke="#ffffff"
            strokeOpacity="0.26"
            strokeWidth="1.6"
          />

          {/* Multi-element curved optical glass front (clipped inside front element) */}
          <g clipPath={`url(#${id("clip-lens")})`}>
            {/* Deep emerald/accent optical coating caustic at bottom-left */}
            <ellipse
              cx="166"
              cy="238"
              rx="74"
              ry="68"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            {/* Secondary deep sapphire/teal anti-reflective coating tint */}
            <ellipse
              cx="236"
              cy="132"
              rx="64"
              ry="56"
              fill={secondaryColor}
              fillOpacity="0.34"
              filter={`url(#${id("blur-md")})`}
            />

            {/* Stepped recessed internal glass elements */}
            <ellipse
              cx="206"
              cy="184"
              rx="66"
              ry="79"
              fill="#030508"
              fillOpacity="0.52"
              stroke={accentColor}
              strokeOpacity="0.36"
              strokeWidth="1.6"
            />
            <ellipse
              cx="208"
              cy="184"
              rx="48"
              ry="58"
              fill="#020406"
              fillOpacity="0.64"
              stroke="#ffffff"
              strokeOpacity="0.24"
              strokeWidth="1.4"
            />

            {/* Subtle architectural curved iris blades deep inside optics */}
            <g stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.3">
              <path d="M208 134 C226 144 238 164 240 184" />
              <path d="M244 160 C244 184 234 206 218 220" />
              <path d="M234 218 C216 232 194 232 178 218" />
              <path d="M174 208 C170 186 176 162 192 146" />
              <path d="M180 152 C196 138 218 136 234 148" />
            </g>

            {/* Dark central optical pupil */}
            <ellipse
              cx="210"
              cy="184"
              rx="26"
              ry="32"
              fill="#020305"
              fillOpacity="0.86"
              stroke={accentColor}
              strokeOpacity="0.52"
              strokeWidth="1.6"
            />

            {/* Curved studio softbox reflection across domed front glass */}
            <path
              d="M144 140 C158 104 196 90 234 106 C206 106 172 122 156 158 Z"
              fill="#ffffff"
              fillOpacity="0.44"
              filter={`url(#${id("blur-sm")})`}
            />

            {/* Curved anti-reflective coating crescent (bottom-right rim bounce) */}
            <path
              d="M254 222 C240 248 216 262 188 260"
              stroke={accentColor}
              strokeOpacity="0.72"
              strokeWidth="3.2"
              strokeLinecap="round"
              filter={`url(#${id("blur-sm")})`}
            />

            {/* Signature cinema anamorphic horizontal optical streak */}
            <line
              x1="126"
              y1="184"
              x2="286"
              y2="184"
              stroke={accentColor}
              strokeOpacity="0.58"
              strokeWidth="3"
              filter={`url(#${id("blur-sm")})`}
            />
            <line
              x1="158"
              y1="184"
              x2="262"
              y2="184"
              stroke="#ffffff"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </g>

          {/* Crisp front glass rim specular highlight */}
          <path
            d="M138 118 A84 100 0 0 1 224 84"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M150 256 A84 100 0 0 0 236 274"
            stroke={accentColor}
            strokeOpacity="0.7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 6. GLASSMORPHIC LOUD SPEAKER */}
      {variant === "loudspeaker" && (
        <g filter={`url(#${id("drop")})`} transform="rotate(-14 180 180)">
          {/* Extruded depth backplate */}
          <g transform="translate(-9, 10)">
            <path
              d="M76 144 L128 144 L246 78 C258 78 264 120 264 174 C264 228 258 270 246 270 L128 204 L76 204 C62 204 54 194 54 180 L54 168 C54 154 62 144 76 144 Z"
              fill="#000000"
              fillOpacity="0.34"
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.2"
            />
          </g>

          {/* Ergonomic sculpted glass handle */}
          <path
            d="M104 202 L138 202 L152 268 C154 279 145 288 134 288 L122 288 C111 288 104 279 102 268 Z"
            fill={`url(#${id("glass-vol")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <line
            x1="116"
            y1="214"
            x2="124"
            y2="274"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Main volumetric glass horn */}
          <path
            d="M76 144 L128 144 L246 78 C258 78 264 120 264 174 C264 228 258 270 246 270 L128 204 L76 204 C62 204 54 194 54 180 L54 168 C54 154 62 144 76 144 Z"
            fill={`url(#${id("glass-vol")})`}
          />

          {/* Clipped internal caustics & top-edge softbox reflection */}
          <g clipPath={`url(#${id("clip-horn")})`}>
            <ellipse
              cx="146"
              cy="208"
              rx="86"
              ry="64"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <path
              d="M62 144 L242 82 L242 128 L62 170 Z"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />
            <line
              x1="128"
              y1="142"
              x2="128"
              y2="206"
              stroke="#ffffff"
              strokeOpacity="0.38"
              strokeWidth="2"
            />
          </g>

          {/* Outer acrylic bevel rim */}
          <path
            d="M76 144 L128 144 L246 78 C258 78 264 120 264 174 C264 228 258 270 246 270 L128 204 L76 204 C62 204 54 194 54 180 L54 168 C54 154 62 144 76 144 Z"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Deep concave glass bell mouth */}
          <ellipse
            cx="246"
            cy="174"
            rx="18"
            ry="96"
            fill="#06080d"
            fillOpacity="0.46"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3"
          />
          <ellipse
            cx="244"
            cy="174"
            rx="9"
            ry="34"
            fill={`url(#${id("caustic")})`}
            stroke="#ffffff"
            strokeOpacity="0.68"
            strokeWidth="1.6"
          />

          {/* Glowing volumetric soundwave arcs */}
          <path
            d="M282 140 C298 158 298 190 282 208"
            stroke="#ffffff"
            strokeOpacity="0.84"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M304 114 C330 146 330 202 304 234"
            stroke={accentColor}
            strokeOpacity="0.88"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M326 92 C356 136 356 212 326 256"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Crisp top specular edge */}
          <path
            d="M80 152 L128 152 L232 94"
            stroke="#ffffff"
            strokeOpacity="0.84"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* 7. GLASSMORPHIC VIDEO PLAY BUTTON */}
      {variant === "play" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Thick extruded acrylic backplate */}
          <rect
            x="54"
            y="76"
            width="252"
            height="208"
            rx="52"
            fill="#000000"
            fillOpacity="0.34"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.4"
            transform="translate(-9, 10)"
          />

          {/* Main frosted crystal cinema squircle */}
          <rect
            x="54"
            y="76"
            width="252"
            height="208"
            rx="52"
            fill={`url(#${id("glass-vol")})`}
          />

          {/* Clipped internal caustics & curved softbox reflection */}
          <g clipPath={`url(#${id("clip-play")})`}>
            <ellipse
              cx="112"
              cy="240"
              rx="108"
              ry="84"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <path
              d="M54 76 L306 76 L306 144 C242 162 126 168 54 148 Z"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />
          </g>

          {/* Outer & inner acrylic bevel rims */}
          <rect
            x="54"
            y="76"
            width="252"
            height="208"
            rx="52"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.4"
          />
          <rect
            x="68"
            y="90"
            width="224"
            height="180"
            rx="40"
            stroke="#ffffff"
            strokeOpacity="0.24"
            strokeWidth="1.4"
          />

          {/* Sculpted 3D crystal play triangle with rounded vertices */}
          <path
            d="M150 132 C150 123 160 118 168 123 L236 168 C243 173 243 185 236 190 L168 235 C160 240 150 235 150 226 Z"
            fill="#000000"
            fillOpacity="0.36"
            transform="translate(-6, 8)"
          />
          <path
            d="M150 132 C150 123 160 118 168 123 L236 168 C243 173 243 185 236 190 L168 235 C160 240 150 235 150 226 Z"
            fill={`url(#${id("caustic")})`}
            stroke="#ffffff"
            strokeOpacity="0.92"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Inner glossy triangle highlight */}
          <path
            d="M160 142 L160 216 L218 179"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Top studio bezel specular line */}
          <path
            d="M104 90 L236 90"
            stroke="#ffffff"
            strokeOpacity="0.86"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  )
}
