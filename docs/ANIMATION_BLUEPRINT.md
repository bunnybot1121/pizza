# Motion & Animation Forensics Blueprint

**Engine Detected (Confirmed):** **GSAP 3 + ScrollTrigger** (`gsap.registerPlugin(ScrollTrigger)` + `ScrollTrigger.config({ ignoreMobileResize: true })`), supplemented by CSS Transitions, 4 CSS `@keyframes`, `IntersectionObserver` (nav active anchor), `ResizeObserver` (marquee loop measurement), and `requestAnimationFrame` / Three.js `useFrame` (3D burger in `#our-story`).  
**Not Used (Confirmed):** No Framer Motion / Motion (`0` instances) and no Lenis (`0` instances; uses `html { scroll-behavior: smooth }`).

Every timeline below documents the **exact verified sequence** observed via Playwright frame captures (`load_0200ms`–`load_4400ms`, scroll captures, and interaction captures) and public bundle code.

---

## Timeline 1 — Initial Load Opening Curtain (`zs`)

- **Trigger:** Immediate React mount (`useEffect`) while `isReady === false`.
- **Target & Initial State (`0ms`):**
  - Full-screen backdrop (`#F3EFE6`, `zIndex: 9999`) covering viewport.
  - 6 `.saltt-stroke-path` SVG paths: `strokeDasharray: totalLength`, `strokeDashoffset: totalLength`, `opacity: 1`.
  - 6 `.saltt-fill` paths: `opacity: 0`.
  - Subtitle `<p>` (`CONTINENTAL CAFÉ`): `opacity: 0`, `y: 12px`, `letterSpacing: "0.35em"`.
- **Sequence:**
  1. `t = 0.00s → 1.80s`: `.saltt-stroke-path` draws letter-by-letter (`strokeDashoffset: 0`, `duration: 1.2s`, `stagger: 0.12s`, `ease: power2.inOut`). *(Observed in `load_0650ms.png`, `load_1200ms.png`, `load_1750ms.png`.)*
  2. `t = 1.35s → 1.85s` (`-=0.45`): `.saltt-fill` fades to `opacity: 1` (`duration: 0.5s`, `ease: power1.out`).
  3. `t = 1.65s → 2.40s` (`-=0.20`): Subtitle rises & settles tracking (`opacity: 1, y: 0, letterSpacing: "0.26em"`, `duration: 0.75s`, `ease: power3.out`). *(Observed in `load_2350ms.png` & `load_3000ms.png`.)*
  4. `t = 2.40s → 2.95s`: Hold (`0.55s`).
  5. `t = 2.95s → 3.45s`: Content group lifts & fades (`y: -24, opacity: 0`, `duration: 0.5s`, `ease: power2.in`).
  6. `t = 3.20s → 4.05s` (`-=0.25`): Curtain slides upward offscreen (`yPercent: -100`, `duration: 0.85s`, `ease: expo.inOut`). *(Observed mid-wipe at bottom of `load_4400ms.png`.)*
  7. `onComplete`: Sets `isReady = true`, unmounting the overlay.
- **Reduced Motion:** Must skip curtain immediately when `prefers-reduced-motion: reduce` is active.

---

## Timeline 2 — Header Entrance & Sliding Nav Pill (`Qs`)

- **Trigger:** Mount (`useLayoutEffect`) + scroll (`window.scrollY > 12`) + pointer hover/focus + burger click.
- **Mount Entrance:** `.sn-bar > *` from `{ y: -22, opacity: 0 }`, `duration: 0.8s`, `stagger: 0.1s`, `delay: 0.1s`, `ease: power3.out`.
- **Sliding Hover Pill (`.sn-pill`):** CSS transition (`transform .4s cubic-bezier(.65,0,.2,1), width .4s cubic-bezier(.65,0,.2,1), opacity .25s`) tracking hovered/focused item `offsetLeft` and `offsetWidth`.
- **Mobile Drawer Open/Close (`.sn-drop`):**
  - Open: `display: block`, `clipPath: inset(0 0 100% 0) -> inset(0 0 0% 0)` (`0.55s`, `power3.out`), then `li, .sn-btn` from `{ y: -16, opacity: 0 }` (`0.5s`, `stagger: 0.06s`, `delay: 0.1s`).
  - Close: `clipPath -> inset(0 0 100% 0)` (`0.35s`, `power3.in`), then `display: none`.

---

## Timeline 3 — Hero Entrance, Dish Switcher & Ambient Loops (`Js`)

