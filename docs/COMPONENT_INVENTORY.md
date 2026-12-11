# Component Inventory & Reverse Engineering Specification

Every component listed below was **directly observed** in the rendered DOM and bundle of `https://www.salttcafe.com/`. Components not observed on the live site (such as shopping carts, table reservation calendars, or login forms for customers) are intentionally omitted from the reference classification.

---

## Verified Reference Component Matrix

| # | Component | Route(s) | CSS Namespace | Exists on Live Site |
|---|---|---|---|---|
| 1 | Opening Curtain Preloader (`zs`) | Global (App mount) | Inline styles + `.saltt-stroke-path` / `.saltt-fill` | Yes |
| 2 | Fixed Navigation Bar & Sliding Pill (`Qs`) | Global | `.sn`, `.sn-bar`, `.sn-links`, `.sn-pill` | Yes |
| 3 | Mobile Navigation Drawer (`sn-drop`) | Global (`<=880px`) | `.sn-burger`, `.sn-drop` | Yes |
| 4 | Split Curved Hero & Feature Strip (`Js`) | `/` | `.sh`, `.sh-main`, `.sh-art`, `.sh-strip` | Yes |
| 5 | Interactive Dish Carousel & Combo Tickets (`WB`) | `/` | `.mh`, `.mh-stage`, `.mh-card`, `.mh-tickets` | Yes |
| 6 | Our Story Chapters & Interactive Stage (`LN`) | `/`, `/our-story`, `/story` | `.os`, `.os-tabs`, `.os-stage`, `.os-sticker` | Yes |
| 7 | Coffee & Space Draggable Photo Marquee (`iB`) | `/` | `.cs`, `.cs-viewport`, `.cs-card`, `.cs-cursor` | Yes |
| 8 | Guest Experiences Dual Marquee & Review Modal (`TB`) | `/` | `.rv`, `.rv-marquee-row`, `.rv-modal` | Yes |
| 9 | Find Us Location, Hanging Sign, Hours & Map (`IB`) | `/` | `.fu`, `.fu-status`, `.fu-hours`, `.fu-stage`, `.fu-sign` | Yes |
| 10 | Full Menu Dual-Mode Switcher & Sticky Tabs (`Wd`, `jd`, `Bd`) | `/menu` | `.mp`, `.cm`, `.cm-tabs`, `.cm-cat`, `.cm-row` | Yes |
| 11 | Floating WhatsApp Concierge Pill (`mp-wa-float`) | `/menu` | `.mp-wa-float` | Yes |
| 12 | Ambience Festoon Wall & Lightbox (`vB`) | `/ambience` | `.am`, `.am-lights`, `.am-wall`, `.am-lb` | Yes |
| 13 | Scalloped Awning Editorial Footer (`nV`) | Global (except `/admin`) | `.ft`, `.ft-awning`, `.ft-grid`, `.ft-mark` | Yes |
| 14 | Signature SVG Doodles & Line Illustrations | Global | `.sh-doodle`, `.cm-ic`, `.os-art`, `.ft-doodle` | Yes |

*(Note: No separate full-page custom cursor exists; only `.cs-cursor` inside Coffee Showcase desktop hover.)*

---

## Detailed Component Breakdowns

