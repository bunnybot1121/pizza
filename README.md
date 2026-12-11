# Pizzana — Official Commercial Website (Sector 7, Kharghar)

A Next.js 15 TypeScript static web application designed and reconstructed for **Pizzana** (Shop No. 19, Swarna Society, Sector 7, Kharghar, Navi Mumbai) drawing design choreography, typography proportion, and interactive scroll mechanics from the `salttcafe.com` reference while establishing an unmistakable **Signature Yellow · Warm Cream · Charcoal** brand identity for Pizzana.

> [!IMPORTANT]
> **Status Notice:** Do NOT deploy publicly or print permanent Table QR tents until the business owner updates `siteUrl` in [`src/config/cafe.config.ts`](src/config/cafe.config.ts) with the confirmed production domain and verifies the items listed in [`docs/CLIENT_VERIFICATION.md`](docs/CLIENT_VERIFICATION.md).

---

## 1. Architecture Traceability (Saltt Café Baseline → Pizzana)

### Preserved From Reference Architecture
- Editorial asymmetrical split Hero (`100svh`), organic left edge SVG curve, rotating scalloped stamp seal, and 4-column highlighted bottom strip ([HeroSection.tsx](src/components/sections/HeroSection.tsx)).
- Artisanal variable display serif (`Fraunces` Roman & Italic with `SOFT: 100`) paired with humanist sans (`Plus Jakarta Sans`) self-hosted in `/public/fonts/`.
- Opening splash wave-reveal choreography opening seamlessly into staggered Hero entrances ([OpeningCurtain.tsx](src/components/brand/OpeningCurtain.tsx)).
- 3D fanned card stack carousel with keyboard arrows, drag physics, and background category outlines ([HighlightsCarousel.tsx](src/components/sections/HighlightsCarousel.tsx)).
- Auto-advancing chapter tabs (`01–04`), stroke-drawn sticker badges, count-up facts, and draggable 3D arch stage ([StoryShowcase.tsx](src/components/sections/StoryShowcase.tsx), [InteractiveTastingStage.tsx](src/components/sections/InteractiveTastingStage.tsx)).
- Alternating arch/bowl drag-inertia horizontal food marquee with custom desktop `Drag` cursor ([CoffeeMarquee.tsx](src/components/sections/CoffeeMarquee.tsx)).
- Live timezone-aware Open/Closed indicator, scroll-velocity swinging hanging door board (`we're open` / `sorry, we're closed`), and copyable address row ([FindUsSection.tsx](src/components/sections/FindUsSection.tsx)).
- Scalloped cream awning, Sand-to-Charcoal scroll wash, and large watermark footer ([SiteFooter.tsx](src/components/layout/SiteFooter.tsx)).

### Redesigned Specifically for Pizzana
- **Palette & Contrast:** Re-themed around Signature Yellow (`#FFC928`), Warm Cream (`#FFF5DF`), Charcoal (`#191919`), Tomato Red (`#C63226`), and Basil Green (`#36583B`) in [`src/styles/tokens.css`](src/styles/tokens.css).
- **Opening Brush-Paint Sequence:** Reimagined splash screen featuring `#FFC928` yellow SVG brush ribbons, animated circular halo rings, and our illustrated brick-oven & slice medallion (`hasPlayedPizzanaIntro` guard prevents replay across internal route links).
- **Original Illustrated Identity & Platform Marks:** Created Pizzana's bespoke woodcut-and-gouache crest and food medallions (`/images/brand/pizzana-crest.webp`, `/images/brand/sticker-*.webp`, `public/icon.png`), official Google Maps, District by Zomato, and Swiggy marks (`PlatformLogos.tsx`), and dual Veg (`●`) / Non-Veg (`▲`) FSSAI markers.
- **Commercial Navigation & Mobile Action Bar:** Updated routes (`Home`, `Menu`, `/#about`, `/gallery`, `/#find-us`, `Order on Swiggy`) plus fixed compact bottom mobile bar (`Menu`, `Directions`, `Call`, `Order`) in [`MobileActionBar.tsx`](src/components/layout/MobileActionBar.tsx).
- **Diet-Aware Menu & Guarded Table QR:** Added `Veg Only` / `Non-Veg` toggles, `Small / Medium / Large` variant pills, `"Back to Home"` link, and placeholder-domain protection in [`QrMenuModal.tsx`](src/components/ui/QrMenuModal.tsx).
- **Genuine Client Food Photography:** Integrated all **18 client-supplied pizza & table images** (`public/images/pizzana_*.webp`) and regenerated `og-cover.webp` from real photography.

### Removed Cleanly
- Removed all Saltt Café / placeholder coffee shop copy, `Hearth & Crumb` naming, green pure-veg exclusivity badge, coffee cup / bean / croissant doodles (`CafeDoodles.tsx`), and non-pizzeria stock photos (`gen_coffee.webp`, `gen_momos.webp`, `gen_burger.webp`, `gen_fries.webp`, `gen_pasta.webp`, `gen_cooler.webp`, `gen_lounge.webp`, `gen_ambience_lounge.webp`).
- Removed fabricated testimonials (`items` array) and unverified WhatsApp / Instagram / Email placeholders.

---

## 2. Unverified Items, Client Assets & Owner Approvals

Full breakdown lives in:
- [`docs/CLIENT_VERIFICATION.md`](docs/CLIENT_VERIFICATION.md) — Unconfirmed dine-in menu card prices, `11:45 PM` vs `1:00 AM` Friday closing hour discrepancy, `074000 66464` vs `+91 84240 11794` telephone difference, official Instagram/WhatsApp/Email channels, and production domain.
- [`docs/ASSET_REQUIREMENTS.md`](docs/ASSET_REQUIREMENTS.md) — Status of all 18 integrated client images vs remaining folded sandwich & lava dessert placeholders and needed interior storefront shots + official logo vector.
- [`docs/QA_REPORT.md`](docs/QA_REPORT.md) — Complete 7-viewport Playwright QA results (`0` errors, `0` overflow across `1920px–360px`).
- [`docs/SEO_REPORT.md`](docs/SEO_REPORT.md) — Restaurant/Menu JSON-LD & Google Search Console setup checklist.
- [`docs/BRAND_GUIDELINES.md`](docs/BRAND_GUIDELINES.md) — Tokens, contrast guidelines, typography & motion rules.

---

## 3. Commands & Local Development

Requires Node.js 18+ and npm.

```bash
# Install dependencies (clean install)
npm install

# Run development server (http://localhost:3000)
npm run dev

# Run TypeScript verification
npx tsc --noEmit

# Build static production export into out/
npm run build
```

All business info, hours, menu items, links, and slides live in [`src/config/cafe.config.ts`](src/config/cafe.config.ts) for fast client updates without touching components.
