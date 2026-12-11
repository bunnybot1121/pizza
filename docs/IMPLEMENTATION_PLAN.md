# Implementation Plan — Reconstructed Commercial Café Website

## 1. Design Direction & Brand Adaptation Strategy

- **Aesthetic Direction:** Warm artisanal print-editorial café — tactile `1.5px` roasted-umber hairlines, recurring arch/bowl/pill geometry, scalloped awning transition, hand-drawn botanical/coffee SVG illustrations, and restrained scroll/hover choreography.
- **Color & Typography:** Warm Oat Porcelain (`#FBF7F0`), Toasted Linen (`#EFE6D5`), Deep Roasted Roast (`#241712`), Honeyed Saffron (`#ECCE8E`), Terracotta Blush (`#DFAD9B`), paired with genuine **`Fraunces`** (soft variable display serif) + **`Plus Jakarta Sans`** (clean geometric UI body) — resolving the reference site's accidental `Oswald !important` override.
- **Client Brand Configuration (`src/config/cafe.config.ts`):**
  - Placeholder Brand Identity: **`Hearth & Crumb`** *(clearly labelled configurable placeholder for the commercial client — zero fabricated real-world street address, phone, ratings, or legal claims)*.
  - All brand identity fields (name, tagline, SVG emblem, signature tokens, hero slides, menu categories/items/addons/prices, story chapters, showcase cards, sample testimonials clearly marked as illustrative previews, address/phone/WhatsApp/Google Maps URL/hours/ordering CTA integration hook, and SEO metadata) live in a single typed config module (`src/config/cafe.config.ts`).

---

## 2. Technology Stack (Evidence-Driven & Minimal)

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js (App Router, `output: 'export'`) + React 19 + TypeScript (strict)** | True static HTML per route (`/`, `/menu`, `/our-story`, `/ambience`) for instant First Paint, crawlable semantic headings, crawlable menu items, canonical tags, `sitemap.ts`, and `robots.ts` — eliminating the reference site's pure-CSR blank HTML limitation |
| Styling | **Centralized CSS Design Tokens (`tokens.css`) + Modular Scoped Component CSS** | Faithful to the reference architecture's crisp hairlines, organic CSS clip-paths, dotted leaders, and `clamp()` typography with zero framework CSS bloat |
| Motion | **GSAP 3 + ScrollTrigger** (`gsap`) | Matches the reference site's exact animation engine cleanly; no overlapping Framer Motion or Lenis packages |
| Icons | **Lucide React** (`lucide-react`) + Custom Original Café SVGs | Standard accessible UI glyphs alongside original bespoke food/coffee doodles, scalloped awning, festoon bulbs, and hanging sign |
| Interactive Centerpiece | **Lightweight Interactive 3D-Perspective Layered Tasting Stack** (CSS 3D / Pointer Inertia + Chapter Morph) | Delivers the tactile `"Drag to spin"` chapter-reactive showcase of `#our-story` at `< 12 KB` JS instead of eagerly fetching a `31.3 MB` `.glb` on every route |
| Assets | **Self-hosted `.woff2` fonts + optimized `.webp` images** | Zero third-party font CSS blocking and `< 120 KB` images instead of `1.5 MB` raw DSLR JPEGs |

