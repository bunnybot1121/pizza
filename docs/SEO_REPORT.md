# Pizzana — Technical & Local SEO Report

Built in [src/lib/seo.ts](file:///c:/Users/Sachin/pizzaan/src/lib/seo.ts), [src/app/layout.tsx](file:///c:/Users/Sachin/pizzaan/src/app/layout.tsx), [src/app/menu/page.tsx](file:///c:/Users/Sachin/pizzaan/src/app/menu/page.tsx), [src/app/sitemap.ts](file:///c:/Users/Sachin/pizzaan/src/app/sitemap.ts), and [src/app/robots.ts](file:///c:/Users/Sachin/pizzaan/src/app/robots.ts).

---

## 1. Implemented SEO & Structured Data Foundations

- **Unique Metadata & Canonicals per Route:**
  - `/` (`Pizzana — Pizzas & Crust Sandwiches in Sector 7, Kharghar`)
  - `/menu` (`Pizzana Menu — Veg & Non-Veg Pizzas, Crust Sandwiches & Desserts`)
  - `/about` (`About Pizzana — Kharghar Pizzeria`)
  - `/gallery` (`Gallery — Pizzana Sector 7 Kharghar`)
  - Includes Open Graph & Twitter large summary cards backed by [og-cover.webp](file:///c:/Users/Sachin/pizzaan/public/images/og-cover.webp) (`1200 × 630`).
- **Accurate `Restaurant` Schema.org JSON-LD (`buildCafeJsonLd`):**
  - Coordinates anchored directly at `19.0354913, 73.0634099` (`GeoCoordinates`).
  - Address: `Shop No. 19, Swarna Society, Sector 7, Kharghar, Navi Mumbai, Maharashtra 410210`.
  - `hasMap`, `hasMenu` (`.../menu`), `acceptsReservations: "True"`, `potentialAction` (`ReserveAction` linking to District Dining booking), and `sameAs` linking verified Swiggy & District URLs.
  - Excludes fabricated `AggregateRating` or fake `Review` schema nodes.
- **Crawlable `Menu` Schema.org JSON-LD (`buildMenuJsonLd`):**
  - Emits all 5 menu categories and 14 crawlable items as standard HTML on `/menu`.
  - Annotates **only** vegetarian items (`dietary === 'veg'`) with `suitableForDiet: https://schema.org/VegetarianDiet` and emits `Offer` price objects strictly where verified aggregator prices exist.
- **Discovery Files:** Static `sitemap.xml` (`/`, `/menu`, `/about`, `/gallery`) and `robots.txt` (`Allow: /`) auto-generated into `out/`.
- **Performance Guard for Map SEO:** On-demand interactive Google Map embed inside [FindUsSection.tsx](file:///c:/Users/Sachin/pizzaan/src/components/sections/FindUsSection.tsx) prevents initial LCP/INP blocking on mobile while providing instant turn-by-turn directions.

---

## 2. Business Owner Onboarding Steps (Required Before Public Indexing)

1. **Set Live Domain:** Replace `'https://pizzana-kharghar.example.com'` in [cafe.config.ts](file:///c:/Users/Sachin/pizzaan/src/config/cafe.config.ts) (`siteUrl`) and flip `isPlaceholderDomain` to `false`.
2. **Google Search Console:** Verify ownership of the live domain via DNS TXT record, inspect canonical URLs, and submit `https://<domain>/sitemap.xml`.
3. **Google Business Profile Synchronization:**
   - Add the new website URL and direct menu URL (`https://<domain>/menu`) inside Google Business Profile (`Pizzana · Sector 7 Kharghar`).
   - Reconcile closing hours (11:45 PM vs Friday 1:00 AM) and confirm primary telephone (`074000 66464` vs `+91 84240 11794`) consistently across Google Maps, District, and Swiggy.
4. **Menu & Asset Finalization:** Supply full printed dine-in item pricing so every `MenuItem` can publish verified `Offer` values in structured data.