- **Trigger:** Component mount (`useEffect`) + user click on `.sh-art` or `.sh-dot`.
- **Mount Timeline (`ease: power3.out`):**
  - `t = 0.10s`: `.sh-kicker span` from `{ yPercent: 110 }` (`0.8s`).
  - `t = 0.20s`: `.sh-art-in` clip wipe `inset(0% 0% 0% 100%) -> inset(0% 0% 0% 0%)` (`1.4s`, `power4.out`) paired with active `.sh-img` zoom-out `scale: 1.35 -> 1` (`1.8s`, `power3.out`).
  - `t = 0.25s`: `.sh-line > span` masked H1 rise from `{ yPercent: 108 }` (`1.0s`, `stagger: 0.14s`).
  - `t = 0.85s`: `.sh-squig path` stroke draw (`strokeDashoffset: 1 -> 0`, `1.0s`, `power2.inOut`).
  - `t = 0.90s`: `.sh-copy, .sh-cta` from `{ y: 22, opacity: 0 }` (`0.8s`, `stagger: 0.12s`).
  - `t = 1.00s`: `.sh-outline` hairline fades in (`opacity: 0 -> 1`, `0.8s`).
  - `t = 1.10s`: 4 `.sh-feat` strip cells stagger up (`y: 28, opacity: 0`, `0.7s`, `stagger: 0.1s`).
  - `t = 1.20s`: `.sh-ctrl` pill drops in (`y: -16, opacity: 0`, `0.7s`).
  - `t = 1.30s`: `.sh-badge` pure-veg seal pops in (`scale: 0, rotation: -80deg`, `0.9s`, `back.out(2)`).
  - `t = 1.50s`: `.sh-sticker` syringe badge pops in (`scale: 0, rotation: 16deg`, `0.9s`, `back.out(2.2)`).
  - `t = 1.60s`: 3 `.sh-doodle` SVGs pop in (`scale: 0, opacity: 0`, `0.7s`, `stagger: 0.12s`, `back.out(2)`).
- **Dish Slide Swap (`o(nextIndex)`):**
  - Incoming slide (`zIndex: 2`): `fromTo({ opacity: 0, scale: 1.12, xPercent: 5 }, { opacity: 1, scale: 1, xPercent: 0, duration: 0.9, ease: 'power3.out' })`.
  - Outgoing slide (`zIndex: 1`): `to({ scale: 0.97, xPercent: -3, duration: 0.9, ease: 'power2.inOut' })`.
  - `.sh-tag span` swaps (`yPercent: 110 -> 0`, `0.5s`, `delay: 0.2s`); `.sh-badge-bg` pulses (`scale: 1.08`, `0.25s`, `yoyo: true`).
- **Hero Ambient Loops:**
  - `.sh-ring`: `rotation: 360`, `26s`, `repeat: -1`, `linear`.
  - `.sh-sticker`: `rotation: -6deg -> -3deg`, `2.8s`, `yoyo`, `sine.inOut`, `delay: 2.5s`.
  - `.sh-doodle`: `y: random(-12,12), rotation: random(-14,14)`, `3–5s`, `yoyo`, `stagger: 0.3s`.
  - `.sh-plunger`: `y: 0 -> 6px`, `1.1s`, `repeatDelay: 0.5s`, `yoyo`, `power2.inOut`.

---

## Timeline 4 — Menu Highlights Carousel & Combos (`WB`)

- **Scroll Reveal Triggers (`once: true`):**
  - `#highlights` (`start: "top 72%"`): H2 lines (`yPercent: 105`, `1.0s`, `stagger: 0.12s`) -> `.mh-sub` (`y: 20, opacity: 0`, `0.8s`, `0.3s`) -> `.mh-stage` (`y: 90, opacity: 0`, `1.1s`, `0.35s`) -> `.mh-ctrl, .mh-cta` (`y: 18, opacity: 0`, `0.7s`, `0.9s`).
  - `.mh-combos` (`start: "top 85%"`): H3 (`y: 20, opacity: 0`, `0.7s`) -> `.mh-ticket` (`y: 30, opacity: 0, rotation: 4deg`, `0.8s`, `stagger: 0.12s`, `back.out(1.6)`).
- **Card Arc Positioning (`p()`):**
  - Circular wrap offset `s = index - active` wrapped into `[-N/2, N/2]`.
  - `xPercent: -50`, `x: s * cardWidth * 0.8`, `y: |s| * 16`, `scale: c === 0 ? 1 : max(0.7, 1 - c * 0.14)`, `rotation: s * 3.5deg`, `opacity: c > maxVisible ? 0 : 1 - c * 0.28`, `zIndex: 20 - c`.
  - `duration: 0.9s`, `ease: power3.out` (uses `gsap.set` on initial mount or wrap jumps `|Δs| > 1.5` so wrapped cards snap silently offscreen!).
  - Price seal `.mh-price`: `scale: c===0 ? 1 : 0`, `rotation: c===0 ? 0 : -40deg`, `duration: 0.7s (in) / 0.3s (out)`, `delay: 0.4s (in)`, `ease: back.out(2.6) / power2.in`.
