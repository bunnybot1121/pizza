# Pizzana — Post-Optimization Technical & On-Page SEO Audit (`SEO_AUDIT_AFTER.md`)

**Audited Local Static Build (`out/`):** Compiled from Next.js `15.5.29` static export  
**Canonical Origin Configured:** `https://pizzanaa.vercel.app` (via `NEXT_PUBLIC_SITE_URL` / `.env.example`)  
**Google Maps Business Entity:** [`Pizzana — Google Maps Place`](https://www.google.com/maps/place/Pizzana/@19.0354913,73.0634099,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3!8m2!3d19.0354913!4d73.0634099!16s%2Fg%2F11zxf9hn12) (`cid=13135426028172500403`, `19.0354913, 73.0634099`)  
**Audit Tool:** Full-site crawler (`scratch/seo_crawler.py --mode after`) inspecting raw HTML responses and Playwright headless Chromium DOM across 6 routes and 7 responsive breakpoints (`360px`–`1920px`).

> [!IMPORTANT]
> Changes remain local and un-deployed per approval rules. External Seobility and Google Search Console live URL checks require deployment to `https://pizzanaa.vercel.app/` after owner review.

---

## 1. Before vs. After Resolution Summary (`/menu` & Sitewide)

| Audit Area | Before (`seo_crawler_before.json`) | After (`seo_crawler_after.json`) | Status |
|---|---|---|---|
| **`/menu` Meta Title** | `75` chars (`~731 px`) — double branding template (`... \| Pizzana`) | **`40` chars (`~377 px`)**: `Pizzana Menu \| Pizza & Pasta in Kharghar` | Fixed |
| **`/menu` Meta Description** | `186` chars (`~1,199 px`) | **`135` chars (`~860 px`)**: `Explore Pizzana's menu in Sector 7, Kharghar...` | Fixed |
| **Global Title Template** | `template: "%s \| Pizzana"` appended extra branding | `template: "%s"` with `title.absolute` per page | Fixed |
| **`/menu` Primary `<h1>`** | `"Pizza. Pasta. Love."` (tagline only) | **`"Explore the Pizzana Menu"`** (`"Pizza. Pasta. Love."` kept visually via `.pz-mp-tagline`) | Fixed |
| **Stacked Heading Whitespace** | `"Good mood,great pizza."`, `"Fresh fromthe oven."` | `"Good mood, great pizza."`, `"Fresh from the oven."`, `"Signature Selections"`, `"Drop by for a hot slice."`, `"Hot out of the deck, right here in Sector 7."` | Fixed |
| **Missing Image `width`/`height`** | `42` on `/`, `8` on `/menu`, `21` on `/about`, `18` on `/gallery` | **`0` missing dimensions across all 6 routes** (`src/lib/images.ts`) | Fixed |
| **Image `alt` Classification** | Menu photos used generic `"showcase at Pizzana"`; footer corner stickers relied only on parent `aria-hidden` | Unique menu category dish alts; `aria-hidden="true"` + `alt=""` set directly on every decorative `<img>` | Fixed |
| **Orphan `/about` Page & Aliases** | `/about` unlinked in header/footer; `/ambience` & `/our-story` duplicated `/gallery` & `/about` metadata | `About Pizzana` linked in footer (`href="/about"`); `/ambience` & `/our-story` emit `noindex, follow` + canonical + unique titles | Fixed |
| **Google Maps Links & `hasMap`** | Coordinate search pin (`?query=19.0354913,73.0634099`) | Verified Google Maps Place URL (`0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3`) for reviews/`hasMap` + live GPS `/maps/dir/?api=1&destination=19.0354913%2C73.0634099` for Directions CTAs (replaces bare `?cid=` redirect which opened a blank map panel) | Fixed |
| **`sitemap.xml` `lastmod`** | Hardcoded future/fake `2026-12-11T00:00:00.000Z` | Clean 4-URL canonical sitemap with fake `lastmod` removed | Fixed |
| **Branded Social Share Card** | Raw unbranded pizza photo (`og-cover.webp`) + no share control on `/menu` | Custom `1200×630` branded `og-cover.webp` + native **Share** button on `/menu` | Fixed |
| **`Restaurant` JSON-LD** | Lacked `@id`, `logo`, verified `image` array | Complete `@id`, `logo`, 4-photo `image` array, CID `hasMap`, `GeoCoordinates`, `PostalAddress`, `OpeningHoursSpecification` | Fixed |

---

## 2. Full-Site Route Verification (`seo_crawler_after.json`)

| Route | In Sitemap? | Raw HTML Status & Size | Rendered Title (`chars` / est. `px`) | Rendered Description (`chars` / est. `px`) | Canonical URL | Robots Meta | Rendered `<h1>` | JSON-LD Types | Missing Alts / Missing Dims |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Yes (`1.0`) | `200` · `104,051 B` | `Pizzana \| Pizza & Pasta in Kharghar, Navi Mumbai` (`48c` / `~448px`) | `136c` / `~865px` | `https://pizzanaa.vercel.app` | Default (`index`) | `Good mood, great pizza.` | `Restaurant` | `0` / `0` |
| `/menu` | Yes (`0.9`) | `200` · `101,449 B` | `Pizzana Menu \| Pizza & Pasta in Kharghar` (`40c` / `~377px`) | `135c` / `~860px` | `https://pizzanaa.vercel.app/menu` | Default (`index`) | `Explore the Pizzana Menu` | `Menu`, `Restaurant` | `0` / `0` |
| `/about` | Yes (`0.7`) | `200` · `43,444 B` | `About Pizzana \| Pizzeria in Kharghar` (`36c` / `~325px`) | `146c` / `~931px` | `https://pizzanaa.vercel.app/about` | Default (`index`) | `Why Kharghar gathers here` | `Restaurant` | `0` / `0` |
| `/gallery` | Yes (`0.7`) | `200` · `44,526 B` | `Pizzana Gallery \| Food & Restaurant` (`35c` / `~324px`) | `133c` / `~835px` | `https://pizzanaa.vercel.app/gallery` | Default (`index`) | `Fresh from the oven.` | `Restaurant` | `0` / `0` |
| `/ambience` | Excluded | `200` · `44,583 B` | `Pizzana Food Gallery Archive \| Kharghar` (`39c` / `~362px`) | `127c` / `~785px` | `https://pizzanaa.vercel.app/gallery` | `noindex, follow` | `Fresh from the oven.` | `Restaurant` | `0` / `0` |
| `/our-story` | Excluded | `200` · `43,221 B` | `Our Story — Pizzana in Sector 7, Kharghar` (`41c` / `~382px`) | `77c` / `~489px` | `https://pizzanaa.vercel.app/about` | `noindex, follow` | `Why Kharghar gathers here` | `Restaurant` | `0` / `0` |

- **Duplicate Titles / Descriptions:** `0` duplicates (`DUPLICATES: { titles: {}, descriptions: {} }`)
- **Heading Skips (`h1` -> `h2` -> `h3`):** `0` skips across all 6 routes
- **Raw HTML vs. Rendered DOM parity on `/menu`:** All `8` categories and `39` dishes with `₹` INR pricing are present in initial SSR HTML (`1,587` raw words; `829` rendered DOM words)
- **Horizontal Overflow (`scrollWidth - innerWidth`):** `0` on `/` and `/menu` across `360px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, and `1920px` (plus `0` on `320px` in `verify_after.py`)
- **Console / Runtime Page Errors:** `0` across all routes and viewports (`Errors: []`)

---

## 3. External & Special Files Check

- `robots.txt` (`200`): Permits `/` and advertises `Sitemap: https://pizzanaa.vercel.app/sitemap.xml`
- `sitemap.xml` (`200`): Lists `/`, `/menu`, `/about`, `/gallery` cleanly
- External link HTTP status verification (`BypassSandbox: true`):
  - `https://pizzanaa.vercel.app/` -> `200`
  - `https://www.google.com/maps/place/Pizzana/@19.0354913,73.0634099,17z/...` & `https://www.google.com/maps/dir/?api=1&destination=Pizzana%2C+Shop+No.+19%2C+Swarna+Society%2C+Sector+7%2C+Kharghar%2C+Navi+Mumbai&destination_place_id=ChIJfcMwes_D5zsRs92yTmVlSrY` -> `200` (verified live Business Profile & Place-ID route panel in Chromium)
  - `https://www.district.in/dining/mumbai/pizzana-1-kharghar-navi-mumbai` -> `200`
  - `https://www.district.in/dining/mumbai/pizzana-1-kharghar-navi-mumbai/book` -> `200`
  - `https://www.swiggy.com/city/mumbai/pizzana-kharghar-rest1468874` -> `202` (CDN bot challenge on non-browser client)
- Items resolved outside code: external referring backlinks (`3%`), Google Business Profile updates, Search Console verification token, and owner decision on a custom domain are documented in `LOCAL_SEO_ACTION_PLAN.md` and `CLIENT_ACTION_CHECKLIST.md`.
