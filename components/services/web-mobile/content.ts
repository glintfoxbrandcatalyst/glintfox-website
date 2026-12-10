export interface ProcessStep {
  number: string
  title: string
  description: string
  accentVar: string
  accentDarkVar: string
}

export interface QualityStandard {
  label: string
  detail: string
  accentVar: string
}

export const WEB_CAPABILITIES = [
  "Business websites",
  "Web apps",
  "Online stores",
] as const

export const MOBILE_CAPABILITIES = [
  "iOS and Android apps",
  "Cross-platform apps",
  "App backends",
] as const

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn how your business works, who will use the product, and what needs to ship first.",
    accentVar: "var(--wm-coral)",
    accentDarkVar: "var(--wm-coral-dark)",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We map every screen and interaction in clear layouts so you can test the flow before code begins.",
    accentVar: "var(--wm-amber)",
    accentDarkVar: "var(--wm-amber-dark)",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We write clean, maintainable code for web and mobile, sharing working builds along the way.",
    accentVar: "var(--wm-mint)",
    accentDarkVar: "var(--wm-mint-dark)",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test across real devices, handle store or domain release, and stay close after go-live.",
    accentVar: "var(--wm-violet)",
    accentDarkVar: "var(--wm-violet-dark)",
  },
]

export const QUALITY_STANDARDS: QualityStandard[] = [
  {
    label: "Fast on real devices",
    detail:
      "Pages and app screens open quickly on everyday phones and slower connections, not just studio Wi-Fi.",
    accentVar: "var(--wm-coral)",
  },
  {
    label: "Made for every screen",
    detail:
      "Layouts adapt cleanly from compact phones to wide desktop monitors with comfortable tap targets throughout.",
    accentVar: "var(--wm-amber)",
  },
  {
    label: "Clear and accessible",
    detail:
      "Structured so visitors find what they need quickly, keyboard and screen-reader navigation work properly, and search engines read every page clearly.",
    accentVar: "var(--wm-mint)",
  },
  {
    label: "Yours to own and grow",
    detail:
      "Clean handoff with full ownership of your code, designs, and accounts, ready for future features whenever you need them.",
    accentVar: "var(--wm-violet)",
  },
]