### 1. Opening Curtain Preloader (`zs`)
1. **Purpose:** Establishes brand craft immediately on cold load before revealing the Hero entrance sequence.
2. **DOM Structure:** Fixed `<div style="position:fixed; inset:0; z-index:9999">` -> centered wrapper -> `<svg viewBox="0 0 420 160">` (6 stroke paths + 6 fill paths) + `<p>` subtitle.
3. **Layout Behaviour:** Full-viewport flexbox center (`align-items:center; justify-content:center`).
4. **Visual Styling:** `#F3EFE6` background, `#2A180D` `13–14px` rounded SVG strokes, tracked uppercase subtitle.
5. **Dimensions:** `100vw × 100svh`; logo SVG `280×110px`.
6. **Internal Spacing:** `6px` top margin on subtitle.
7. **Responsive Behaviour:** Fixed SVG size `280×110px` fits cleanly down to `360px` viewports.
8. **Interaction States:** Non-interactive curtain; unmounts via `onComplete` state toggle.
9. **Animation Triggers:** Mount (`useEffect`).
10. **Duration:** ~`3.1s–3.4s` total (`1.2s` stroke draw + stagger, `0.5s` fill, `0.75s` text, `0.55s` hold, `0.5s` text exit, `0.85s` curtain wipe).
11. **Easing:** `power2.inOut`, `power3.out`, `power2.in`, `expo.inOut`.
12. **Dependencies:** GSAP.
13. **Accessibility:** Should respect `prefers-reduced-motion` (skip immediately on reduced motion in our reconstruction so users/automated tools aren't blocked).
14. **Proposed Independent Implementation:** Create `OpeningCurtain.tsx` using the client's custom SVG wordmark & subtitle, honoring `prefers-reduced-motion: reduce` and sessionStorage skip option (configurable).

### 2. Fixed Navigation Bar & Sliding Pill (`.sn`)
1. **Purpose:** Persistent top navigation across routes and home hash sections with high-visibility menu CTA.
2. **DOM Structure:** `<header class="sn">` -> `.sn-bar` -> `<a class="sn-brand"><img>` + `<nav class="sn-links">` (`<span class="sn-pill">` + 6 `<a class="sn-link">`) + `<a class="sn-btn">` (`View menu →`) + `<button class="sn-burger">`.
3. **Layout Behaviour:** `position: fixed; top:0; left:0; right:0; z-index:50`; 3-part space-between flex.
4. **Visual Styling:** `rgba(44,26,18,0.95)`, `backdrop-filter: blur(10px)`, `1.5px solid rgba(244,239,230,0.14)` bottom border; center pill container `#1C100B` (`border-radius: 999px`).
5. **Dimensions:** Height `72px` (`73px` rendered with border); brand img `46px` tall (`40px` `<=880px`).
6. **Internal Spacing:** `padding: 0 clamp(1.25rem,4vw,3.5rem)`; link padding `.55rem 1.1rem`.
7. **Responsive Behaviour:** At `<=880px`, `.sn-links` and `.sn-bar > .sn-btn` hide; `.sn-burger` appears (`46×46px`).
8. **Interaction States:**
   - Hover/focus on `.sn-link`: `.sn-pill` slides (`left`/`width`) behind hovered item while text transitions to espresso (`#2C1A12`).
   - Current route/section (`.cur`): `5×5px` dot pseudo-element centered `3px` from bottom.
   - `.sn.scrolled` (`scrollY > 12`): darker background + drop shadow.
   - `.sn-btn`: bottom-up `::before` cream-deep sweep (`translateY(102%) -> 0`) + arrow nudge/tilt.
9. **Animation Triggers:** Scroll (`scrollY > 12`), mouse/focus on nav links, IntersectionObserver (`-45% 0px -50% 0px`) for hash active state, initial mount GSAP stagger.
10. **Duration:** Transitions `300–450ms`; mount stagger `0.8s`.
11. **Easing:** `cubic-bezier(.65,0,.2,1)` for pill & button sweep; `cubic-bezier(.3,1.4,.5,1)` for arrow bounce.
12. **Dependencies:** GSAP + IntersectionObserver + React Router.
13. **Accessibility:** `aria-label="Main"`, visible `2px` focus rings, keyboard focus activates sliding pill, `Escape` closes mobile drawer.
14. **Proposed Independent Implementation:** `SiteHeader.tsx` driven by `brandConfig.nav` with `aria-current="page"` / active hash tracking and keyboard focus-trap/Escape handling for drawer.

### 3. Mobile Navigation Drawer (`.sn-drop`)
1. **Purpose:** Touch-friendly full-width navigation menu below `880px`.
2. **DOM Structure:** `<div id="sn-drop" class="sn-drop">` -> `<ul>` -> `<li>` (`<a class="row">Label + →</a>`) + full CTA pill.
3. **Layout Behaviour:** Collapsible vertical drawer attached under fixed `.sn-bar`.
4. **Visual Styling:** `#1C100B` dark background, dotted horizontal separators (`1.5px dotted rgba(244,239,230,0.22)`), large display-scale links (`1.6rem`).
5. **Dimensions:** Full viewport width; `46×46px` burger toggle button (`>=44px` tap target).
6. **Internal Spacing:** Link rows `1rem 1.1rem` padding; container `0.5rem x-gutter 1.5rem`.
7. **Responsive Behaviour:** Hidden above `880px` (auto-closes on window resize `>880px`).
8. **Interaction States:** `.sn-burger.open` morphs 2 horizontal bars (`top: 17px / 26px`) into rotated `X` (`top: 21.5px; rotate(±45deg)`). Row hover/active turns background cream + translates `6px` right.
9. **Animation Triggers:** Burger click state toggle.
10. **Duration:** Open clip-path `0.55s` + `0.5s` row stagger (`0.06s`); close `0.35s`.
11. **Easing:** `power3.out` (open) / `power3.in` (close).
12. **Dependencies:** GSAP.
13. **Accessibility:** `aria-expanded`, `aria-controls="sn-drop"`, `Escape` closes menu, return focus to burger on close.
14. **Proposed Independent Implementation:** Integrated into `SiteHeader.tsx` with proper `inert` / visibility handling when closed.

### 4. Split Curved Hero & Feature Strip (`.sh`)
1. **Purpose:** High-impact brand proposition, dish showcase, signature offer sticker, and scannable 4-pillar trust strip above the fold on desktop.
2. **DOM Structure:** `<section id="top" class="sh">` -> `<svg><clipPath id="sh-frame">` -> `.sh-main` (`.sh-left` copy + CTAs, `.sh-right` `.sh-art` clipped photo stack + `.sh-outline` + `.sh-ctrl` switcher + `.sh-sticker` + `.sh-badge` + 3 `.sh-doodle`s) + `.sh-strip` (4 `.sh-feat` cells).
3. **Layout Behaviour:** Flex column `100svh` (desktop `>900px`) with `0.95fr / 1.05fr` main grid and bottom `flex: none` feature strip.
4. **Visual Styling:** Warm cream left canvas; organic S-curve `#sh-frame` (`M0.3 0 H1 V1 H0 C0.03 0.82 0.15 0.72 0.13 0.52 C0.11 0.34 -0.01 0.22 0.1 0.1 Z`) with matching `vector-effect="non-scaling-stroke"` hairline; butter `#F0DDB0` feature strip & tilted dashed sticker.
5. **Dimensions:** `100vw × calc(100svh)` (`min-height: 560px` desktop; natural height `1096–1169px` stacked mobile).
6. **Internal Spacing:** `.sh-left` generous `clamp(1.25rem,5vw,4.5rem)` left padding; compact vertical spacing on `max-height: 700px`.
7. **Responsive Behaviour:** `<=900px` stacks 1-col (`sh-right` becomes `min(62svh, 440px)`), hides two doodles, turns feature strip into 2×2 grid (`<=480px` centers icon above text).
8. **Interaction States:** Clicking `.sh-art` photo or `.sh-dot` pill switches active dish slide with cross-zoom transition & pill expansion (`12px -> 30px`); `.sh-btn` bottom-up sweep; `.sh-feat` hover deepens to sand.
9. **Animation Triggers:** Component mount (after/during preloader) + slide click.
10. **Duration:** Staggered hero entrance `0.1s` to `1.8s`; slide switch `0.9s`; continuous `26s` rotating seal, `2.8s` sticker rock, `3–5s` doodle float.
11. **Easing:** `power3.out`, `power4.out` clip reveal, `back.out(2 / 2.2)`, `sine.inOut`.
12. **Dependencies:** GSAP + custom inline SVG clipPath/doodles.
13. **Accessibility:** `role="button" tabIndex={0}` on photo cycler with Enter/Space handler, `aria-live="polite"` tag, `aria-current="true"` dots, high-contrast pills. (Ensure dot touch hit area >= `44px` via padded transparent hit target in reconstruction!)
14. **Proposed Independent Implementation:** `HeroSection.tsx` consuming `brandConfig.hero` slides, sticker, circular seal text, and 4 highlight pillars.

### 5. Interactive Dish Carousel & Combo Tickets (`.mh`)
1. **Purpose:** Spotlight 10 signature items in a playful fanned-arch carousel with instant pricing, plus 2 combo offer tickets.
2. **DOM Structure:** `<section id="highlights" class="mh">` -> `.mh-head` -> `.mh-wrap` (`.mh-words` outlined backdrop + `.mh-stage` 10 `.mh-card`s with `.mh-frame`, `.mh-num`, `.mh-price`) -> `.mh-info` -> `.mh-ctrl` -> `.mh-cta` -> `.mh-combos` (`.mh-tickets`).
3. **Layout Behaviour:** Centered editorial flow; `.mh-card`s positioned absolutely from `left: 50%` and transformed along a shallow arc (`x`, `y: |s|*16`, `rotation: s*3.5deg`).
4. **Visual Styling:** Arch frames (`999px 999px 26px 26px`) with `12px` offset ghost border; solid dark circular price seal (`84×84px`) on active card; outlined giant backdrop word (`opacity: 0.2`); dashed-border combo tickets (`rotate(-1.5deg)` hover).
5. **Dimensions:** Stage height `clamp(380px, 46vw, 520px)`, card width `clamp(210px, 22vw, 300px)` (`3/4` aspect).
6. **Internal Spacing:** Section padding `clamp(4.5rem,9vw,7.5rem) 0 clamp(4rem,8vw,6rem)`.
7. **Responsive Behaviour:** `<=700px` sets `--cw: min(62vw, 270px)`, displays 1 center + 1 neighbor each side (`i=1` instead of `2`), shrinks price badge to `68px`.
8. **Interaction States:** Pointer drag (`>50px` threshold), card click, `54×54px` arrow buttons, keyboard ArrowLeft/ArrowRight, auto-rotate every `4.8s` (pauses on hover/focus/offscreen).
9. **Animation Triggers:** ScrollTrigger `top 72%` (`once: true`) for section & `top 85%` for combos; state change `[r]` animates caption, progress bar, backdrop word vertical wipe, card arc interpolation.
10. **Duration:** Card arc `0.9s`, price badge pop `0.7s` (`0.4s` delay), word swap `0.6s`/`0.9s`.
11. **Easing:** `power3.out`, `back.out(2.6)` price pop, `back.out(1.6)` combo tickets.
12. **Dependencies:** GSAP + ScrollTrigger.
13. **Accessibility:** `role="group" aria-roledescription="carousel"`, keyboard arrow support, `aria-live="polite"` dish info.
14. **Proposed Independent Implementation:** `MenuHighlights.tsx` consuming `brandConfig.highlights` and `brandConfig.combos` with client-owned/placeholder food photos.

### 6. Our Story Chapters & Interactive Stage (`.os`)
1. **Purpose:** Interactive 4-chapter brand origin story paired with live numeric stats and an interactive visual showcase arch.
2. **DOM Structure:** `<section id="our-story" class="os">` -> `.os-grid` -> `.os-copy` (H2 + `.os-scribble` + 4 `.os-tab` buttons with `.os-prog` + `.os-panel` + `.os-stats`) + `.os-stage` (`.os-arch-line` + `.os-arch` + interactive centerpiece + `.os-sticker` + `.os-count`).
3. **Layout Behaviour:** `min-height: 100svh`, `1.05fr / 0.95fr` 2-column grid (`max-width: 1180px`).
4. **Visual Styling:** Numbered chapter tabs with animated blush progress bar (`3px` bottom edge), 3 hairline-divided stat counters, tall arch frame (`4/5` aspect), animated SVG sticker button (`104–140px`).
5. **Dimensions:** Stage height `min(68svh, 560px)` at `4/5` aspect.
6. **Internal Spacing:** Grid gap `clamp(2rem, 6vw, 5.5rem)`.
7. **Responsive Behaviour:** `<=900px` single-column, `.os-stage` moves to top (`order: -1`, `width: min(76%, 340px)`).
8. **Interaction States:** Clicking chapter tab or circular `.os-sticker` cycles chapters `01–04`; pointer move inside section applies subtle parallax (`±16px` stage, `∓22px` sticker); auto-advances every `6.5s` when visible and not hovered; reference uses Three.js `OrbitControls` drag-to-spin on 31.3 MB `burger.glb`.
9. **Animation Triggers:** ScrollTrigger `top 65%` (`once: true`) + chapter state `[t]` + `pointermove`.
10. **Duration:** Entrance `1.2s`; stat counter count-up `1.6s`; chapter sticker SVG draw `0.9s`; auto-timer `6.5s`.
11. **Easing:** `power3.out`, `power2.inOut`, `back.out(2.2–2.4)`.
12. **Dependencies:** Reference uses GSAP + Three.js (`GLTFLoader`/`DRACOLoader` + `31.3MB` GLB).
13. **Accessibility:** Proper `role="tablist"` + `role="tab"` + `aria-selected`, `aria-live="polite"` panel, button-role sticker.
14. **Proposed Independent Implementation:** Reconstruct the exact chapter tabs, animated SVG sticker illustrations, stat count-ups, and pointer parallax — and for the arch stage, implement a **lightweight, zero-31MB-bloat interactive layered canvas/SVG/3D-perspective editorial visual** (e.g., interactive drag-to-orbit multi-layer signature coffee/pastry/cafe composition with depth shadows and WebGL-free or ultra-light procedural Three.js/CSS 3D card tilt!) so the visual impact & `"Drag to spin"` interaction are preserved without a 31.3 MB external model download!

### 7. Coffee & Space Draggable Photo Marquee (`.cs`)
1. **Purpose:** Mood showcase pairing lifestyle café photography with editorial pull-quotes in an endless interactive horizontal ribbon.
2. **DOM Structure:** `<section id="coffee-showcase" class="cs">` -> `.cs-head` -> `.cs-viewport` -> `.cs-track` (3× `.cs-set` copies) -> `.cs-card` (`arch` / `bowl` / `quote`) + `.cs-cursor` (`"Drag"`).
3. **Layout Behaviour:** Edge-to-edge full width; `cs-track` translates infinitely via GSAP ticker `gsap.utils.wrap(-setWidth, 0, x)`.
4. **Visual Styling:** Alternating `arch` (`999px 999px 30px 30px`) and `bowl` (`14px 14px 90px 90px`) frames; dark espresso quote cards with animated inset border (`12px` -> `6px` blush on hover).
5. **Dimensions:** Card width `clamp(210px, 24vw, 330px)`, height `clamp(280px, 33vw, 430px)`.
6. **Internal Spacing:** Card gap `clamp(.7rem, 1.4vw, 1.1rem)`.
7. **Responsive Behaviour:** Cards scale fluidly via `clamp()`; `.cs-cursor` hides on `@media (hover: none)`.
8. **Interaction States:** Hover pauses auto-scroll (`d = 0`) and pops `"Drag"` custom circular cursor (`86×86px`) following pointer via `gsap.quickTo`; pointer drag injects velocity inertia; image hovers scale `1.07`.
9. **Animation Triggers:** ScrollTrigger `top 75%` (`once: true`) for reveal + continuous `gsap.ticker` gated by viewport visibility ScrollTrigger.
10. **Duration:** Base scroll `-42px/s`; card reveal `1s` (`0.09s` stagger).
11. **Easing:** `power3.out`, `back.out(2)` cursor pop.
12. **Dependencies:** GSAP + ScrollTrigger + ResizeObserver. *(Note: Reference contains `par is not defined` ReferenceError in ticker; fixed cleanly in reconstruction.)*
13. **Accessibility:** `aria-hidden="true"` on cloned sets `1` and `2` and `.cs-cursor`, keyboard horizontal scroll/controls or clean focus semantics.
14. **Proposed Independent Implementation:** `ShowcaseMarquee.tsx` with bug-free GSAP ticker + momentum drag + keyboard-accessible prev/next fallback or scroll behavior.

### 8. Guest Experiences Dual Marquee & Review Modal (`.rv`)
1. **Purpose:** Social proof grid in continuous two-row opposing drift + interactive guest review submission form.
2. **DOM Structure:** `<section id="reviews" class="rv">` -> `.rv-container` (`.rv-head` tag/H2/sub + rating pill + `Write a Review` btn) -> `.rv-marquee-wrap` (2× `.rv-marquee-row`, reverse on row 2, 2× `.rv-marquee-track` each) -> conditional `.rv-modal-overlay` -> `.rv-modal` form.
3. **Layout Behaviour:** Header flex-wrap space-between; cards `flex-shrink: 0` inside pure-CSS infinite keyframe tracks with edge fade gradients.
4. **Visual Styling:** `#FCF9F3` rounded cards (`22px`), `1px/1.5px` subtle borders, gold stars (`#EBB45A`), favorite dish pill (`--sand`), modal with `backdrop-filter: blur(6px)` and `2px` border.
5. **Dimensions:** Cards `clamp(290px, 30vw, 390px)` wide; modal `max-width: 540px`.
6. **Internal Spacing:** Card padding `1.75rem`; marquee row gap `1.4rem`.
7. **Responsive Behaviour:** Header stacks below `768px`; `prefers-reduced-motion` switches marquee to horizontal scroll and hides duplicate track.
8. **Interaction States:** Row hover/focus pauses CSS `rvMarquee`; card lifts `-4px` with solid espresso border & subtle shadow; modal opens with star picker (1–5) and clean validation.
9. **Animation Triggers:** Continuous CSS `@keyframes rvMarquee`; modal `rvFade` (`0.25s`) & `rvPop` (`0.3s`).
10. **Duration:** `max(32s, len*6.5s)` linear infinite.
11. **Easing:** `linear` marquee, `cubic-bezier(.3,1.4,.5,1)` card hover & modal pop.
12. **Dependencies:** Pure CSS animations + React state (Reference uses Supabase for storage).
13. **Accessibility:** Modal needs `role="dialog"`, `aria-modal="true"`, Escape close, labeled inputs, accessible star radio/buttons.
14. **Proposed Independent Implementation:** `ReviewsSection.tsx` preserving exact 2-row opposing marquee & modal UI, backed by configurable client testimonials + optional webhook/API adapter (clearly documenting placeholder/local persistence without fabricating fake live DB reviews).

### 9. Find Us Location, Hanging Sign, Hours & Map (`.fu`)
1. **Purpose:** Drive foot traffic and direct customer action (directions, call, WhatsApp, copy address, live open/closed check).
2. **DOM Structure:** `<section id="find-us" class="fu">` -> `.fu-head` (H2 + live `.fu-status` pill) -> `.fu-grid` -> `.fu-info` (address + 4 `.fu-actions` + 3 `.fu-chips` + `.fu-hours` 7-day `<ul>`) + `.fu-stage` (`.fu-arch-line` + `.fu-map` iframe + interactive `.fu-sign` SVG).
3. **Layout Behaviour:** `1fr / 1.05fr` 2-column grid (`max-width: 1180px`).
4. **Visual Styling:** Green/red status pill with pulsing radar ring (`fu-ping`); dotted-leader hours table highlighting today's row (`::before` `scaleX(1)` + `TODAY` chip); sepia-toned arched Google Maps iframe (`filter: sepia(.22) saturate(.85) contrast(.97)`); swinging SVG hanging sign pinned top-left.
5. **Dimensions:** Map stage `min(100%, 520px)` at `4/5` aspect; hanging sign `clamp(110px, 15vw, 150px)`.
6. **Internal Spacing:** Grid gap `clamp(2.5rem, 6vw, 5.5rem)`.
7. **Responsive Behaviour:** `<=900px` stacks 1-col with `.fu-stage` reordered first (`order: -1`, `width: min(82%, 400px)`).
8. **Interaction States:** Live 30s interval recalculates open/closed status from weekly schedule; clicking `Copy address` writes to clipboard + pops `"Copied ✓"`; hovering/clicking `.fu-sign` kicks pendulum elastically (`14deg -> 0`).
9. **Animation Triggers:** ScrollTrigger `top 85%`, `top 80%`, `top 82%` (`once: true`) + infinite `2.6s` sign sway + `2s` CSS `fu-ping`.
10. **Duration:** Map clip reveal `1.3s`; sign drop-in `1.3s` (`elastic.out(1,0.5)`); hover kick `1.8s` (`elastic.out(1,0.3)`).
11. **Easing:** `power3.out`, `elastic.out`, `back.out`, `sine.inOut`.
12. **Dependencies:** GSAP + ScrollTrigger + Google Maps embed URL.
13. **Accessibility:** `role="status"` on live open badge, descriptive `title` on map iframe, `44px+` action buttons. *(Refinement: position hanging sign slightly higher/left so it doesn't collide with Google Maps' top-left place overlay card.)*
14. **Proposed Independent Implementation:** `FindUsSection.tsx` reading timezone-aware hours, address, tel, WhatsApp, and map embed from `brandConfig`.

### 10 & 11. Menu Page, Category Tabs & Floating WhatsApp Pill (`/menu`)
1. **Purpose:** Full browsable, filterable digital menu split into two collections (`Mains / Burgers & Pizza` & `Snacks & Sips` or client equivalents) with quick WhatsApp enquiry.
2. **DOM Structure:** `.mp` -> `.mp-bar` (sticky top-level switcher pill) -> `.cm` (doodles + `.cm-head` animated cup/H2/wave/veg-pill + sticky `.cm-tabs` category bar + `.cm-wrapper` of `.cm-cat` sticky-left/list-right grids + optional `.cm-combos` + `.cm-foot`) + `.mp-wa-float` fixed bottom-right pill.
3. **Layout Behaviour:** Two sticky nav bars (`top: 72px` for collection toggle, `top: 72px` for category anchor tabs inside section — *note: in reference both share `top: 72px`, slightly overlapping when scrolled! We will stack sticky offsets cleanly!*), `.cm-cat` 2-col (`minmax(220px, .42fr) 1fr`), sticky sidebar `top: 172px`.
4. **Visual Styling:** Numbered/illustrated arched side icon cards (`170×170px`), animated dashed signature-addon card (`.cm-injector`), full-bleed row hover fill sweep (`scaleX(0 -> 1)`), dotted price leaders, `+addon` pills.
5. **Responsive Behaviour:** `<=860px` single-col categories, static sidebar, `130×130px` icon badge, horizontal-scrollable category pills. `<=640px` compacts floating WhatsApp pill.
6. **Interaction States:** Top toggle swaps menu collection + triggers `ScrollTrigger.refresh()`; category pills smooth-scroll to `#cm-{id}` and highlight via ScrollTrigger (`top 45%` to `bottom 45%`); row hover slides text `+8px` and inverts addon pill.
7. **Animation Triggers:** Header mount + ScrollTrigger `top 72%` (`once: true`) per category + continuous doodle/steam/syringe loops.
8. **Proposed Independent Implementation:** `MenuPage.tsx` + `MenuCatalogSection.tsx` with clean non-overlapping sticky bar offsets, optional search/dietary filter enhancement, and `CafeMenu` structured data!

### 12. Ambience Festoon Gallery & Lightbox (`/ambience`)
1. **Purpose:** Showcase café interior atmosphere in a tactile scrapbook wall with full-screen zoom inspection.
2. **DOM Structure:** `.am` -> `<svg class="am-lights">` (parabolic wire + 24 twinkling bulbs) -> `.am-head` -> `.am-wall` (12-col CSS grid of `.am-item`s with tape strips, varied `.am-frame` masks `arch/circle/bowl/round`, `+` zoom button, numbered caption) -> `.am-end` (flickering candle SVG + CTAs) -> `.am-lb` modal lightbox.
3. **Layout Behaviour:** Asymmetric 12-col grid with per-item `--c` col span, `--mt` top offset, `--r` tilt, `--ar` aspect ratio, and scrub parallax (`data-s` on `>=761px`).
4. **Responsive Behaviour:** `<=760px` switches to 2-column grid (`3n+1` spans 2 cols, `even` offset `1.6rem`), removes parallax scrub, moves lightbox prev/next arrows to bottom.
5. **Interaction States:** Card hover straightens (`rotate(0) translateY(-10px)`), zooms image `1.07`, pops `+` circle; click/Enter/Space opens lightbox with Escape/ArrowLeft/ArrowRight navigation.
6. **Proposed Independent Implementation:** `AmbienceGallery.tsx` preserving festoon lights, scrapbook masking tape, 4 organic frame shapes, candle closing, and accessible keyboard-trapped lightbox.

### 13. Scalloped Awning Editorial Footer (`.ft`)
1. **Purpose:** Warm architectural anchor with high-visibility directions/menu CTAs, 4-column info grid, social links, back-to-top, and giant brand watermark.
2. **DOM Structure:** `<footer id="footer" class="ft">` -> `.ft-awning` SVG -> 4 floating `.ft-doodle`s -> `.ft-top` -> `.ft-grid` (Brand + `EXPLORE` + `VISIT` + `OPEN`) -> `.ft-bar` -> `.ft-mark`.
3. **Layout Behaviour:** 4-col grid (`1.4fr 0.8fr 1.1fr 1fr`, `max-width: 1180px`); `<=900px` 2×2 with full-width brand row; `<=520px` 1 column.
4. **Interaction States:** Magnetic pointer pull on `.ft-social` circles (`0.35` cursor offset, `elastic.out(1,0.4)` return); bottom-up button fills; link slide (`translateX(7px)` + underline sweep); Back-to-top arrow lift (`-4px`).
5. **Animation Triggers:** ScrollTrigger `top 88%` (`once: true`) drops scallops from `scaleY: 0` (`from: 'center'`), reveals lines, social circles, and giant watermark.
6. **Proposed Independent Implementation:** `SiteFooter.tsx` configured wholly via `brandConfig`, fixing the reference font-clipping on `.ft-mark` by using true `--font-display` serif!
