# Performance Optimization & Benchmark Report

## 1. Architecture Strategy vs. Reference Site

Inspection of `https://www.salttcafe.com/` revealed four primary bottlenecks affecting load speed and runtime UX:
1. Monolithic `1.81 MB` Vite SPA bundle (`index-DAoKTD1u.js`) downloaded even before route paint.
2. Eager preload and fetch of a `31.3 MB` 3D glTF model (`burger.glb`) across all routes.
3. Unoptimized `6048×4032` raw JPEG photography (`300 KB – 1.56 MB` per photo) rendered inside `~300×400px` frames.
4. Runtime JavaScript `ReferenceError: Can't find variable: par` inside `CoffeeShowcase`'s `gsap.ticker` callback.

Our Next.js 15 (`output: 'export'`) architecture resolves all four:
- Route-level code splitting with pre-rendered HTML documents (`10.5 KB` page chunk on `/`, `3.61 KB` on `/menu`, `2.77 KB` on `/ambience`, `178 B` on `/our-story`, plus `103 KB` shared React/Next runtime).
- Replaced the `31.3 MB` GLB scene with [InteractiveTastingStage.tsx](file:///C:/Users/Sachin/pizzaan/src/components/sections/InteractiveTastingStage.tsx), a compositor-accelerated CSS `perspective(1100px)` 3D parallax showcase syncing with Story chapter tabs at zero additional model network weight.
- Converted all 9 editorial visuals to `864×1152` portrait WebP (`55.1 KB – 116.7 KB`, total `849 KB` vs `> 12 MB` on the reference homepage).
- Self-hosted variable `Fraunces` (`62.2 KB`) and `Plus Jakarta Sans` (`27.3 KB`) WOFF2 fonts with `<link rel="preload">` in [layout.tsx](file:///C:/Users/Sachin/pizzaan/src/app/layout.tsx), removing external font render-blocking cascades.

---

## 2. Measured Production Build Footprint (`next build`)

Captured directly from `npm run build` (`Next.js 15.5.29`, `output: 'export'`):

| Route | Page Chunk | First Load JS (gzipped/chunked by Next) | Rendering Mode |
|---|---|---|---|
| `/` | `10.5 kB` | `176 kB` | `○ Static` pre-rendered HTML |
| `/menu` | `3.61 kB` | `161 kB` | `○ Static` pre-rendered HTML |
| `/ambience` | `2.77 kB` | `161 kB` | `○ Static` pre-rendered HTML |
| `/our-story` | `178 B` | `159 kB` | `○ Static` pre-rendered HTML |
| `/_not-found` | `167 B` | `103 kB` | `○ Static` pre-rendered HTML |
| `/robots.txt` | `127 B` | `103 kB` | `○ Static` |
| `/sitemap.xml` | `127 B` | `103 kB` | `○ Static` |

Shared First Load JS across all routes: `103 kB`.

---

## 3. Measured Browser Telemetry (Headless Chromium)

### Testing Conditions
- **Environment:** Windows local Chromium (`Playwright` headless Chromium) serving the compiled production static bundle (`out/`) over `127.0.0.1` HTTP loopback (`reduced_motion="reduce"` for deterministic Web Vitals sampling, warm/local disk loopback latency ~`8 ms` TTFB).
- **Important Disclosure on Lighthouse:** A standalone hosted Google Lighthouse CLI audit (which applies simulated Slow 4G throttling and CPU 4x slowdown for synthetic 0–100 scores) was not executed because `lighthouse` CLI is not installed in this offline workspace. The figures below reflect actual unthrottled Chromium `PerformanceObserver` measurements (`LCP`, `FCP`, `CLS`), Navigation Timing API metrics, and transferred byte totals. Re-running PageSpeed Insights / Lighthouse CI after deploying to Vercel or Cloudflare Pages is recommended to verify mobile CDN RTT.

### Home Page Comparison (`1440×900` Desktop & `390×844` Mobile)

| Metric | Reference (`salttcafe.com`) | Reconstructed Desktop (`1440×900`) | Reconstructed Mobile (`390×844`) | Target Threshold |
|---|---|---|---|---|
| Total Loaded Bytes (Cold `/` pass) | `~35 MB` (`31.3 MB` GLB + JS + raw JPEGs) | `1.69 MB` (`1,690,573 B` incl. all images + JS + fonts) | `1.56 MB` (`1,556,031 B` encoded) | Minimize payload |
| JS Script Payload on `/` | `1.81 MB` single bundle (`446 KB` gz) | `576 KB` uncompressed (`176 KB` Next First Load) | Included in total | `< 200 KB` initial gz |
| Web Fonts Transferred | `104 KB` Oswald TTF (+ blocked Google CSS) | `89.6 KB` total (`Fraunces` + `Plus Jakarta Sans` WOFF2) | `89.6 KB` | Self-hosted WOFF2 |
| LCP (`largest-contentful-paint`) | `N/A` (blocked behind preloader/GLB) | `172 ms` | `372 ms` | `<= 2,500 ms` |
| FCP (`first-contentful-paint`) | `N/A` | `172 ms` | `372 ms` | `<= 1,800 ms` |
| CLS (`layout-shift`) | Unmeasured | `0` | `0` | `<= 0.1` |
| DOM Content Loaded / Load | `N/A` | `69 ms` / `188 ms` | `121 ms` / `335 ms` | Fast interactive paint |
| DOM Element Count | `~450` (SPA minimal before hydration) | `901` | `907` | `< 1,500` nodes |

### Multi-Route Desktop Measurements (`1440×900`)

| Route | LCP / FCP | CLS | DOM Nodes | DCL / Load | Total Encoded Resource Bytes |
|---|---|---|---|---|---|
| `/` | `0`–`172 ms` (cached warmup vs cold) | `0` | `901` | `47 ms` / `164 ms` | `1,246,789 B` (`1.69 MB` cold transfer) |
| `/menu` | `528 ms` / `528 ms` | `0` | `515` | `41 ms` / `41 ms` | `738,433 B` |
| `/our-story` | `68 ms` / `68 ms` | `0` | `362` | `25 ms` / `35 ms` | `1,296,812 B` |
| `/ambience` | `164 ms` / `164 ms` | `0` | `318` | `114 ms` / `114 ms` | `1,514,231 B` |

- **Menu Collection Tab Switch Responsiveness:** Switching from `"Sourdough & Kitchen"` to `"Coffee & Bakery"` rendered the updated `<h1>` and category cards in `198.3 ms` (measured end-to-end Playwright click-to-visible).
- **Main Thread Stability:** Zero uncaught runtime errors; GSAP ticker in [CoffeeMarquee.tsx](file:///C:/Users/Sachin/pizzaan/src/components/sections/CoffeeMarquee.tsx) cleans up on unmount and runs strictly on transform properties (`gsap.set(track, { x })`), keeping `CLS = 0`.