*(Dependencies to install: `next`, `react`, `react-dom`, `gsap`, `lucide-react`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node` — and `playwright` or existing Python Playwright for QA/screenshots.)*

---

## 3. Target Directory & File Architecture

```text
c:\Users\Sachin\pizzaan\
├── docs/
│   ├── REFERENCE_ANALYSIS.md
│   ├── DESIGN_SYSTEM.md
│   ├── COMPONENT_INVENTORY.md
│   ├── ANIMATION_BLUEPRINT.md
│   ├── ASSET_MANIFEST.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── SEO_REPORT.md
│   ├── PERFORMANCE_REPORT.md
│   ├── QA_REPORT.md
│   └── screenshots/
│       ├── reference/
│       └── reconstructed/
├── public/
│   ├── fonts/                   # Local Fraunces + Plus Jakarta Sans .woff2
│   └── images/                  # Compressed WebP placeholder café & dish visuals
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root HTML, fonts, OpeningCurtain, Header, Footer, global JSON-LD
│   │   ├── page.tsx             # Home: Hero, Highlights, Story, Showcase, Reviews, FindUs
│   │   ├── menu/page.tsx        # Digital Menu + Menu Schema + QR menu share modal
│   │   ├── our-story/page.tsx   # Story Showcase page
│   │   ├── ambience/page.tsx    # Festoon Wall Gallery + Lightbox
│   │   ├── robots.ts            # Crawlable robots.txt
│   │   └── sitemap.ts           # XML sitemap covering all public routes
│   ├── config/
│   │   ├── types.ts             # Strict TypeScript interfaces for entire café brand & menu
│   │   └── cafe.config.ts       # Single source of truth for client adaptation
│   ├── styles/
│   │   ├── tokens.css           # Design tokens & theme CSS custom properties
│   │   └── globals.css          # Reset, typography scale, focus rings, reduced motion
│   ├── lib/
│   │   ├── hours.ts             # Timezone-aware live open/closed calculation
│   │   └── seo.ts               # Metadata & CafeOrCoffeeShop / Menu JSON-LD builders
│   └── components/
│       ├── brand/
│       │   ├── BrandLogo.tsx    # Original SVG emblem + wordmark
│       │   ├── CafeDoodles.tsx  # Original hand-drawn botanical/coffee SVG illustrations
│       │   └── OpeningCurtain.tsx
│       ├── layout/
│       │   ├── SiteHeader.tsx   # Fixed top bar, sliding hover pill, mobile drawer
│       │   ├── SiteHeader.css
│       │   ├── SiteFooter.tsx   # Scalloped awning, magnetic socials, watermark
│       │   └── SiteFooter.css
│       ├── sections/
│       │   ├── HeroSection.tsx / HeroSection.css
│       │   ├── HighlightsCarousel.tsx / HighlightsCarousel.css
│       │   ├── StoryShowcase.tsx / StoryShowcase.css
│       │   ├── InteractiveTastingStage.tsx   # Lightweight drag-to-orbit layered craft stage
│       │   ├── CoffeeMarquee.tsx / CoffeeMarquee.css
│       │   ├── ReviewsSection.tsx / ReviewsSection.css
│       │   ├── FindUsSection.tsx / FindUsSection.css
│       │   ├── MenuExperience.tsx / MenuExperience.css
│       │   └── AmbienceGallery.tsx / AmbienceGallery.css
│       └── ui/
│           ├── PillButton.tsx   # Reusable bottom-up sweep pill CTA
│           └── QrMenuModal.tsx  # Commercial QR-code / shareable menu modal (no fake ordering)
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## 4. Reference Defects Explicitly Fixed in Reconstruction

1. **Typographic Integrity:** True `Fraunces` display serif + `Plus Jakarta Sans` UI body without `!important` overrides, fixing clipped footer watermark and restoring warm editorial contrast.
2. **Eliminated Runtime Errors:** Clean GSAP ticker integration in `CoffeeMarquee` (fixing reference's `par is not defined` loop crash).
3. **Eliminated 31.3 MB GLB Eager Preload:** Replaced heavy Three.js GLB with a crisp, GPU-composited interactive layered perspective showcase (`< 12 KB`).
4. **Sticky Bar Stacking on `/menu`:** Proper `--sticky-sub-top` offset so the Menu Collection switcher and Category Anchor bar never collide vertically.
5. **Hanging Sign / Map Clearance on `#find-us`:** Clean architectural map card/embed wrapper with directional CTA and non-overlapping hanging open/closed sign.
6. **Accessibility Hardening:** `>= 44×44px` effective touch targets on hero slide dots & close buttons, proper `role="dialog" aria-modal="true"` focus management on modals/lightboxes/drawers, semantic `<h1>` on every route (fixing reference `/menu`, `/our-story`, `/ambience` missing `<h1>`), and full `prefers-reduced-motion: reduce` support across both CSS and GSAP timelines.

---

## 5. Verification Plan

1. **Build & Typecheck:** `npx tsc --noEmit` + `npm run build` (static export).
2. **SEO & Schema Validation:** Verify rendered HTML across all 4 routes (`h1` uniqueness, canonical URLs, OpenGraph, `sitemap.xml`, `robots.txt`, JSON-LD parse).
3. **Browser QA & Visual Comparison:** Serve production `out/` locally and inspect with Playwright at all 7 viewports (`1920×1080`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `390×844`, `360×800`), testing all interactive states, console errors (`0` allowed), horizontal overflow (`0` allowed), keyboard navigation, and mobile drawer.
4. **Performance & Accessibility Telemetry:** Measure Core Web Vitals (`LCP`, `CLS`, `INP`, transfer payload, bundle size) and DOM accessibility checks, writing `SEO_REPORT.md`, `PERFORMANCE_REPORT.md`, and `QA_REPORT.md`.
