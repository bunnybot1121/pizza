# Reference Website Reconnaissance & Visual Analysis

**Reference URL:** `https://www.salttcafe.com/`  
**Inspection Date:** 2026-12-11  
**Tools Used:** Chromium (Headless) via Playwright (`1920×1080`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `390×844`, `360×800`), DOM & Computed-Style Inspection, Network HAR/Request Logging, Public Bundle Forensics (`/assets/index-DAoKTD1u.js`, `/assets/index-D8YSGB0T.css`), `robots.txt`, `sitemap.xml`.

---

## 1. Phase 1 — Technical Reconnaissance & Classification

### Evidence Classification Summary

| Area | Finding | Classification | Evidence Source |
|---|---|---|---|
| **Hosting & CDN** | Hosted on Vercel (`server: Vercel`, `x-vercel-cache: HIT`, `content-encoding: br`) | **Confirmed** | HTTP response headers on `https://www.salttcafe.com/` |
| **Frontend Framework** | React 19 (client-side SPA mounting into `<div id="root">`, `react.transitional.element`, `useInsertionEffect`/`useOptimistic` internals) | **Confirmed** | `raw.html` + `/assets/index-DAoKTD1u.js` |
| **Routing Library** | React Router (`window.__reactRouterVersion`, `<BrowserRouter>`/`<Routes>`/`<Route>`) | **Confirmed** | Window global + bundle route tree |
| **Build System** | Vite production bundle (`/assets/index-DAoKTD1u.js` at `1,809,347` bytes; `/assets/index-D8YSGB0T.css` at `1,117` bytes) | **Confirmed** | `<script type="module" crossorigin>` & `<link rel="stylesheet">` in `raw.html` |
| **Rendering & Hydration** | Pure Client-Side Rendering (CSR). Raw HTML contains only `<div id="root"></div>` and `<head>` SEO/JSON-LD metadata; full DOM (`139,811` bytes on `/`) renders client-side via JS. Zero SSR/hydration markers (`__NEXT_DATA__` absent) | **Confirmed** | `raw.html` (`2,446` bytes) vs `rendered.html` (`139,811` bytes) |
| **Animation Libraries** | **GSAP + ScrollTrigger** (`gsapVersions`, `_gsap`, `gsap.registerPlugin(ScrollTrigger)`). **No Framer Motion / Motion** (`0` matches). **No Lenis** (`0` matches; native CSS `html{scroll-behavior:smooth}` used) | **Confirmed** | `window` globals + `index.js` analysis |
| **3D / WebGL** | **Three.js + React Three Fiber + Drei** (`WebGLRenderer`, `GLTFLoader`, `DRACOLoader`, `OrbitControls`) rendering `/models/burger.glb` (`31,319,268` bytes) inside `#our-story` | **Confirmed** | Network fetch + console `THREE.Clock` deprecation warning + JS inspection |
| **Backend / CMS** | **Supabase** (`https://konygsnmevmvwsjiysju.supabase.co`) REST API (`/rest/v1/menu_highlights`, `coffee_showcase`, `reviews`, `ambience`) + Supabase Storage (`cafe-images` bucket) + Admin portal at `/admin` | **Confirmed** | Public network fetches + `index.js` Supabase client initialization |
| **Styling Architecture** | Global minimal stylesheet (`index-D8YSGB0T.css`, `1,117` bytes) + component-colocated `<style>` tags injected inline inside JSX (`sn`, `sh`, `mh`, `os`, `cs`, `rv`, `fu`, `ft`, `mp`, `cm`, `am`) | **Confirmed** | `rendered.html` (`8` `<style>` blocks on `/`) + subpages |
| **Fonts & Font Loading** | Components declare `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..800,100&family=Figtree:wght@400;500;600&display=swap')`, **however** `index-D8YSGB0T.css` loads `/font/oswald.regular.ttf` & `/font/oswald.bold.ttf`, aliases `@font-face` for `Fraunces`/`Figtree` to Oswald TTF files, and forces `*,:before,:after{font-family:Oswald,sans-serif!important}` | **Confirmed** | `index-D8YSGB0T.css` + `document.fonts` status (`Oswald` loaded, Google `Fraunces`/`Figtree` unloaded) |
| **Native Observers** | `IntersectionObserver` used for active section hash highlighting (`-45% 0px -50% 0px`); `ResizeObserver` used to measure Coffee Showcase marquee track width | **Confirmed** | `index.js` `Qs` (`Nav`) & `iB` (`CoffeeShowcase`) |
| **Live Runtime Error** | Repeated uncaught `ReferenceError: par is not defined` inside `CoffeeShowcase` `gsap.ticker` callback (undeclared `par` and `setPar` variables during marquee parallax loop) | **Confirmed** | Playwright `pageerror` listener + `index.js` (`iB` ticker handler) |
| **Original Authoring Toolchain** | Likely custom React components authored individually (given distinct inline `<style>` string per component and later global `Oswald` override in `index.css`) | **Inferred** | Architectural pattern of self-contained CSS strings per section |
| **Server-Side Supabase Policies / Private Admin State** | Exact RLS policies and admin credentials behind `/admin` | **Unknown** (unauthenticated/private; intentionally not probed) | Scope boundary |

