export interface ProcessStep {
  number: string
  title: string
  description: string
  accentVar: string
  accentDarkVar: string
}

export interface ToolGroup {
  label: string
  items: string[]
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

export const TOOL_GROUPS: ToolGroup[] = [
  {
    label: "Web & Interface",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Motion & Interaction",
    items: ["Framer Motion", "GSAP", "Lenis"],
  },
  {
    label: "Mobile Apps",
    items: [
      "[PLACEHOLDER: Confirm mobile frameworks, e.g. React Native, Flutter, Swift, Kotlin]",
    ],
  },
  {
    label: "Backend & Data",
    items: [
      "[PLACEHOLDER: Confirm backend & database stack, e.g. Node.js, PostgreSQL, Supabase]",
    ],
  },
]
