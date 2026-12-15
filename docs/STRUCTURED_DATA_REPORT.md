# Pizzana — Schema.org Structured Data Report (`STRUCTURED_DATA_REPORT.md`)

**Generators:** `buildCafeJsonLd()` and `buildMenuJsonLd()` in [`src/lib/seo.ts`](file:///c:/Users/Sachin/pizzaan/src/lib/seo.ts)  
**Rendered Scope:** Every page renders `Restaurant` JSON-LD via [`src/app/layout.tsx`](file:///c:/Users/Sachin/pizzaan/src/app/layout.tsx); `/menu` additionally renders full `Menu` JSON-LD via [`src/app/menu/page.tsx`](file:///c:/Users/Sachin/pizzaan/src/app/menu/page.tsx).

---

## 1. `Restaurant` Schema (`/#restaurant`) Audit

| Property | Rendered Value | Verification Status |
|---|---|---|
| `@context` / `@type` / `@id` | `https://schema.org` · `Restaurant` · `https://pizzanaa.vercel.app/#restaurant` | Verified in DOM & SSR HTML |
| `name` / `url` | `Pizzana` · `https://pizzanaa.vercel.app` | Matches homepage canonical |
| `logo` | `https://pizzanaa.vercel.app/images/brand/pizzana-crest.webp` | Verified WebP (`512×512`) |
| `image` | Array (`og-cover.webp`, `pizzana_paneer_makhani.webp`, `pizzana_hero_paneer_peppers.webp`, `gen_pasta_bowl.webp`) | Authentic local dishes & OG card |
| `description` | Matches `cafeConfig.brand.tagline` | Consistent with brand identity |
| `telephone` | `+91 91670 77066` | Matches visible `tel:` CTAs & footer |
| `email` | `pizzana2026@gmail.com` | Matches visible `mailto:` CTAs in `#find-us` & footer |
| `address` (`PostalAddress`) | `Shop No. 19, Swarna Society`, `Sector 7, Kharghar`, `Maharashtra`, `410210`, `IN` | Matches Visit Us & footer copy |
| `geo` (`GeoCoordinates`) | `latitude: 19.0354913`, `longitude: 73.0634099` | Exact supplied coordinates |
| `hasMap` | `https://www.google.com/maps/place/Pizzana/@19.0354913,73.0634099,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3!8m2!3d19.0354913!4d73.0634099!16s%2Fg%2F11zxf9hn12` | Points directly to Pizzana's verified Google Maps Place listing (`cid=13135426028172500403`) |
| `servesCuisine` | `["Italian", "Pizza", "Pasta"]` | Reflects pizza & pasta categories |
| `hasMenu` | `https://pizzanaa.vercel.app/menu` | Matches menu canonical URL |
| `priceRange` | `₹600 for two` | Verified baseline config value |
| `acceptsReservations` | `"True"` + `ReserveAction` (`https://www.district.in/dining/mumbai/pizzana-1-kharghar-navi-mumbai/book`) | HTTP `200` verified |
| `openingHoursSpecification` | `Monday`–`Sunday` `13:00–23:45` (`Asia/Kolkata`) | Note: Friday closing time (`11:45 pm` vs `11:00 pm`) remains flagged for owner confirmation |
| `sameAs` | Swiggy Kharghar URL + District dining listing URL | Official Instagram/Facebook omitted until verified by owner |
| `AggregateRating` / `Review` | **Omitted intentionally** | No self-serving review markup fabricated |

---

## 2. `Menu` Schema (`/menu`) Audit

Rendered on `/menu` (`hasMenuSection` count = **`8`**, total `MenuItem` entries = **`39`**):

- **Sections Included:** `Veg Pizzas` (`10`), `Non-Veg Pizzas` (`7`), `Pasta` (`4`), `Appetizers` (`5`), `Sandwiches (Pizza Crust)` (`5`), `Refreshers` (`4`), `Salads` (`2`), `Desserts` (`2`).
- **Offer & Dietary Integrity:** Every variant emits explicit `Offer` entries with `priceCurrency: "INR"` and visible variant labels (e.g., `"S (8\") (Dine-in)" -> 149`, `"M (10\") (Dine-in)" -> 249`, `"L (12\") (Dine-in)" -> 379`), plus `suitableForDiet: "https://schema.org/VegetarianDiet"` on veg items.
- **SSR HTML Availability:** Verified directly in raw static HTML (`out/menu.html`) with `0` JSON parse errors.

---

## 3. Validation Status & Post-Deploy Step

- **Local Validation:** Parsed all `<script type="application/ld+json">` blocks in `out/*.html` via Python (`json.loads`) and rendered Playwright DOM (`seo_crawler_after.json`) — zero syntax errors across all `6` routes.
- **Online Schema.org Validator / Google Rich Results Test:** Cannot run directly against `https://pizzanaa.vercel.app/` prior to approved deployment (current code is un-deployed locally and the sandbox has restricted offline package/UI tooling). Run both online validators against `/` and `/menu` immediately after deploying.
