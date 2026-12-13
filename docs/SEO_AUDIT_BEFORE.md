# Pizzana — Pre-Optimization Technical & On-Page SEO Audit (`SEO_AUDIT_BEFORE.md`)

**Production Target:** `https://pizzanaa.vercel.app/`  
**Audited Subpage:** `https://pizzanaa.vercel.app/menu`  
**Google Maps Business Listing:** `https://www.google.com/maps?cid=13135426028172500403` (`19.0354913, 73.0634099`)  
**Audit Method:** Automated full-site crawler (`scratch/seo_crawler.py --mode before`) inspecting static HTML responses (without JavaScript) and browser-rendered DOM (`Playwright` headless Chromium at `1440×900`, `390×844`, and breakpoints `360px`–`1920px`) against the compiled static export (`out/`), cross-referenced against the supplied Seobility baseline audit for `/menu`.

---

## 1. Supplied Seobility Baseline vs. Independent Verification

| Audit Area / Metric | Supplied Seobility Baseline (`/menu`) | Independent Crawler Verification (`out/menu.html`) | Status & Root Cause Confirmed |
|---|---:|---|---|
| Overall On-Page / Meta / Quality | `69%` / `59%` / `73%` | Verified issues present in source | Title/description pixel overflow + H1 mismatch + image attrs + alias routes |
| Page Structure / Links / Server Config | `99%` / `95%` / `100%` | `200 OK`, `99,985 B` raw HTML, `827` DOM words | Static Next.js export serves complete HTML cleanly |
| External Factors / Authority | `3%` (`1` domain, `1` backlink) | Off-site factor (`Vercel` subdomain, `1` link profile) | Cannot be fixed in code; addressed in `LOCAL_SEO_ACTION_PLAN.md` |
| Meta Title Length (`px`) | `738 px` (too long) | **`~731 px` (`75` chars)** | `layout.tsx` `template: "%s \| Pizzana"` appended `\| Pizzana` onto a long title |
| Meta Description Length (`px`) | `1,192 px` (too long) | **`~1,199 px` (`186` chars)** | Exceeds `~920–1,000 px` guideline cleanly (`135–155` chars recommended) |
| Primary `<h1>` Content Match | Does not match menu intent | **`"Pizza. Pasta. Love."`** | Brand tagline used as `<h1>` instead of descriptive menu heading |
| Missing Image `alt` Attributes | `15` missing alts on `/menu` | **`15` `<img alt="">` elements on `/menu`** | `8` category icons + `4` footer stickers + `2` brand logos + `1` platform logo had `alt=""` (some lacking explicit `aria-hidden` directly on `<img>` or using generic/empty attributes) |
| Image Dimensions (`width` / `height`) | Not surfaced in summary | **Missing on `8/8` dish photos on `/menu` (`42` on `/`)** | All photographic `<img>` tags omitted explicit HTML `width` & `height` attributes |
| Repeated `<strong>` / `<b>` Tags | Flagged on `/menu` | **`13` `<b>`/`<strong>` tags on `/menu` (`7` on `/`)** | Presentational bolding of price strings in lists/tickets used `<b>` instead of CSS |
| Repeated Internal Anchor Texts | Flagged | `Menu -> /menu` (`3×`), nav labels (`2×` each) | Header + footer nav repetition is normal; CTA copy (`View menu`, `See full menu`, `Get directions`) can be more descriptive |

---

## 2. Full-Site Route Discovery & Raw vs. Rendered Comparison

All `6` HTML files generated into `out/` and `robots.txt` / `sitemap.xml` were crawled:

