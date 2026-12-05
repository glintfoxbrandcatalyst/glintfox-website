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
 * Translucent 3D frosted/clear acrylic glass sculptures tailored to each service.
 * Uses layered bevel strokes, specular rim highlights, and soft inner refraction
 * so each icon catches the card's directional gradient light.
 */
export default function ServiceGlassArt({
  variant,
  accentColor,
  secondaryColor,
  idPrefix,
}: ServiceGlassArtProps) {
  const rimId = `${idPrefix}-rim`
  const bodyId = `${idPrefix}-body`
  const sheenId = `${idPrefix}-sheen`
  const glowId = `${idPrefix}-glow`
  const shadowId = `${idPrefix}-shadow`

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full select-none overflow-visible"
    >
      <defs>
        <linearGradient id={rimId} x1="16%" y1="10%" x2="88%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.86" />
          <stop offset="32%" stopColor={accentColor} stopOpacity="0.68" />
          <stop offset="68%" stopColor={secondaryColor} stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.58" />
        </linearGradient>

        <linearGradient id={bodyId} x1="10%" y1="88%" x2="88%" y2="12%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.44" />
          <stop offset="46%" stopColor={secondaryColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.07" />
        </linearGradient>

        <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.44" />
          <stop offset="42%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.24" />
        </linearGradient>

        <radialGradient id={glowId} cx="45%" cy="58%" r="55%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.52" />
          <stop offset="56%" stopColor={secondaryColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="-8"
            dy="18"
            stdDeviation="16"
            floodColor="#000000"
            floodOpacity="0.55"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="8"
            floodColor={accentColor}
            floodOpacity="0.24"
          />
        </filter>
      </defs>

      {/* Ambient glass refraction glow behind sculpture */}
      <ellipse cx="178" cy="196" rx="116" ry="98" fill={`url(#${glowId})`} />

      {variant === "rocket" && (
        /* Glassmorphic Rocket */
        <g filter={`url(#${shadowId})`} transform="rotate(36 180 180)">
          {/* Extruded depth backplate */}
          <g transform="translate(-9, 8)">
            <path
              d="M180 42 C216 82 224 148 220 220 L140 220 C136 148 144 82 180 42 Z"
              fill="#000000"
              fillOpacity="0.24"
              stroke={`url(#${rimId})`}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
          {/* Left & right swept glass fins */}
          <path
            d="M142 174 L94 230 L138 222 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M218 174 L266 230 L222 222 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Translucent thruster flame */}
          <path
            d="M156 236 C158 274 172 296 180 314 C188 296 202 274 204 236 Z"
            fill={`url(#${bodyId})`}
            stroke={accentColor}
            strokeOpacity="0.72"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Main glass rocket fuselage */}
          <path
            d="M180 42 C216 82 224 148 220 220 L140 220 C136 148 144 82 180 42 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Inner beveled facet */}
          <path
            d="M180 58 C206 90 212 146 208 208 L152 208 C148 146 154 90 180 58 Z"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.3"
            strokeWidth="1.4"
          />
          {/* Thruster collar */}
          <rect
            x="148"
            y="220"
            width="64"
            height="16"
            rx="6"
            fill={`url(#${sheenId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
          />
          {/* Glass porthole window */}
          <circle
            cx="180"
            cy="138"
            r="24"
            fill="#000000"
            fillOpacity="0.22"
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
          />
          <circle
            cx="180"
            cy="138"
            r="14"
            fill={accentColor}
            fillOpacity="0.26"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="1.6"
          />
          {/* Specular nose-to-body highlight */}
          <path
            d="M168 74 C156 106 152 152 154 202"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {variant === "globe" && (
        /* Glassmorphic Web Globe */
        <g filter={`url(#${shadowId})`}>
          {/* Extruded depth sphere */}
          <circle
            cx="172"
            cy="188"
            r="112"
            fill="#000000"
            fillOpacity="0.22"
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
          />
          {/* Main frosted glass sphere */}
          <circle
            cx="180"
            cy="180"
            r="112"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
          />
          {/* Inner glossy reflection crescent */}
          <circle
            cx="180"
            cy="180"
            r="98"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.24"
            strokeWidth="1.4"
          />
          {/* Vertical meridian ellipses */}
          <ellipse
            cx="180"
            cy="180"
            rx="56"
            ry="112"
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="22"
            ry="112"
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1.6"
          />
          {/* Horizontal latitude curves */}
          <ellipse
            cx="180"
            cy="180"
            rx="112"
            ry="36"
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
          />
          <path
            d="M84 128 C126 146 234 146 276 128"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M84 232 C126 214 234 214 276 232"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Specular glass rim highlight */}
          <path
            d="M110 104 A98 98 0 0 1 202 84"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {variant === "magnifier" && (
        /* Glassmorphic Magnifying Glass */
        <g filter={`url(#${shadowId})`}>
          {/* Extruded depth backplate */}
          <g transform="translate(-9, 8)">
            <circle
              cx="156"
              cy="152"
              r="90"
              fill="#000000"
              fillOpacity="0.24"
              stroke={`url(#${rimId})`}
              strokeWidth="2.4"
            />
            <path
              d="M222 218 L286 282 C294 290 294 302 286 310 C278 318 266 318 258 310 L194 246 Z"
              fill="#000000"
              fillOpacity="0.24"
              stroke={`url(#${rimId})`}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
          {/* Beveled acrylic handle */}
          <path
            d="M222 218 L286 282 C294 290 294 302 286 310 C278 318 266 318 258 310 L194 246 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line
            x1="216"
            y1="234"
            x2="274"
            y2="292"
            stroke="#ffffff"
            strokeOpacity="0.52"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Outer thick glass rim */}
          <circle
            cx="156"
            cy="152"
            r="92"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.4"
          />
          {/* Inner frosted lens */}
          <circle
            cx="156"
            cy="152"
            r="68"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="2.2"
          />
          {/* Diagonal glass lens reflection */}
          <path
            d="M114 134 C122 108 144 96 170 98"
            stroke="#ffffff"
            strokeOpacity="0.76"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M126 196 L188 118"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>
      )}

      {variant === "liquid" && (
        /* Glassmorphic Liquid Fluid Sculpture */
        <g filter={`url(#${shadowId})`}>
          {/* Extruded liquid depth shadow */}
          <path
            d="M174 52 C220 50 246 92 268 130 C294 174 300 228 264 264 C228 300 162 296 116 274 C72 252 54 206 72 162 C90 118 124 54 174 52 Z"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
            transform="translate(-10, 9)"
          />
          {/* Main organic glass liquid blob */}
          <path
            d="M174 52 C220 50 246 92 268 130 C294 174 300 228 264 264 C228 300 162 296 116 274 C72 252 54 206 72 162 C90 118 124 54 174 52 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
          />
          {/* Inner fluid caustic ribbon */}
          <path
            d="M176 82 C210 82 228 114 246 146 C264 178 268 218 242 242 C216 266 168 264 134 246 C100 228 90 194 104 162 C118 130 142 82 176 82 Z"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1.6"
          />
          {/* Fluid swirl contour */}
          <path
            d="M114 198 C134 150 194 140 232 178 C248 194 246 220 224 234"
            stroke="#ffffff"
            strokeOpacity="0.54"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Glossy liquid specular arc */}
          <path
            d="M112 134 C128 96 154 74 184 72"
            stroke="#ffffff"
            strokeOpacity="0.78"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Floating satellite glass droplets */}
          <circle
            cx="284"
            cy="96"
            r="18"
            fill={`url(#${sheenId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
          />
          <circle
            cx="84"
            cy="278"
            r="13"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.2"
          />
        </g>
      )}

      {variant === "lens" && (
        /* Glassmorphic Camera Lens */
        <g filter={`url(#${shadowId})`}>
          {/* Extruded outer barrel */}
          <circle
            cx="172"
            cy="188"
            r="116"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.6"
          />
          {/* Outer frosted lens ring */}
          <circle
            cx="180"
            cy="180"
            r="116"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.4"
          />
          {/* Focus ring */}
          <circle
            cx="180"
            cy="180"
            r="88"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.46"
            strokeWidth="2"
          />
          {/* Aperture blades ring */}
          <polygon
            points="180,108 242,144 242,216 180,252 118,216 118,144"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Aperture blade lines */}
          <path
            d="M180 108 L208 156 M242 144 L212 194 M242 216 L184 214 M180 252 L152 204 M118 216 L148 166 M118 144 L176 146"
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Inner optical glass core */}
          <circle
            cx="180"
            cy="180"
            r="34"
            fill={accentColor}
            fillOpacity="0.28"
            stroke="#ffffff"
            strokeOpacity="0.74"
            strokeWidth="2.4"
          />
          {/* Specular optical flare */}
          <path
            d="M114 114 A94 94 0 0 1 206 88"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="168" cy="168" r="8" fill="#ffffff" fillOpacity="0.52" />
        </g>
      )}

      {variant === "loudspeaker" && (
        /* Glassmorphic Loud Speaker / Megaphone */
        <g filter={`url(#${shadowId})`} transform="rotate(-14 180 180)">
          {/* Extruded depth backplate */}
          <g transform="translate(-8, 8)">
            <path
              d="M78 148 L128 148 L244 84 L244 264 L128 200 L78 200 C66 200 58 190 58 178 L58 170 C58 158 66 148 78 148 Z"
              fill="#000000"
              fillOpacity="0.24"
              stroke={`url(#${rimId})`}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
          {/* Ergonomic glass handle */}
          <path
            d="M108 200 L138 200 L150 264 C152 274 144 282 134 282 L124 282 C114 282 108 274 106 264 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Main flared glass acoustic horn */}
          <path
            d="M78 148 L128 148 L244 84 L244 264 L128 200 L78 200 C66 200 58 190 58 178 L58 170 C58 158 66 148 78 148 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Inner acoustic bevel */}
          <path
            d="M132 158 L230 104 L230 244 L132 190 Z"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Front elliptical glass speaker rim */}
          <ellipse
            cx="244"
            cy="174"
            rx="16"
            ry="90"
            fill={`url(#${sheenId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
          />
          {/* Translucent glass soundwaves */}
          <path
            d="M276 138 C292 156 292 192 276 210"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M298 114 C322 146 322 202 298 234"
            stroke={accentColor}
            strokeOpacity="0.78"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Specular top edge highlight */}
          <path
            d="M84 156 L130 156 L228 102"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {variant === "play" && (
        /* Glassmorphic Video Play Button */
        <g filter={`url(#${shadowId})`}>
          {/* Extruded rounded glass frame */}
          <rect
            x="54"
            y="84"
            width="236"
            height="196"
            rx="46"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.6"
            transform="translate(-4, 8)"
          />
          {/* Frosted glass rounded-rectangle body */}
          <rect
            x="62"
            y="78"
            width="236"
            height="196"
            rx="46"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
          />
          {/* Inner glass bezel */}
          <rect
            x="76"
            y="92"
            width="208"
            height="168"
            rx="36"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          {/* Extruded 3D glass play triangle */}
          <path
            d="M150 124 L232 176 L150 228 Z"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.2"
            strokeLinejoin="round"
            transform="translate(-5, 6)"
          />
          <path
            d="M152 122 L234 176 L152 230 Z"
            fill={`url(#${bodyId})`}
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Specular highlight on play edge & top bezel */}
          <path
            d="M162 138 L162 214 L218 176"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M98 92 L220 92"
            stroke="#ffffff"
            strokeOpacity="0.68"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  )
}