- **Category Word & Caption Swap (`[r]`):**
  - Outgoing `.mh-word`: `yPercent: -110, opacity: 0` (`0.6s`, `power3.in`); Incoming: `yPercent: 110 -> 0, opacity: 0 -> 0.2` (`0.9s`, `delay: 0.2s`, `power3.out`).
  - Caption `.mh-name i` (`yPercent: 105 -> 0`, `0.7s`), `.mh-anim` (`y: 16 -> 0, opacity: 0 -> 1`, `0.6s`, `stagger: 0.07s`), `.mh-fill` (`scaleX: (r+1)/N`, `0.8s`).
- **Auto-advance:** `4800ms` interval active only when visible (`ScrollTrigger.create`), unhovered, and unfocused.

---

## Timeline 5 — Our Story Stage, 3D/Visual Physics & Chapter Sticker (`LN`)

- **Scroll Reveal Trigger (`#our-story`, `start: "top 65%"`, `once: true`):**
  - `.os-copy h2 i` (`yPercent: 105`, `0.9s`), `.os-arch` (`clipPath: inset(100% 0% 0% 0%)`, `1.2s`), `.os-scribble path` (`strokeDashoffset: 0`, `0.9s`, `0.3s`), `.os-tab` (`y: 16, opacity: 0`, `0.6s`, `stagger: 0.07s`), `.os-arch-line` (`opacity: 0, x: -14, y: -14`, `0.9s`, `0.4s`), `.os-panel > *` (`y: 20, opacity: 0`, `0.7s`, `stagger: 0.08s`, `0.5s`), `.os-stat` (`y: 16, opacity: 0`, `0.6s`, `stagger: 0.08s`, `0.7s`), `.os-sticker` (`scale: 0 -> 1`, `0.8s`, `back.out(2.2)`, `0.9s`), `.os-count` (`scale: 0, rotation: -20deg`, `0.6s`, `back.out(2.4)`, `1.1s`).
  - Stat counter count-up: `0 -> data-v` over `1.6s` (`power2.out`, `delay: 0.4s`).
- **Chapter Switch & Auto-Advance (`6.5s`):**
  - `.os-prog[active]` scales `0 -> 1` over `6.5s` (`linear`), triggering next chapter (pauses when section offscreen or copy area hovered).
  - Outgoing `.os-art`: `opacity: 0, scale: 0.6, rotation: -20` (`0.3s`, `power2.in`); Incoming SVG strokes draw `strokeDashoffset: 1 -> 0` (`0.9s`, `stagger: 0.06s`) + fills pop (`delay: 0.5s`, `back.out(2)`).
  - Reference 3D burger (`MN` + `wN`): `THREE.MathUtils.damp` interpolates exploded layer separation (`e`), lid tilt (`lid`), subtle wave (`wave`), spin turns (`spin * 2π`), bounce (`sin(bounce*π) * 0.35`), and pointer tilt.
- **Pointer Parallax (mouse only):** `gsap.quickTo` on `.os-pic` (`±16px`, `0.8s`) and `.os-sticker` (`∓22px`, `0.9s`).
- **Continuous SVG Loops:** Coffee steam `.st` (`2.4s`), cheese syringe pump (`1.1s` down / `0.8s` up + falling drip), salt grains `.grain` (`y: 0 -> -26, opacity: 0 -> 1`, `1.8s`).

---

## Timeline 6 — Coffee & Space Draggable Marquee (`iB`)

- **Scroll Reveal (`#coffee-showcase`, `start: "top 75%"`, `once: true`):**
  - `.cs-head h2 i` (`yPercent: 105`, `1.0s`, `stagger: 0.12s`), `.cs-sub` (`y: 20, opacity: 0`, `0.8s`, `0.35s`), `.cs-set:first-child .cs-card` (`y: 90, opacity: 0`, `1.0s`, `stagger: 0.09s`, `0.4s`).
- **Continuous Ticker & Drag Inertia:**
  - Base velocity `s = -42 px/s` (`0` when hovered or `reducedMotion`).
  - `gsap.ticker` integrates delta `dt = min(t, 50) / 1000`, blends velocity toward target `d`, wraps `x` across `[-setWidth, 0]` via `gsap.utils.wrap(-c, 0, l)`, updates `gsap.quickSetter(track, 'x', 'px')`.
  - Pointer drag clamps throw velocity to `[-2600, 2600] px/s`.
  - Custom `.cs-cursor`: pops `scale: 0 -> 1` (`0.45s`, `back.out(2)`) on mouse enter, shrinks to `0.8` on pointerdown, follows cursor via `gsap.quickTo` (`0.5s`, `power3.out`).
  - *Note on Reference Bug:* The reference `gsap.ticker` callback attempts `par += ...` without declaring `par`, throwing continuous `ReferenceError`s; our clean TypeScript implementation eliminates this defect completely.