| Route | In `sitemap.xml`? | Raw HTML Status & Size | Title (`chars` / est. `px`) | Description (`chars` / est. `px`) | Canonical Target | Raw `<h1>` vs Rendered `<h1>` | JSON-LD Types |
|---|---|---|---|---|---|---|---|
| `/` | Yes (`1.0`) | `200` · `101,699 B` | `Pizzana — Pizzas & Crust Sandwiches in Sector 7, Kharghar` (`57c` / `~541px`) | `141c` / `~893px` | `https://pizzanaa.vercel.app` | Match (`Good mood,great pizza.` — missing space between lines) | `Restaurant` |
| `/menu` | Yes (`0.9`) | `200` · `99,985 B` | `Pizzana Menu — Veg & Non-Veg Pizzas, Pasta, Sandwiches & Desserts \| Pizzana` (`75c` / `~731px`) | `186c` / `~1,199px` | `https://pizzanaa.vercel.app/menu` | Match (`Pizza. Pasta. Love.`) | `Menu`, `Restaurant` |
| `/about` | Yes (`0.7`) | `200` · `42,073 B` | `About Pizzana — Kharghar Pizzeria \| Pizzana` (`43c` / `~407px`) | `131c` / `~829px` | `https://pizzanaa.vercel.app/about` | Match (`Why Kharghar gathers here`) | `Restaurant` |
| `/gallery` | Yes (`0.7`) | `200` · `43,291 B` | `Gallery — Pizzana Sector 7 Kharghar \| Pizzana` (`45c` / `~421px`) | `129c` / `~826px` | `https://pizzanaa.vercel.app/gallery` | Match (`Fresh fromthe oven.` — missing space) | `Restaurant` |
| `/ambience` | No (legacy alias) | `200` · `43,262 B` | **Duplicate of `/gallery`** (`45c`) | **Duplicate of `/gallery`** (`129c`) | Canonical to `/gallery` (no `noindex` meta) | Match (`Fresh fromthe oven.`) | `Restaurant` |
| `/our-story` | No (legacy alias) | `200` · `41,674 B` | **Duplicate of `/about`** (`43c`) | `65c` / `~424px` | Canonical to `/about` (no `noindex` meta) | Match (`Why Kharghar gathers here`) | `Restaurant` |

### Crawlability & JavaScript Rendering Findings
- **Full SSR Content Availability:** On `/menu`, all `8` categories, `39` dishes (`Classic Cheese`, `Chicken Tikka`, `Alfredo`, etc.), descriptions, and `₹` prices (`149`–`759`) are present directly inside `out/menu.html` prior to JS execution (`1,620` words raw HTML; `827` visible DOM words at render).
- **Orphan & Duplicate Route Findings:**
  - `/about` is present in `sitemap.xml` and Footer links map `About -> /#about` (scroll section on Home) rather than linking cleanly to `/about` (no internal link reaches `/about` or `/ambience` or `/our-story` directly from nav — `/about` was effectively an orphan page for link equity!).
  - `sitemap.xml` emits hardcoded fake `lastmod` timestamps (`2026-12-11T00:00:00.000Z`) across all 4 URLs (`src/app/sitemap.ts`).

---

## 3. Image Inventory, Classification & Audit Findings

Every `<img>` rendered in the project was inspected and classified:

| Image Role / Component | File(s) | Current `alt` Handling | Missing HTML `width`/`height`? | Notes |
|---|---|---|---|---|
| **Hero Product Photography** (`HeroSection.tsx`) | `pizzana_plain_cheese.webp`, `pizzana_bbq_chicken.webp`, etc. (`6` slides) | Slide 1 has rich alt; slides `2–6` use `alt="" aria-hidden="true"` | **Yes (`width`/`height` omitted)** | Missing intrinsic dimensions; inactive slides switch to `alt=""` dynamically |
| **Menu Category Dish Photos** (`MenuExperience.tsx`) | `8` category photos (`pizzana_plain_cheese`, `gen_pasta_bowl`, `gen_salad_bowl`, etc.) | Generic template: `"${cat.title} showcase at Pizzana"` | **Yes (`width`/`height` omitted)** | Repetitive boilerplate alt; omit intrinsic `88×64` / `960×720` dimensions |
| **Highlights Carousel Photos** (`HighlightsCarousel.tsx`) | `14` dish photos | Accurate dish alts from `cafe.config.ts` | **Yes (`width`/`height` omitted)** | Missing explicit width/height attributes |
| **Story Showcase Photo** (`InteractiveTastingStage.tsx`) | `4` chapter photos | Descriptive dish/box alts | **Yes (`width`/`height` omitted)** | Missing explicit width/height attributes |
| **Showcase Marquee Photos** (`CoffeeMarquee.tsx`) | `10` food photos (×2 loop) | Set 1 descriptive alt; duplicate Set 2 `aria-hidden="true"` | **Yes (`width`/`height` omitted)** | `loading="lazy"` on horizontal marquee leaves off-screen slides undecoded (`naturalWidth === 0`) at `scrollY=0` |
| **Gallery Photography** (`AmbienceGallery.tsx`) | `18` food photos + lightbox | Uses `photo.caption` as alt | **Yes (`width`/`height` omitted)** | Captions can be slightly richer for local/dish context; missing width/height |
| **Visit Us Preview Photo** (`FindUsSection.tsx`) | `pizzana_table_spread_paneer.webp` | Descriptive alt present | **Yes (`width`/`height` omitted)** | Missing explicit width/height attributes |
| **Brand Logos & Illustrated Icons** (`BrandLogo.tsx`, `OpeningCurtain.tsx`, `PizzaDoodles.tsx`, `PlatformLogos.tsx`) | `pizzana-crest.webp`, `sticker-*.webp`, `district-official.webp` | `alt=""` (`aria-hidden="true"`) | Has `width`/`height` (`46`–`150`) | Properly treated as decorative/redundant beside visible text (`SiteFooter` corner doodles had `aria-hidden` only on outer `span`, not `<img />`) |
| **Open Graph Cover** (`public/images/og-cover.webp`) | `og-cover.webp` (`1200×630`) | `og:image:alt` set | N/A | Raw unbranded pizza photo — lacks Pizzana wordmark, Sector 7 Kharghar identity, and editorial brand frame |

