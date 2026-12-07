# Unused Files & Code Audit

Static dependency-graph and ESLint audit of the `glintfox-website` repository starting from all Next.js App Router entry points (`app/layout.tsx`, `app/page.tsx`, `app/contact/page.tsx`, `app/our-story/page.tsx`, `app/services/page.tsx`, `app/services/[slug]/page.tsx`).

---

## 1. Unused Component Files (16 files)

### Completely Unreferenced (15 files)
None of these files are imported anywhere in the active Next.js route graph:

| File | Notes |
| :--- | :--- |
| `components/BrandLogos.tsx` | Legacy brand logos section (replaced by `components/home/AgencyBrandLogos.tsx`) |
| `components/BrandLogosColored.tsx` | Unused colored variant of brand logos |
| `components/Carousel.tsx` | Legacy 3D services carousel |
| `components/FeaturedWork.tsx` | Legacy featured work section |
| `components/Hero.tsx` | Legacy hero section (replaced by `components/home/AgencyHero.tsx`) |
| `components/MobileCarousel.tsx` | Legacy mobile carousel |
| `components/PhotoGallery.tsx` | Unreferenced photo gallery component |
| `components/ScrollImageExpand.tsx` | Unreferenced scroll image expand effect |
| `components/ScrollTextReveal.tsx` | Unreferenced scroll text reveal component |
| `components/Services.tsx` | Legacy services section (replaced by `components/home/AgencyServicesStack.tsx`) |
| `components/Testimonials.tsx` | Legacy testimonials section (replaced by `components/home/AgencyTestimonials.tsx`) |
| `components/WhyUs.tsx` | Legacy root `WhyUs` (Our Story uses `components/our-story/WhyUs.tsx`) |
| `components/cinematography/StatCounter.tsx` | Unreferenced stats counter in `cinematography/` |
| `components/home/Hero2.tsx` | Unused alternate home hero |
| `components/perspective-tunnel-hero.tsx` | Unreferenced WebGL/perspective hero |

### Imported but Commented Out / Never Rendered (1 file)

| File | Notes |
| :--- | :--- |
| `components/SmokeCursor.tsx` | Imported in `app/layout.tsx` (line 4), but `<SmokeCursor />` is commented out (line 44) |

---

## 2. Unused Exports in Active Data Files

### `lib/agencyData.ts`
Only `AUDIT_INTERESTS` and `CONTACT_INFO` are imported by active components (`AgencyExperience.tsx`, `AgencyContactForm.tsx`). The following **7 exports** are unused:

- `NAV_LINKS` (Header defines its own local `NAV_LINKS`)
- `AGENCY_PILLARS`
- `FEATURED_CASES`
- `EXPERTISE_COLUMNS`
- `CLIENT_TESTIMONIALS` (`AgencyTestimonials.tsx` defines its own local `CLIENT_TESTIMONIALS`)
- `CLIENT_PORTFOLIO_LOGOS`
- `CLIENT_BRANDS`

---

## 3. Unused Imports & Variables Inside Active Files

Verified via ESLint (`@typescript-eslint/no-unused-vars`):

| File | Line | Unused Symbol |
| :--- | :--- | :--- |
| `app/layout.tsx` | 4 | `SmokeCursor` (imported, JSX commented out) |
| `components/home/AgencyBrandLogos.tsx` | 47 | `portfolioLogoAssets` |
| `components/layout/Header.tsx` | 61 | `hoveredIdx` (state written, never read) |
| `components/ScrollTiltedZoomGallery.tsx` | 35 | `isMobile` parameter in `getCardDimensions` |
| `components/services/BrandDesignPage.tsx` | 7 | `LayoutTemplate` |
| `components/services/CgiAnimationPage.tsx` | 9 | `Maximize`, `Globe` |
| `components/services/DvcMarketingPage.tsx` | 9 | `Target` |
| `components/services/PrManagementPage.tsx` | 7 | `Newspaper`, `FileText`, `Globe`, `TrendingUp`, `MessageSquare` |
| `components/services/WebDevelopmentPage.tsx` | 4, 9 | `motion`, `Shield`, `Wrench` |

---

## 4. Unused CSS Classes & Keyframes in `app/globals.css`

Not referenced by any active page or component:

- `@keyframes marquee` & `.animate-marquee`
- `@keyframes marquee-reverse` & `.animate-marquee-reverse`
- `body.custom-cursor-active`
- `.custom-cursor-ring` (and `.custom-cursor-ring.hovered`)
- `.no-scrollbar`
- `.text-gradient-cobalt`

---

## 5. Unused `package.json` Dependencies

| Package | Status |
| :--- | :--- |
| `@react-three/drei` | Never imported in any active file |
| `@react-three/fiber` | Never imported in any active file |
| `react-markdown` | Never imported in any active file |
| `remark-gfm` | Never imported in any active file |
| `webgl-fluid-enhanced` | Only imported by disabled `components/SmokeCursor.tsx` |

---

## Suggested Cleanup Order

1. Remove the 15 unreferenced files in `components/` (and `components/SmokeCursor.tsx` + its import in `app/layout.tsx` if not needed).
2. Trim the 7 unused exports from `lib/agencyData.ts`.
3. Clean up the unused imports/variables listed in Section 3.
4. Remove the unused CSS rules from `app/globals.css`.
5. Uninstall the 5 unused packages from `package.json` (`npm uninstall @react-three/drei @react-three/fiber react-markdown remark-gfm webgl-fluid-enhanced`).