---

## 2. Discovered Pages & Navigation Routes

| Route | Nav Label | Purpose | Rendering & Data Source |
|---|---|---|---|
| `/` | Home | Primary brand landing page (`Hero`, `MenuHighlights`, `OurStory`, `CoffeeShowcase`, `Reviews`, `FindUs`, `Footer`) | CSR + Supabase REST (`menu_highlights`, `coffee_showcase`, `reviews`) with local static fallbacks |
| `/menu` | Saltt Menu | Dual-tab full menu (`Burgers & Pizza` + `Snacks & Sips`) + sticky category tabs + floating WhatsApp button | CSR, static JS menu catalog |
| `/our-story` | Our Story | Standalone story route rendering `OurStory` + `Footer` (alias `/story` also routes here) | CSR + `/models/burger.glb` |
| `/story` | *(Route alias)* | Alias rendering identical `OurStory` + `Footer` | CSR |
| `/ambience` | Ambience | Festoon light header + staggered 8-photo masonry wall + lightbox + candle closing + `Footer` | CSR + Supabase REST (`ambience`) with local fallback |
| `/admin` | *(Unlinked)* | Owner admin login/CMS route (`sa-input`) | Out of public showcase scope |
| `/#highlights` | Favourites *(Footer)* | Smooth-scroll anchor to `#highlights` on `/` | Client scroll |
| `/#reviews` | Reviews | Smooth-scroll anchor to `#reviews` on `/` | Client scroll |
| `/#find-us` | Find Us | Smooth-scroll anchor to `#find-us` on `/` | Client scroll |

---

## 3. Phase 2 — Structured Visual Inventory (Screenshots & Analysis)

