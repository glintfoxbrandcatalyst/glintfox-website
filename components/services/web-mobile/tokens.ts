import type React from "react"

/**
 * Scoped colour tokens for the Web & Mobile Development service page.
 * Applied as CSS custom properties on the page root so shapes, panels,
 * and process steps never rely on scattered hex literals.
 */
export const WEB_MOBILE_TOKENS = {
  // Existing blue palette (signature line, "enjoy" highlight, primary CTA, code brackets)
  "--wm-blue": "#3a82a4",
  "--wm-blue-light": "#6ec2e8",
  "--wm-blue-dark": "#132a38",
  "--wm-blue-rich": "#4da4cc",

  // Coral (cursor shape, step 01)
  "--wm-coral": "#FF7A59",
  "--wm-coral-rich": "#FF5E36",
  "--wm-coral-dark": "#361811",
  "--wm-coral-light": "#FFA48D",

  // Amber (browser shape, web panel, step 02)
  "--wm-amber": "#F5B849",
  "--wm-amber-rich": "#F2A51F",
  "--wm-amber-dark": "#33260D",
  "--wm-amber-light": "#FAD48A",

  // Mint (toggle shape, step 03)
  "--wm-mint": "#5ED3A3",
  "--wm-mint-rich": "#3BC48D",
  "--wm-mint-dark": "#113024",
  "--wm-mint-light": "#93E4C2",

  // Violet (phone shape, mobile panel, step 04)
  "--wm-violet": "#8B7CFF",
  "--wm-violet-rich": "#7260FF",
  "--wm-violet-dark": "#1F1A3D",
  "--wm-violet-light": "#B4AAFF",
} as React.CSSProperties
