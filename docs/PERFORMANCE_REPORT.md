# Pizzana — Performance Preservation & Asset Report (`PERFORMANCE_REPORT.md`)

**Test Methodology & Limitations Disclosure:**
- **Production Bundle Stats:** Captured directly from `next build` (`Next.js 15.5.29` static export).
- **Runtime Metrics (Lab Localhost Chromium):** Measured using Playwright headless Chromium + `PerformanceObserver` (`LCP`, `FCP`, `CLS`, `DOMContentLoaded`, `load`, resource transfer bytes) against the local static build (`out/`).
- **Not Available Offline:** `npx --no-install lighthouse` is not installed offline (`HTTP 403` from npm registry in sandbox), and real-user CrUX field metrics (`INP`) require live deployed traffic via Google PageSpeed Insights / Search Console. No Lighthouse or field scores were fabricated.

---

## 1. Production Build Bundle Sizes (`npm run build`)

| Route / Artifact | Route First-Load Additions | Total First Load JS |
|---|---:|---:|
| `/` (Homepage) | `15.4 kB` | `181 kB` |
| `/menu` | `5.51 kB` | `166 kB` |
| `/about` | `181 B` | `163 kB` |
| `/gallery` | `139 B` | `164 kB` |
| `/ambience` (`noindex`) | `139 B` | `164 kB` |
| `/our-story` (`noindex`) | `181 B` | `163 kB` |
| Shared First Load JS (`chunks`) | — | **`103 kB`** |

---

## 2. Local Headless Chromium Runtime Comparison (Before vs. After)

| Route | Metric | Before | After | Change / Notes |
|---|---|---:|---:|---|
| **`/`** | Largest Contentful Paint (`LCP`) | `1,620 ms` | **`1,000 ms`** | `-620 ms` locally (`<link rel="preload" as="image" fetchPriority="high">` on hero slide 1) |
| **`/`** | First Contentful Paint (`FCP`) | `1,620 ms` | **`1,000 ms`** | Within `<= 2.5s` LCP target in local Chromium lab test |
| **`/`** | Cumulative Layout Shift (`CLS`) | `0` | **`0`** | Explicit `width`/`height` on all 42 previously un-sized homepage photos |
| **`/`** | Image Transfer at Load (`imgBytes`) | `1,449,492 B` | **`1,186,904 B`** | `-262,588 B` (`-18.1%`) |
| **`/menu`** | `LCP` / `FCP` | `156 ms` / `156 ms` | `228 ms` / `228 ms` | Sub-250ms local static response (`CLS: 0`) |
| **`/menu`** | JS Transfer (`jsBytes`) | `613,127 B` | `616,417 B` | Minimal `+3.3 kB` delta (Share handler + dimension lookup) |
| **`/about`** | `LCP` / `CLS` / `imgBytes` | `132 ms` / `0` / `756,602 B` | `252 ms` / `0` / `376,154 B` | Lazy marquee optimization reduced eager image bytes at load |
| **`/gallery`** | `LCP` / `CLS` / `imgBytes` | `100 ms` / `0` / `1,462,598 B` | `264 ms` / `0` / `1,462,598 B` | Zero layout shift (`CLS: 0`), `0` missing `width`/`height` |

---

## 3. Core Optimizations Preserved & Verified

- **Zero CLS Across Image Containers:** Every `.webp` photograph (`37` total assets in `public/images/`) now renders intrinsic HTML `width` and `height` via `getImageDimensions()` alongside existing `object-fit: cover` / responsive containers.
- **LCP Prioritization:** `/` preloads the initial hero pizza photograph (`fetchPriority="high"`, `loading="eager"`) while off-screen slides, category thumbnails, and footer stickers remain `loading="lazy"` + `decoding="async"`.
- **`prefers-reduced-motion` Support:** Verified via `verify_after.py` (`reduced_motion="reduce"` at `390×844`) — opening curtain dismisses cleanly, hero copy stays visible (`opacity: 1`), GSAP animations respect reduced-motion checks, and duplicate scrolling marquee copies hide (`display: none`).
- **No Unnecessary Bloat:** Native Share control on `/menu` uses browser `navigator.share` / `navigator.clipboard` with `lucide-react` icons already bundled (`0` third-party social share libraries installed).