---

## Timeline 7 — Reviews Marquee & Modal (`TB`)

- **CSS `@keyframes rvMarquee`:** `translate3d(0,0,0) -> translate3d(calc(-100% - var(--gap)), 0, 0)`, duration `max(32s, len * 6.5s)`, linear infinite; row 2 uses `animation-direction: reverse`. Pauses on `:hover` or `:focus-within`.
- **Modal Animations:** Backdrop `@keyframes rvFade` (`0.25s ease-out`), card `@keyframes rvPop` (`0.3s cubic-bezier(.3,1.4,.5,1)` from `scale(0.94) translateY(12px)`).

---

## Timeline 8 — Find Us Map, Hanging Sign & Status Ping (`IB`)

- **CSS Ping:** `.fu-dot::after` `@keyframes fu-ping` (`scale(0.5) opacity(0.9) -> scale(1.5) opacity(0)`, `2s ease-out infinite`).
- **Scroll Reveals (`once: true`):**
  - `.fu-head` (`top 85%`): H2 (`yPercent: 105`, `1.0s`), `.fu-status` (`y: 16, scale: 0.92, opacity: 0`, `0.7s`, `back.out(2)`, `0.4s`).
  - `.fu-stage` (`top 80%`): `.fu-map` (`clipPath: inset(100% 0% 0% 0%)`, `1.3s`) -> `.fu-arch-line` (`0.9s`, `0.3s`) -> `.fu-sign` (`y: -170, rotation: -14`, `1.3s`, `elastic.out(1, 0.5)`, `0.7s`).
  - `.fu-info` (`top 82%`): label, address, actions, chips (`y: 22, opacity: 0`, `0.8s`, `stagger: 0.1s`) -> hours rows (`y: 18, opacity: 0`, `0.6s`, `stagger: 0.07s`).
- **Sign Pendulum:** Ambient `.fu-sway` rocks `-3.5deg <-> +3.5deg` (`2.6s`, `sine.inOut`, pivot `85 10`). Hover/click on `.fu-sign` fires `.fu-kick` from `rotation: 14 -> 0` (`1.8s`, `elastic.out(1, 0.3)`).

---

## Timeline 9 — Footer Awning & Magnetic Socials (`nV`)

- **Scroll Reveal (`#footer`, `start: "top 88%"`, `once: true`):**
  - 24 `.ft-scallop` SVG arches unfurl `scaleY: 0 -> 1` from top (`0.7s`, `stagger: { each: 0.03, from: "center" }`, `back.out(2.2)`).
  - `.ft-top h2 i` (`yPercent: 105`, `1.0s`, `0.2s`), `.ft-cta .ft-btn` (`0.7s`, `0.5s`), `.ft-grid > *` (`0.8s`, `0.6s`), `.ft-social` (`scale: 0, rotation: -40`, `0.6s`, `back.out(2.4)`, `1.0s`), `.ft-mark span` (`yPercent: 40, opacity: 0`, `1.4s`, `0.8s`).
- **Ambient & Hover:** 4 `.ft-doodle`s float (`3–5.5s`); `.ft-social` links pull magnetically (`0.35×` pointer offset, `0.35s power3.out`, snapping back with `0.9s elastic.out(1, 0.4)`).

---

## Timeline 10 & 11 — Subpage Sequences (`/menu` & `/ambience`)

- **Menu (`/menu`):** Hero cup strokes draw (`1.1s`), wave draws (`1.0s`), floating steam + bobbing cup + drifting doodles; each `.cm-cat` (`top 72%`) draws its category SVG icon (`1.1s`), pops fills (`back.out(2)`), staggers `.cm-row`s (`y: 22 -> 0`, `0.6s`, `stagger: 0.07s`), counts up `[data-v]` prices (`1.1s`), and loops the `.cm-injector` syringe animation. Sticky tabs track active section (`top 45%` to `bottom 45%`).
- **Ambience (`/ambience`):** Festoon `.am-wire` draws across (`1.6s`), 24 `.am-bulbg` bulbs pop (`back.out(2.4)`, `stagger: 0.05s`) with randomized twinkle (`0.9–2s`) and gentle sway (`±0.5deg`, `4.5s`). Each `.am-item` (`top 90%`) reveals frame (`clipPath: inset(100% 0% 0% 0%)`, `1.1s`), masking tape (`scale: 0, rotation: -30`, `back.out(2.4)`), and caption; on `>=761px`, cards scrub vertically at distinct `data-s` speeds (`-25` to `-75px`, `scrub: 0.6`) with inner `.am-img` parallax (`yPercent: -6 -> +6`, `scrub: true`). Closing candle flame flickers (`0.12–0.3s`), and lightbox enters/exits with `0.35s` fade + `0.55s` figure lift.