---

## 4. Prioritized Issue Register (Critical / High / Medium / Low)

| Priority | ID | Finding & Location | Impact |
|---|---|---|---|
| **Critical** | `B-01` | **Google Maps Business CID Link Not Integrated:** Site uses coordinate pin URL `?query=19.0354913,73.0634099` instead of verified Google Maps listing `https://www.google.com/maps?cid=13135426028172500403` (`cafe.config.ts`, `seo.ts`, UI links). | Disconnects directions/reviews/schema `hasMap` from the actual Google Business Profile CID entity. |
| **Critical** | `B-02` | **Orphan Indexed Page (`/about`) & Alias Duplicates (`/ambience`, `/our-story`):** `/about` is in `sitemap.xml` with zero inbound `href="/about"` links in header/footer; `/ambience` & `/our-story` emit duplicate `<title>` / `<meta description>` without `robots: noindex`. | Wastes crawl signals, leaves `/about` orphaned from internal PageRank, and triggers duplicate-meta flags. |
| **High** | `B-03` | **`/menu` Meta Title (`~731 px`) & Description (`~1,199 px`) Truncated in SERPs:** Global `template: "%s \| Pizzana"` in `layout.tsx` appends `\| Pizzana` onto long route titles. | Hurts SERP CTR and lowers Meta Data score (`59%`). |
| **High** | `B-04` | **Non-Descriptive `<h1>` on `/menu`:** Current `<h1>` is tagline `"Pizza. Pasta. Love."` rather than visible menu intent (`Explore the Pizzana Menu`), plus missing spaces between stacked heading spans across Hero/Gallery/Footer (`"Good mood,great pizza."`, `"Fresh fromthe oven."`). | Weakens primary keyword relevance (`menu`, `Kharghar`, `pizza`) for Googlebot & screen readers. |
| **High** | `B-05` | **Missing `width`/`height` on `42` Homepage / `8` Menu / `18` Gallery Photographs + Generic Menu Alts:** Causes layout shift risk in strict validators and generic `"showcase at Pizzana"` image semantics. | Reduces Google Images / accessibility readiness and triggers automated HTML attribute warnings. |
| **Medium** | `B-06` | **Unbranded Social Card (`og-cover.webp`), No Menu Share Control, & Incomplete `Restaurant` JSON-LD Properties:** Missing `@id`, `logo`, `image` array on `Restaurant` schema; unbranded OG photo; repeated `<b>` tags (`13` on `/menu`) for prices; fake `lastmod` (`2026-12-11`) in `sitemap.ts`; missing Google Search Console meta support (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`). | Reduces social share CTR, structured data completeness, and clean GSC onboarding. |
| **Low** | `B-07` | **External Backlinks (`3%` score) & `vercel.app` Subdomain:** Website hosted on `pizzanaa.vercel.app` with only `1` referring domain per Seobility. | Requires Google Business Profile updates, social profile links, local directories, and optional custom domain migration by owner. |
