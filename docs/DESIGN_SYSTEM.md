# Design System & Configurable Theme Tokens

Derived directly from live DOM inspection and extracted stylesheets of `https://www.salttcafe.com/`, refactored into a brand-adaptable token architecture so the reconstructed client café retains the reference's studio-grade spatial proportions, border grammar, and contrast hierarchy while sporting a distinct client brand identity.

---

## 1. Reference Design-Token Inventory (Extracted)

### Color Palette (Reference Site)

| Token Name | Reference Value | Role & Usage |
|---|---|---|
| `--cream` (Primary Surface) | `#F4EFE6` | Page background across Hero, Highlights, Story, Showcase, Reviews, Find Us, Menu, Ambience |
| `--cream-deep` (Secondary Surface) | `#E9DDCB` | Placeholder arch fills, hover row sweeps, pill group background, tag pill background |
| `--espresso` (Primary Ink / Dark Surface) | `#2C1A12` | Primary headings, body text, `1.5px` structural borders, solid pills, quote cards, footer bg |
| `--espresso-dark` | `#1C100B` | Nav pill track background, mobile dropdown background, scrolled header backdrop (`rgba(28,16,11,0.98)`) |
| `--sand` (Light Ink on Dark) | `#F5EBDF` | Footer primary text (`rgba(245,235,223,0.28)` hairline divider `--line`) |
| `--sand-warm` | `#DFC79E` | Hero sticker hover background & syringe fluid fill |
| `--butter` (Warm Accent) | `#F0DDB0` | Hero 4-col feature strip, pure-veg seal, sticker/ticket hover tint, festoon bulbs |
| `--blush` (Soft Accent) | `#E9BFB6` | Story chapter progress bars, tab hover fill, ambience tape strips, quote hover border |
| `--card-bg` | `#FCF9F3` | Review card & form input resting background |
| `--star` / `--gold` | `#EBB45A` / `#DDA15E` | Star ratings, cheese illustration accent (`#F0C45A` / `#F5C842`) |
| `--veg-green` | `#1B9E4B` / `#2E7D32` / `#1B5E20` | Pure-veg emblem, open status badge & hanging open sign |
| `--closed-red` | `#D32F2F` / `#C62828` / `#B71C1C` | Closed status badge & closed hanging sign |
| `--preloader-bg` | `#F3EFE6` | Initial opening curtain background (`#2A180D` ink) |

### Typography Scale & Intended vs Overridden Font Stack

- **Reference Intended Stack (from component CSS):**
  - Display: `'Fraunces', serif` (`font-variation-settings: 'SOFT' 100`, `'opsz' 144`, weights `500–800`)
  - Body/UI: `'Figtree', system-ui, sans-serif` (weights `400, 500, 600`)
  - Subtitle Accent: `'Oswald', sans-serif` (`CONTINENTAL CAFÉ`)
- **Reference Production Anomaly:** `index-D8YSGB0T.css` forced `*,:before,:after{font-family:Oswald,sans-serif!important}`, eliminating serif/sans hierarchy.
- **Client Brand Adaptation Rule:** Restore true **Expressive Editorial Serif (Display) + Clean Geometric Sans (Body)** pairing using self-hosted/Next-optimized Google Fonts (e.g. **Fraunces** or **Playfair Display / Instrument Serif** + **Plus Jakarta Sans / Figtree**) with zero `!important` overrides, configurable via CSS variables `--font-display` and `--font-sans`.

| Element Role | Size (`clamp`) | Line Height | Letter Spacing | Weight |
|---|---|---|---|---|
| Showcase Display H2 (`.cs-head h2`) | `clamp(3.4rem, 10.5vw, 8.6rem)` | `0.88` | `-0.05em` | `500` |
| Section Display H2 (`.mh`, `.fu`, `.cm`, `.am`) | `clamp(3rem, 8.4vw, 6.8rem)` / `9vw, 7rem` | `0.95` | `-0.04em` | `600` |
| Hero H1 (`.sh h1`) | `clamp(2.4rem, min(6vw, 9svh), 5.8rem)` | `0.98` | `-0.035em` | `600` |
| Footer Callout H2 (`.ft-top h2`) | `clamp(2.6rem, 6.6vw, 5.4rem)` | `0.98` | `-0.04em` | `600` |
| Story Display H2 & Reviews H2 | `clamp(2.4rem, 6vw, 4.4rem)` | `0.95–1.0` | `-0.03em` to `-0.04em` | `600` |
| Subheading / Dish Name (`.mh-name`, `.os-panel h3`) | `clamp(1.7rem, 4.4vw, 3.2rem)` | `1.02–1.04` | `-0.03em` | `600` |
| Body Copy | `clamp(0.96rem, 1.5vw, 1.12rem)` (`16px` base) | `1.55–1.65` | `0` | `400–500` |
| Kickers & Uppercase Labels | `0.74rem – 0.82rem` | `1.2–1.5` | `0.12em – 0.2em` | `600–700` |
| Footer Watermark | `clamp(9rem, 32vw, 28rem)` | `1.0` | `-0.05em` | `700` |