All screenshots are stored under [docs/screenshots/reference/](file:///C:/Users/Sachin/pizzaan/docs/screenshots/reference/):
- **Full-page & above-the-fold viewports:** `viewports/home_{1920x1080,1440x900,1280x720,1024x768,768x1024,390x844,360x800}_{above_fold,full}.png`
- **Individual home sections:** `sections/01_hero_default.png` through `sections/07_footer.png`
- **Motion & interaction frames:** `motion/load_0200ms.png` .. `load_4400ms.png`, `hero_slide_2_pizza.png`, `highlights_next_dish.png`, `our_story_tab2_cheese.png`, `coffee_hover_drag_cursor.png`, `reviews_modal_open.png`, `ambience_lightbox_open.png`, `mobile_nav_open_390x844.png`, `reverse_scroll_scrolled_nav.png`
- **Subpages:** `subpages/menu_burgers_pizza_full.png`, `menu_snacks_sips_full.png`, `our_story_page.png`, `ambience_full.png`

### Measured Responsive Layout Matrix

| Viewport | `scrollWidth` / Overflow | Total Height | Nav Height / Mode | Hero H1 Size | Key Responsive Shift |
|---|---|---|---|---|---|
| `1920 × 1080` | `1920px` (None) | `8743px` | `73px` (Desktop pill bar) | `92.8px` | Full `100svh` split hero + 4-col feature strip |
| `1440 × 900` | `1440px` (None) | `8383px` | `73px` (Desktop pill bar) | `81px` | Full `100svh` split hero + 4-col feature strip |
| `1280 × 720` | `1280px` (None) | `7971px` | `73px` (Desktop pill bar) | `64.8px` | Short-laptop media query (`max-height:700px` threshold nearby) tightens margins |
| `1024 × 768` | `1024px` (None) | `7471px` | `73px` (Desktop pill bar) | `61.44px` | Desktop layout fits comfortably; card widths scale via `clamp()` |
| `768 × 1024` | `768px` (None) | `8406px` | `73px` (Mobile burger) | `64px` | `<=900px` stacks Hero vertically, 2×2 feature strip; `<=880px` switches Nav to drawer |
| `390 × 844` | `390px` (None) | `8649px` | `73px` (Mobile burger) | `46.8px` | Single-col highlights peek, `.os-stage` & `.fu-stage` reorder (`order:-1`) above copy |
| `360 × 800` | `360px` (None) | `8605px` | `73px` (Mobile burger) | `43.2px` | `<=480px` centers feature strip icons vertically; Footer stacks to 1 column (`<=520px`) |

### Section-by-Section Visual Inventory (`1440×900` Reference Baseline)

1. **Opening Curtain Preloader (`zs`)**
   - **Screenshot:** `motion/load_0200ms.png` – `motion/load_4400ms.png`
   - **Dimensions:** `1440 × 900` fixed (`inset: 0`, `z-index: 9999`)
   - **Background:** Solid warm cream (`#F3EFE6`)
   - **Visual Hierarchy:** Single centered script logo (`280×110`) + tracked uppercase subtitle (`CONTINENTAL CAFÉ`)
   - **Motion:** SVG stroke draw-in (`strokeDashoffset` to `0`) -> fill opacity -> subtitle rise -> curtain wipe `yPercent: -100` (`expo.inOut`).

2. **Top Navigation Bar (`.sn`)**
   - **Screenshot:** `sections/01_hero_default.png`, `motion/mobile_nav_open_390x844.png`
   - **Dimensions:** `1440 × 73px` fixed (`--nav-h: 72px` + `1.5px` bottom hairline)
   - **Background:** `rgba(44,26,18,0.95)` + `backdrop-filter: blur(10px)`; shifts to `rgba(28,16,11,0.98)` + shadow when `.scrolled` (`scrollY > 12`)
   - **Alignment:** 3-zone flex (`justify-content: space-between`): brand logo left (`46px` height), central dark pill container (`#1C100B`) with sliding cream hover pill (`.sn-pill`), cream CTA pill (`View menu →`) right.
   - **Responsive:** At `<=880px`, center nav & right CTA hide; `46×46px` circular burger opens full-width dotted-list dropdown drawer (`.sn-drop`).

3. **Hero Section (`.sh` / `#top`)**
   - **Screenshot:** `sections/01_hero_default.png`, `motion/hero_slide_2_pizza.png`
   - **Dimensions:** `1440 × 900` (`min-height: 560px`), split 2-column grid (`0.95fr / 1.05fr`) + `~78px` bottom feature strip
   - **Background:** Cream `#F4EFE6` main canvas; Butter `#F0DDB0` bottom 4-column strip
   - **Typography:** Uppercase tracked kicker (`0.8rem`, `0.16em`), oversized H1 (`81px`, line-height `0.98`, `-0.035em`), body copy (`17.9px` at 1440px, `opacity: 0.82`)
   - **Decorative & Interactive Elements:** Hand-drawn SVG wave underline (`.sh-squig`), floating outline doodles (heart, coffee cup, coffee bean), organic S-curve `#sh-frame` `clip-path` photo container with `1.5px` SVG hairline outline, top-right 4-dot dish switcher (`Burgers / Pizza / Fries / Fries/Shakes`), tilted dashed-border butter sticker (`Cheese injector ₹30`), rotating scalloped pure-veg circular seal (`124×124px`).

4. **Menu Highlights Carousel (`.mh` / `#highlights`)**
   - **Screenshot:** `sections/02_highlights.png`, `motion/highlights_next_dish.png`
   - **Dimensions:** `1440 × 1732px`, `border-top: 1.5px solid #2C1A12`
   - **Background:** Cream `#F4EFE6`
   - **Visual Hierarchy:** Masked 2-line display header (`Hungry? / Start here.`) -> arched card fan stage (`.mh-stage`, `46vw` / `520px` max height) layered over giant outlined category wordmark (`-webkit-text-stroke: 1.5px #2C1A12`, `opacity: 0.2`) -> dynamic dish caption + `+addon` butter chip -> circular `←` / `→` arrows + progress track (`01 — 10`) -> solid pill CTA -> `"Try our combos"` tilted dashed ticket cards.
   - **Interactive/Animation:** Cards fan out horizontally (`x: s * 0.8 * cw`, `y: |s| * 16`, `scale`, `rotation: s * 3.5deg`) with offset hairline card shadow (`translate(12px,12px)`) and spring-popped circular price seal (`84×84px`). Supports drag/swipe, click-to-focus, arrow buttons, keyboard Left/Right, and `4.8s` auto-advance (paused on hover/focus/offscreen).

5. **Our Story Interactive Stage (`.os` / `#our-story`)**
   - **Screenshot:** `sections/03_our_story.png`, `motion/our_story_tab2_cheese.png`
   - **Dimensions:** `1440 × 1011px` (`min-height: 100svh`), 2-column grid (`1.05fr / 0.95fr`, `max-width: 1180px`)
   - **Left Column:** `"Our story"` H2 + SVG scribble underline + 4 numbered pill tabs (`01 The corner`..`04 Two t's`) each with an animated bottom blush progress bar (`.os-prog`, `6.5s` auto-advance) -> chapter H3 + story copy + rotating pill tag -> 3-column hairline-divided stat counters (`34 dishes`, `100% pure veg`, `₹30 cheese injector`).
   - **Right Column:** Tall arch container (`aspect-ratio: 4/5`, offset border `translate(16px,16px)`), interactive WebGL 3D exploded burger (`Drag to spin`), top-left circular interactive sticker button (`.os-sticker`) drawing animated line-art per chapter (steaming coffee mug, pumping cheese syringe with falling drip, pure-veg leaf, animated `"tt"` salt shaker with rising grains), and bottom-right chapter counter pill (`01 / 04`).

6. **Coffee & Space Marquee (`.cs` / `#coffee-showcase`)**
   - **Screenshot:** `motion/coffee_hover_drag_cursor.png`
   - **Dimensions:** `1440 × 1063px`
   - **Visual Hierarchy:** Giant tight-tracked H2 (`Your daily dose / of comfort & flavor`) + concise subcopy -> edge-to-edge draggable horizontal marquee (`.cs-viewport`).
   - **Card Rhythm:** Alternating `arch` and `bowl` image frames (`clamp(210px, 24vw, 330px)` wide × `clamp(280px, 33vw, 430px)` tall) interleaved every 2 photos with dark espresso (`#2C1A12`) quote cards bearing an inset hairline border that expands toward the edges on hover (`12px` -> `6px`, color `#E9BFB6`). Desktop pointer-hover triggers custom circular `"Drag"` cursor.

7. **Guest Experiences / Reviews (`.rv` / `#reviews`)**
   - **Screenshot:** `sections/05_reviews.png`, `motion/reviews_modal_open.png`
   - **Dimensions:** `1440 × 1164px`
   - **Visual Hierarchy:** Two-column split header (`GUEST EXPERIENCES` tag + display H2 left; dark pill rating summary `★ 5.0 / 5.0 • 5 Stories` + `WRITE A REVIEW` CTA right) over 2 opposing pure-CSS marquee rows (`rvMarquee`, `40s+` linear, pause on hover/focus) with soft cream gradient edge masks (`::before` / `::after`).
   - **Cards & Modal:** Rounded `22px` `#FCF9F3` cards with star rating, `Loved: <dish>` sand pill, 4-line clamped quote, author/date footer. Clicking CTA opens centered modal (`backdrop-filter: blur(6px)`) with 5-star picker and Supabase submit form.

8. **Find Us / Location & Hours (`.fu` / `#find-us`)**
   - **Screenshot:** `sections/06_find_us.png`
   - **Dimensions:** `1440 × 1402px`
   - **Visual Hierarchy:** Centered header (`Find us, we saved you a seat.`) + live-computed open/closed status pill with pulsing radar dot (`Open now, closes at 10 pm` in green `#2E7D32`) -> 2-column grid (`1fr / 1.05fr`): left column has address, 4 action buttons (`Get directions →`, `Call`, `WhatsApp`, `Copy address`), 3 feature chips (`Pure veg`, `Walk-ins welcome`, `Takeaway`), and dotted-leader 7-day hours table highlighting `TODAY`; right column features an arched sepia-toned Google Maps `<iframe>` (`filter: sepia(.22) saturate(.85) contrast(.97)`) topped by a swaying SVG hanging wooden/painted sign (`we're open` / `sorry, we're closed`) that swings elastically on hover/click.

9. **Footer (`.ft` / `#footer`)**
   - **Screenshot:** `sections/07_footer.png`
   - **Dimensions:** `1440 × 1110px`, Espresso `#2C1A12` background on `#F5EBDF` sand text
   - **Visual Hierarchy:** Full-width scalloped cream awning edge (`.ft-awning`, 24 semi-circular scallops) + floating low-opacity coffee doodles -> Top CTA band (`See you at the counter.` + `Get directions →` / `View menu`) -> 4-column grid (`1.4fr 0.8fr 1.1fr 1fr`: Brand/Logo/Pure-Veg/Magnetic Social circles | `EXPLORE` | `VISIT` | `OPEN`) -> Bottom copyright bar + `Back to top ↑` pill -> Bottom oversized watermark (`saltt` at `7%` opacity).

---

## 4. Why the Design Feels Premium (Diagnostic Synthesis)

Rather than generic restaurant SaaS templates (dark hero overlay + centered 3-card feature grid + stock icons), the reference site achieves studio-level distinctiveness through **six deliberate craft decisions**:

1. **Print-Editorial Border Discipline Instead of Blur/Shadow Clutter:** Cards, badges, and buttons almost never rely on heavy drop shadows or glassmorphic blur cards. Instead, crisp `1.5px solid #2C1A12` outlines, offset duplicate frame hairlines (`translate(16px, 16px)`), dashed sticker/ticket borders, and dotted menu leaders establish tactile menu-card warmth.
2. **Cohesive Organic Shape Grammar:** Three recurring frame silhouettes — **Inverted Arch** (`999px 999px 28px 28px`), **Inverted Bowl** (`14px 14px 90px 90px`), and **Capsule Pill** (`999px`) — tie together the hero S-curve mask, carousel cards, 3D stage, photo strip, map frame, and ambience gallery.
3. **Asymmetric Focal Anchors & Scale Contrast:** Massive display headlines (`clamp(2.4rem, 6vw, 5.8rem)` and up to `8.6rem` on Coffee Showcase) sit with tight negative tracking (`-0.035em` to `-0.05em`) and tight leading (`0.88–0.98`) against compact `0.78–0.95rem` uppercase tracking labels and generous cream negative space (`#F4EFE6`).
4. **Restrained, Purposeful Color Hierarchy:** ~85% of the page breathes in Warm Cream (`#F4EFE6`), using Deep Cream (`#E9DDCB`), Butter (`#F0DDB0`), and Blush (`#E9BFB6`) sparingly for micro-delight stickers and hover fills, reserving Espresso (`#2C1A12`) for high-contrast CTAs, quote cards, and the architectural footer transition.
5. **Choreographed Micro-Physics & Tactile Feedback:** Buttons don't merely fade color — they fill upwards from below (`::before` `translateY(102%) -> 0`) while arrows kick right and tilt (`translateX(5px) rotate(-8deg)`). Menu rows sweep horizontally (`scaleX(0 -> 1)`), SVG illustrations draw themselves along `pathLength="1"`, and the hanging open sign obeys spring pendulum physics.
6. **Observed Reference Defects to Fix in Reconstruction:**
   - Global `Oswald !important` override in `index.css` accidentally neutralized the intended display serif (`Fraunces`) vs body sans (`Figtree`) typographic contrast and clipped the footer watermark.
   - Eager 31.3 MB `burger.glb` preload + unoptimized 6048px Supabase JPEGs (~500 KB–1.5 MB each) + 1.81 MB single JS bundle hurt load performance.
   - `par is not defined` runtime error in `CoffeeShowcase` ticker fires continuously in console.
   - Lazy-loaded Google Map iframe & paused WebGL arch can appear empty when scrolling quickly back up.
   - Hanging sign on `#find-us` overlaps Google Maps' native top-left Place Info card.
