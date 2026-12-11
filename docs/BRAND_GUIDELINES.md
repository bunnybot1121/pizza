# Pizzana — Brand & Design Guidelines

This document defines the brand identity, colour usage, typography hierarchy, illustration principles, and motion discipline applied across the **Pizzana** (Sector 7, Kharghar, Navi Mumbai) website reconstruction.

---

## 1. Brand Personality

- **Voice:** Energetic, approachable, neighbourhood-anchored, crisp, never gimmicky or over-written.
- **Visual Direction:** Editorial Contemporary Pizzeria inspired by the spatial composition, tactile motion, and restraint of the `salttcafe.com` reference architecture while unmistakably styled for Pizzana.
- **Guardrails:** Zero glassmorphism cards, zero neon glows, zero generic SaaS layouts, and zero unverified claims about heritage or recipes.

---

## 2. Colour System & Contrast Rules

Defined centrally in [tokens.css](file:///c:/Users/Sachin/pizzaan/src/styles/tokens.css) and mirrored inside [cafe.config.ts](file:///c:/Users/Sachin/pizzaan/src/config/cafe.config.ts).

| Token | CSS Variable | Hex | Role & Usage Rule |
|---|---|---|---|
| **Signature Yellow** | `--brand-yellow` | `#FFC928` | Dominant accent: opening paint splash, Hero feature ribbon, dish price badges, squiggle underline, focus rings, active nav pill, QR warning banner, mobile primary CTA. Never cover every full section in solid yellow. |
| **Warm Cream** | `--surface-canvas` / `--brand-cream` | `#FFF5DF` | Primary editorial page canvas and text ink on Charcoal surfaces (`17.4:1` contrast against `#191919`). |
| **Warm Sand** | `--surface-muted` | `#F5E6C4` | Secondary subtle backgrounds, arch frame mats, footer transition top apron. |
| **Card Cream** | `--surface-card` | `#FFFDF6` | Elevated menu cards, feedback cards, secondary inputs. |
| **Charcoal Black** | `--brand-charcoal` / `--ink-primary` | `#191919` | Primary typography ink, hairline outlines (`1.5px solid`), sticky top navigation, mobile bottom bar, dark footer. **Mandatory dark ink whenever text sits on `#FFC928` yellow (`12.2:1` AAA contrast).** |
| **Tomato Red** | `--brand-tomato` / `--status-closed` | `#C63226` | Non-Vegetarian FSSAI triangle square indicator, closed status sign fill (`#FFFFFF` ink on `#C63226`), subtle pepperoni crest dot. |
| **Basil Green** | `--brand-basil` / `--status-open` | `#36583B` | Vegetarian FSSAI circle square indicator, Open sign fill (`#FFFFFF` ink + `#FFC928` underline wave), live Open status pill. |

---

## 3. Typography System (Strictly 2 Self-Hosted Families)

Self-hosted in [globals.css](file:///c:/Users/Sachin/pizzaan/src/styles/globals.css) and preloaded inside [layout.tsx](file:///c:/Users/Sachin/pizzaan/src/app/layout.tsx):

1. **Display (`--font-display`):** `Fraunces` (`Fraunces-Variable.woff2` `121,016 B` + `Fraunces-Italic-Variable.woff2` `149,720 B`, weights `400–900`, `SOFT: 100, WONK: 0`)
   - Editorial serif headlines with strategic italic accents (`Good mood, great pizza.`, `Signature Selections`, `Pizzana Digital Menu`, `Hot out of the deck, right here in Sector 7.`), card prices, wordmark lockup, and oversized footer watermark.
   - Fluid responsive `h1` measured sizes: `82.4px` at `1920px`, `77.4px` at `1440px`, `61.92px` at `1280px`, `55.296px` at `1024px`, `59.2px` at `768px`, `42.12px` at `390px`, `39.2px` at `360px`.
2. **Body & UI (`--font-sans`):** `Plus Jakarta Sans` (`PlusJakartaSans-Variable.woff2` `27,348 B` + `PlusJakartaSans-Italic-Variable.woff2` `29,600 B`, weights `400–700`)
   - Menu descriptions, variant chips (`Small / Medium / Large`), navigation links, buttons, hours rows, and address blocks.

---

## 4. Illustrated Identity & Platform Marks System

- **Logo Lockup:** [BrandLogo.tsx](file:///c:/Users/Sachin/pizzaan/src/components/brand/BrandLogo.tsx) + [icon.png](file:///c:/Users/Sachin/pizzaan/public/icon.png) — Original woodcut-and-gouache Pizzana brick-oven & cheese-slice medallion (`/images/brand/pizzana-crest.webp`) paired with `Fraunces` editorial `Pizzana` typography and `SECTOR 7 · KHARGHAR` subtitle. *Replace with official vector logo file once supplied by the owner.*
- **Gourmet Spot Illustrations:** [PizzaDoodles.tsx](file:///c:/Users/Sachin/pizzaan/src/components/brand/PizzaDoodles.tsx) pairs subtle structural placeholders (`PizzaWheelPlaceholder`) with 8 coordinated transparent `.webp` studio emblems (`/images/brand/sticker-*.webp`) across `HeroSection`, `StoryShowcase`, `CoffeeMarquee`, `MenuExperience`, and desktop margins in `SiteFooter`.
- **Official Partner Marks:** [PlatformLogos.tsx](file:///c:/Users/Sachin/pizzaan/src/components/brand/PlatformLogos.tsx) renders official **Google Maps**, **District by Zomato** (`district-official.webp`), and **Swiggy** badges cleanly across `ReviewsSection`, `FindUsSection`, and `SiteFooter`.
- **Dietary Badges:** `.pz-diet-mark--veg` and `.pz-diet-mark--non-veg` CSS primitives ensure consistent Indian FSSAI-style visual classification across Heroes, Signature Highlights, and the full Digital Menu.

---

## 5. Motion & Interaction Architecture

- **Opening Sequence:** [OpeningCurtain.tsx](file:///c:/Users/Sachin/pizzaan/src/components/brand/OpeningCurtain.tsx) sweeps SVG `strokeDashoffset` ribbons across a `#FFC928` yellow curtain with the hand-drawn slice crest, lifting smoothly to unveil the staggered Hero entrance. Runs once per browser load/refresh (never replays during internal Next.js client navigation) and skips automatically under `prefers-reduced-motion`.
- **Scroll Choreography:** Preserves Saltt Café’s masked line rises (`.hc-*-mask`), the interactive 3D tilt-and-spin arch showcase ([InteractiveTastingStage.tsx](file:///c:/Users/Sachin/pizzaan/src/components/sections/InteractiveTastingStage.tsx)), inertia drag marquee ([CoffeeMarquee.tsx](file:///c:/Users/Sachin/pizzaan/src/components/sections/CoffeeMarquee.tsx)), ScrollTrigger velocity-driven swinging hanging sign ([FindUsSection.tsx](file:///c:/Users/Sachin/pizzaan/src/components/sections/FindUsSection.tsx)), and scrubbed Sand-to-Charcoal footer entrance ([SiteFooter.tsx](file:///c:/Users/Sachin/pizzaan/src/components/layout/SiteFooter.tsx)).