### Shape, Border, Spacing & Elevation Grammar

- **Signature Borders:** `1.5px solid var(--ink)` (structural dividers, pills, image frames, feature cells), `1.5px dashed var(--ink)` (promo tickets, cheese-injector / signature spotlight cards), `2px dotted var(--ink)` (menu price leaders & opening-hours rows).
- **Signature Radii:**
  - `--radius-pill: 999px` (buttons, tags, nav links, pills)
  - `--radius-arch: 999px 999px 28px 28px` (featured cards, story stage, map frame, ambience arch)
  - `--radius-bowl: 14px 14px 90px 90px` (alternating showcase & gallery cards)
  - `--radius-card: 22px` / `26px` / `28px` (review cards, rounded frames, modal)
  - `--radius-ticket: 16px` / `18px` (promo tickets & stickers)
- **Container Widths:** `1180px` (Story, Menu, Find Us, Footer), `1200px` (Reviews, Ambience Wall), `900px` (Combo tickets), full-bleed edge-to-edge (`100%`) for Hero, Highlights stage, and Coffee Showcase marquee.
- **Section Vertical Padding:** `clamp(4.5rem, 9vw, 7.5rem) 0 clamp(4rem, 8vw, 6.5rem)`
- **Horizontal Gutters:** `clamp(1.25rem, 4vw, 3.5rem)` (`clamp(1.25rem, 5vw, 4.5rem)` on Hero left).
- **Shadows (Minimal & Narrative):**
  - Scrolled navbar: `0 8px 24px rgba(0,0,0,0.28)`
  - Review card hover: `0 12px 26px rgba(44,26,18,0.09)`
  - Modal dialog: `0 24px 50px rgba(0,0,0,0.25)`
  - Floating WhatsApp pill: `0 10px 26px rgba(44,26,18,0.24), 0 2px 8px rgba(44,26,18,0.14)`
  - **Offset Hairline Frame (signature non-blurred depth):** `::before` / sibling element with `border: 1.5px solid var(--ink); transform: translate(12px, 12px)` (or `16px, 16px`) at `opacity: 0.4–0.45`.
- **Breakpoints:**
  - `max-width: 900px` — Hero & Story & Find Us & Footer transition from multi-column to stacked / 2-column
  - `max-width: 880px` — Desktop navbar pill transitions to circular burger menu
  - `max-width: 860px` — Menu category layout shifts from sticky left sidebar (`0.42fr / 1fr`) to stacked single column
  - `max-width: 760px` — Ambience 12-col scattered wall shifts to 2-column mobile wall
  - `max-width: 700px` — Highlights stage narrows card width (`--cw: min(62vw, 270px)`) and shrinks price badge (`68px`)
  - `max-width: 640px` — Floating WhatsApp pill compacts
  - `max-width: 520px` — Footer grid collapses to 1 column
  - `max-width: 480px` — Hero feature strip items stack icon-over-label centered
  - `min-width: 901px and max-height: 700px` — Short-laptop hero vertical tightening
- **Z-Index Hierarchy:**
  - `0`: Decorative background doodles, stage shadows
  - `1–2`: Section foreground copy, sticky category wrap, gradient marquee masks
  - `3–5`: Floating stickers, badges, hero photo controls, custom drag cursor
  - `20`: Sticky menu category bar (`.cm-tabs`)
  - `30`: Sticky menu mode switch bar (`.mp-bar`)
  - `50`: Fixed top navigation bar (`.sn`)
  - `100`: Ambience lightbox overlay (`.am-lb`)
  - `999`: Floating WhatsApp action pill (`.mp-wa-float`)
  - `9999`: Review modal backdrop & opening preloader curtain

---

