export interface ProcessStep {
  number: string
  title: string
  description: string
  accentVar: string
  accentDarkVar: string
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  summary: string
  href: string
  accentVar: string
  isPlaceholder: boolean
}

export interface ToolGroup {
  label: string
  items: string[]
}

export interface FaqItem {
  id: string
  topic: string
  question: string
  answer: string
  isPlaceholder: boolean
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

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: "project-1",
    title: "[PLACEHOLDER: Featured Project Title]",
    category: "[PLACEHOLDER: Web App / Online Store]",
    summary:
      "[PLACEHOLDER: One short sentence describing what you built and the problem it solved.]",
    href: "[PLACEHOLDER: /work/project-1 or live URL]",
    accentVar: "var(--wm-amber)",
    isPlaceholder: true,
  },
  {
    id: "project-2",
    title: "[PLACEHOLDER: Mobile App Project Title]",
    category: "[PLACEHOLDER: iOS & Android App]",
    summary:
      "[PLACEHOLDER: One short sentence describing the mobile app and who uses it.]",
    href: "[PLACEHOLDER: /work/project-2 or store link]",
    accentVar: "var(--wm-violet)",
    isPlaceholder: true,
  },
  {
    id: "project-3",
    title: "[PLACEHOLDER: Website Project Title]",
    category: "[PLACEHOLDER: Business Website]",
    summary:
      "[PLACEHOLDER: One short sentence describing the site and its key outcome.]",
    href: "[PLACEHOLDER: /work/project-3 or live URL]",
    accentVar: "var(--wm-mint)",
    isPlaceholder: true,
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
    items: ["[PLACEHOLDER: Confirm mobile frameworks, e.g. React Native, Flutter, Swift, Kotlin]"],
  },
  {
    label: "Backend & Data",
    items: ["[PLACEHOLDER: Confirm backend & database stack, e.g. Node.js, PostgreSQL, Supabase]"],
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "timeline",
    topic: "Timeline",
    question: "How long does a website or mobile app usually take?",
    answer:
      "[PLACEHOLDER: Add your typical timeline ranges for business websites, web apps, and mobile apps.]",
    isPlaceholder: true,
  },
  {
    id: "cost",
    topic: "Cost",
    question: "How do you price web and mobile projects?",
    answer:
      "[PLACEHOLDER: Add your pricing structure (fixed scope, milestones, or starting range) and what is included.]",
    isPlaceholder: true,
  },
  {
    id: "ownership",
    topic: "Ownership",
    question: "Who owns the code, designs, and app store accounts?",
    answer:
      "You own the final code, design files, and accounts once the project is paid in full. [PLACEHOLDER: Confirm if there are any licensing notes or exceptions.]",
    isPlaceholder: true,
  },
  {
    id: "support",
    topic: "Support",
    question: "What happens after launch if we need updates or fixes?",
    answer:
      "[PLACEHOLDER: Add your post-launch bug-fix window, maintenance options, or ongoing support terms.]",
    isPlaceholder: true,
  },
  {
    id: "platforms",
    topic: "Platforms",
    question: "Do you build for iOS, Android, and the web together?",
    answer:
      "Yes — we can build a web product, a mobile app for iOS and Android, or both sharing one backend. [PLACEHOLDER: Confirm whether you build native, cross-platform, or both.]",
    isPlaceholder: true,
  },
]
