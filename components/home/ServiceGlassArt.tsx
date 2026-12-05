"use client"

import React from "react"

export type ServiceArtVariant =
  | "social"
  | "web"
  | "brand"
  | "cgi"
  | "pr"
  | "cinema"
  | "video"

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
        <linearGradient id={rimId} x1="18%" y1="12%" x2="86%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="32%" stopColor={accentColor} stopOpacity="0.65" />
          <stop offset="68%" stopColor={secondaryColor} stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id={bodyId} x1="10%" y1="88%" x2="88%" y2="12%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.42" />
          <stop offset="45%" stopColor={secondaryColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>

        <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="42%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.22" />
        </linearGradient>

        <radialGradient id={glowId} cx="45%" cy="62%" r="55%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.55" />
          <stop offset="55%" stopColor={secondaryColor} stopOpacity="0.16" />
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
            floodOpacity="0.22"
          />
        </filter>
      </defs>

      {/* Ambient glass refraction glow behind sculpture */}
      <ellipse cx="176" cy="202" rx="115" ry="96" fill={`url(#${glowId})`} />

      {variant === "web" && (
        /* Signature tilted 3D glass cursor arrow matching the reference aesthetic */
        <g filter={`url(#${shadowId})`} transform="translate(8, 2)">
          {/* Extruded glass depth backplate */}
          <path
            d="M112 52 L274 176 L208 192 L248 262 L212 282 L172 212 L134 268 Z"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.5"
            strokeLinejoin="round"
            transform="translate(-10, 8)"
          />
          {/* Main frosted acrylic cursor body */}
          <path
            d="M112 52 L274 176 L208 192 L248 262 L212 282 L172 212 L134 268 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Inner bevel facet */}
          <path
            d="M123 70 L255 171 L197 185 L236 254 L214 266 L175 197 L142 246 Z"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Specular liquid glass highlight along left & bottom bevel */}
          <path
            d="M124 76 L142 244 L173 196"
            stroke="#ffffff"
            strokeOpacity="0.58"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M214 264 L235 253 L206 202"
            stroke={accentColor}
            strokeOpacity="0.72"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {variant === "social" && (
        /* 3D Glass upward growth pulse / viral spark arrow */
        <g filter={`url(#${shadowId})`}>
          <path
            d="M180 54 L274 150 L226 150 L226 286 L134 286 L134 150 L86 150 Z"
            fill="#000000"
            fillOpacity="0.22"
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
            strokeLinejoin="round"
            transform="translate(-9, 9) rotate(-14 180 180)"
          />
          <g transform="rotate(-14 180 180)">
            <path
              d="M180 54 L274 150 L226 150 L226 286 L134 286 L134 150 L86 150 Z"
              fill={`url(#${bodyId})`}
              stroke={`url(#${rimId})`}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M180 74 L250 140 L214 140 L214 274 L146 274 L146 140 L110 140 Z"
              fill={`url(#${sheenId})`}
              stroke="#ffffff"
              strokeOpacity="0.32"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M146 272 L146 142 L112 142"
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        </g>
      )}

      {variant === "brand" && (
        /* 3D Glass faceted diamond / brand prism */
        <g filter={`url(#${shadowId})`}>
          <polygon
            points="180,46 282,144 180,312 78,144"
            fill="#000000"
            fillOpacity="0.22"
            stroke={`url(#${rimId})`}
            strokeWidth="2.4"
            strokeLinejoin="round"
            transform="translate(-10, 8)"
          />
          <polygon
            points="180,46 282,144 180,312 78,144"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <polygon
            points="180,46 232,144 180,312 128,144"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.36"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line
            x1="78"
            y1="144"
            x2="282"
            y2="144"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />
          <path
            d="M94 144 L180 62 L134 144 L180 292"
            stroke="#ffffff"
            strokeOpacity="0.52"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {variant === "cgi" && (
        /* 3D Glass isometric cube sculpture */
        <g filter={`url(#${shadowId})`}>
          <g transform="translate(-8, 8)">
            <polygon
              points="180,54 282,112 282,232 180,290 78,232 78,112"
              fill="#000000"
              fillOpacity="0.22"
              stroke={`url(#${rimId})`}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
          {/* Top face */}
          <polygon
            points="180,54 282,112 180,170 78,112"
            fill={`url(#${sheenId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Left face */}
          <polygon
            points="78,112 180,170 180,290 78,232"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Right face */}
          <polygon
            points="282,112 180,170 180,290 282,232"
            fill="#ffffff"
            fillOpacity="0.06"
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Inner suspended wireframe cube */}
          <polygon
            points="180,104 232,134 232,198 180,228 128,198 128,134"
            fill={accentColor}
            fillOpacity="0.14"
            stroke="#ffffff"
            strokeOpacity="0.48"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M180 170 L180 286 M82 114 L180 170"
            stroke="#ffffff"
            strokeOpacity="0.58"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {variant === "pr" && (
        /* 3D Glass broadcast orbital rings & core sphere */
        <g filter={`url(#${shadowId})`}>
          <circle
            cx="180"
            cy="180"
            r="108"
            fill="#000000"
            fillOpacity="0.18"
            stroke={`url(#${rimId})`}
            strokeWidth="3"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="108"
            ry="44"
            transform="rotate(-24 180 180)"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="2.8"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="108"
            ry="44"
            transform="rotate(24 180 180)"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.42"
            strokeWidth="2"
          />
          <circle
            cx="180"
            cy="180"
            r="38"
            fill={`url(#${bodyId})`}
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="2.4"
          />
        </g>
      )}

      {variant === "cinema" && (
        /* 3D Glass cinema aperture lens */
        <g filter={`url(#${shadowId})`}>
          <circle
            cx="180"
            cy="180"
            r="112"
            fill="#000000"
            fillOpacity="0.22"
            stroke={`url(#${rimId})`}
            strokeWidth="2.5"
            transform="translate(-8, 8)"
          />
          <circle
            cx="180"
            cy="180"
            r="112"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.2"
          />
          <circle
            cx="180"
            cy="180"
            r="76"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.42"
            strokeWidth="1.8"
          />
          <polygon
            points="180,118 234,149 234,211 180,242 126,211 126,149"
            fill="#000000"
            fillOpacity="0.22"
            stroke="#ffffff"
            strokeOpacity="0.58"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle
            cx="180"
            cy="180"
            r="26"
            fill={accentColor}
            fillOpacity="0.28"
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
        </g>
      )}

      {variant === "video" && (
        /* 3D Glass kinetic play prism */
        <g filter={`url(#${shadowId})`}>
          <path
            d="M116 74 L276 176 L116 278 Z"
            fill="#000000"
            fillOpacity="0.24"
            stroke={`url(#${rimId})`}
            strokeWidth="2.5"
            strokeLinejoin="round"
            transform="translate(-10, 9)"
          />
          <path
            d="M116 74 L276 176 L116 278 Z"
            fill={`url(#${bodyId})`}
            stroke={`url(#${rimId})`}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M132 100 L250 176 L132 252 Z"
            fill={`url(#${sheenId})`}
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M132 102 L132 250 L246 176"
            stroke="#ffffff"
            strokeOpacity="0.58"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  )
}