## 2. Client-Adaptable Brand Theme System (CSS Custom Properties)

To ensure the reconstructed website is **distinctive for the commercial client** (not a `salttcafe.com` clone) while maintaining identical tactile polish and visual harmony, our implementation centralizes all tokens in a single `tokens.css` file driven by `brandConfig.theme`.

### Proposed Client Brand Palette: **Warm Porcelain, Roasted Roast & Terracotta/Saffron Ochre**
*(Distinct café identity — warm editorial artisan bakery & espresso house — preserving high 11+:1 readability while replacing Saltt's specific `#F4EFE6`/`#F0DDB0`/`#E9BFB6` with a fresh, cohesive warm-linen + roasted-umber + honeyed-ochre + terracotta-clay system):*

```css
:root {
  /* Surface & Ink Tokens (Swappable per client brand) */
  --surface-canvas: #FBF7F0;       /* Warm Oat Porcelain (Primary page background) */
  --surface-muted: #EFE6D5;        /* Toasted Linen (Card placeholders, row sweeps, pill tracks) */
  --surface-card: #FFFDF9;         /* Bright Ivory Card (Review cards, form inputs) */
  --ink-primary: #241712;          /* Deep Roasted Roast (Headings, body ink, structural 1.5px borders) */
  --ink-deep: #150D0A;             /* Espresso Black (Nav pill track, dropdown drawer) */
  --ink-on-dark: #F7EFE2;          /* Warm Cream Ink (Text on dark surfaces) */
  --ink-muted: rgba(36, 23, 18, 0.72);
  --line-on-dark: rgba(247, 239, 226, 0.26);

  /* Accent Tokens */
  --accent-warm: #ECCE8E;          /* Honeyed Saffron Butter (Feature strip, sticker highlights) */
  --accent-soft: #DFAD9B;          /* Baked Terracotta Blush (Active progress bars, tape strips, hover tints) */
  --accent-gold: #D9963B;          /* Amber Star & Badge Accent */
  --status-open: #236B3B;          /* Forest Basil Green (Open status, Veg symbol) */
  --status-open-bg: rgba(35, 107, 59, 0.09);
  --status-closed: #B93829;        /* Brick Red (Closed status) */
  --status-closed-bg: rgba(185, 56, 41, 0.09);

  /* Typography */
  --font-display: 'Fraunces', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;

  /* Radii & Borders */
  --border-hairline: 1.5px solid var(--ink-primary);
  --border-dashed: 1.5px dashed var(--ink-primary);
  --radius-pill: 999px;
  --radius-arch: 999px 999px 28px 28px;
  --radius-bowl: 14px 14px 90px 90px;
  --radius-card: 22px;
  --radius-modal: 28px;
  --radius-ticket: 18px;

  /* Spacing & Layout */
  --nav-h: 72px;
  --container-max: 1180px;
  --container-wide: 1200px;
  --gutter-x: clamp(1.25rem, 4vw, 3.5rem);
  --section-py: clamp(4.5rem, 8.5vw, 7rem);

  /* Motion Timing */
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-sweep: cubic-bezier(0.65, 0, 0.2, 1);
  --ease-pop: cubic-bezier(0.3, 1.4, 0.5, 1);
  --duration-fast: 250ms;
  --duration-base: 400ms;
  --duration-slow: 800ms;

  /* Z-Index Scale */
  --z-base: 1;
  --z-decor: 3;
  --z-sticky-tabs: 20;
  --z-sticky-bar: 30;
  --z-nav: 50;
  --z-lightbox: 100;
  --z-floating-wa: 900;
  --z-modal: 9990;
  --z-preloader: 9999;
}
```

### Contrast Verification
- `--ink-primary` (`#241712`) on `--surface-canvas` (`#FBF7F0`): Contrast ratio **~14.8:1** (exceeds WCAG AAA).
- `--ink-primary` (`#241712`) on `--accent-warm` (`#ECCE8E`): Contrast ratio **~10.2:1**.
- `--ink-on-dark` (`#F7EFE2`) on `--ink-primary` (`#241712`): Contrast ratio **~14.1:1**.
- `--ink-muted` (`72%` opacity `#241712` over `#FBF7F0`): Effective foreground `#5F534C` -> Contrast ratio **~6.8:1** (exceeds 4.5:1 AA).
- `--status-open` (`#236B3B`) on `--surface-canvas` (`#FBF7F0`): Contrast ratio **~6.1:1**.
