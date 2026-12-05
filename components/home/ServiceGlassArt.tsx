"use client"

import React from "react"

export type ServiceArtVariant =
  | "rocket"
  | "globe"
  | "magnifier"
  | "liquid"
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
        <clipPath id={id("clip-liquid")}>
          <path d="M182 46 C230 46 254 90 274 132 C296 178 298 234 258 268 C218 302 152 298 106 270 C62 244 48 194 70 146 C92 98 130 46 182 46 Z" />
        </clipPath>
        <clipPath id={id("clip-lens")}>
          <circle cx="180" cy="180" r="116" />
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

      {/* 4. GLASSMORPHIC LIQUID FLUID */}
      {variant === "liquid" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Extruded molten depth backplate */}
          <path
            d="M182 46 C230 46 254 90 274 132 C296 178 298 234 258 268 C218 302 152 298 106 270 C62 244 48 194 70 146 C92 98 130 46 182 46 Z"
            fill="#000000"
            fillOpacity="0.32"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.2"
            transform="translate(-11, 11)"
          />

          {/* Main sculptural molten crystal body */}
          <path
            d="M182 46 C230 46 254 90 274 132 C296 178 298 234 258 268 C218 302 152 298 106 270 C62 244 48 194 70 146 C92 98 130 46 182 46 Z"
            fill={`url(#${id("glass-vol")})`}
          />

          {/* Volumetric liquid caustics & glossy fluid folds */}
          <g clipPath={`url(#${id("clip-liquid")})`}>
            <ellipse
              cx="132"
              cy="226"
              rx="98"
              ry="84"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <ellipse
              cx="228"
              cy="132"
              rx="74"
              ry="60"
              fill={secondaryColor}
              fillOpacity="0.32"
              filter={`url(#${id("blur-md")})`}
            />
            {/* Sculpted fluid fold ribbon */}
            <path
              d="M84 212 C112 136 186 122 238 168 C264 190 264 234 230 254 C194 274 128 262 96 232 Z"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />
            {/* Top-left liquid dome gloss */}
            <ellipse
              cx="144"
              cy="104"
              rx="56"
              ry="28"
              transform="rotate(-28 144 104)"
              fill="#ffffff"
              fillOpacity="0.44"
              filter={`url(#${id("blur-sm")})`}
            />
          </g>

          {/* Razor-sharp outer liquid bevel & specular wave */}
          <path
            d="M182 46 C230 46 254 90 274 132 C296 178 298 234 258 268 C218 302 152 298 106 270 C62 244 48 194 70 146 C92 98 130 46 182 46 Z"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.4"
          />
          <path
            d="M104 140 C122 96 150 68 186 64"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M120 218 C144 176 196 168 234 196"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Floating crystal micro-droplets with specular glints */}
          <g>
            <circle
              cx="290"
              cy="96"
              r="20"
              fill={`url(#${id("glass-vol")})`}
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.6"
            />
            <path
              d="M280 88 A12 12 0 0 1 294 82"
              stroke="#ffffff"
              strokeOpacity="0.88"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle
              cx="78"
              cy="280"
              r="14"
              fill={`url(#${id("caustic")})`}
              stroke={`url(#${id("bevel-rim")})`}
              strokeWidth="2.2"
            />
            <circle cx="74" cy="275" r="3" fill="#ffffff" fillOpacity="0.85" />
          </g>
        </g>
      )}

      {/* 5. GLASSMORPHIC CAMERA LENS */}
      {variant === "lens" && (
        <g filter={`url(#${id("drop")})`}>
          {/* Deep extruded barrel backplate */}
          <circle
            cx="170"
            cy="190"
            r="116"
            fill="#000000"
            fillOpacity="0.34"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.4"
          />

          {/* Main frosted cinema lens barrel */}
          <circle cx="180" cy="180" r="116" fill={`url(#${id("glass-vol")})`} />

          {/* Internal optical caustics & coated glass sheen */}
          <g clipPath={`url(#${id("clip-lens")})`}>
            <ellipse
              cx="132"
              cy="226"
              rx="86"
              ry="80"
              fill={`url(#${id("caustic")})`}
              filter={`url(#${id("blur-md")})`}
            />
            <ellipse
              cx="154"
              cy="122"
              rx="74"
              ry="42"
              transform="rotate(-22 154 122)"
              fill={`url(#${id("softbox")})`}
              filter={`url(#${id("blur-sm")})`}
            />
          </g>

          {/* Precision stepped concentric glass barrels */}
          <circle
            cx="180"
            cy="180"
            r="116"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="3.6"
          />
          <circle
            cx="180"
            cy="180"
            r="96"
            fill="#07090d"
            fillOpacity="0.28"
            stroke="#ffffff"
            strokeOpacity="0.42"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle
            cx="180"
            cy="180"
            r="82"
            fill={`url(#${id("glass-inner")})`}
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.6"
          />

          {/* 6-blade iris aperture */}
          <polygon
            points="180,108 242,144 242,216 180,252 118,216 118,144"
            fill="#05070b"
            fillOpacity="0.42"
            stroke={`url(#${id("bevel-rim")})`}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M180 108 L212 158 M242 144 L212 198 M242 216 L180 216 M180 252 L148 202 M118 216 L148 162 M118 144 L180 144"
            stroke="#ffffff"
            strokeOpacity="0.46"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Domed central multi-coated optical glass core */}
          <circle
            cx="180"
            cy="180"
            r="38"
            fill={`url(#${id("caustic")})`}
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="2.6"
          />
          <circle
            cx="180"
            cy="180"
            r="22"
            fill="#05070b"
            fillOpacity="0.45"
            stroke={accentColor}
            strokeOpacity="0.78"
            strokeWidth="1.8"
          />
          {/* Optical lens specular flare dots */}
          <circle cx="166" cy="166" r="7" fill="#ffffff" fillOpacity="0.78" />
          <circle cx="194" cy="196" r="3.5" fill={accentColor} fillOpacity="0.85" />

          {/* Top-left crisp rim specular */}
          <path
            d="M104 114 A98 98 0 0 1 206 86"
            stroke="#ffffff"
            strokeOpacity="0.88"
            strokeWidth="3.2"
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
