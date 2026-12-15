# Pizzana — Local SEO & Backlink Acquisition Plan (`LOCAL_SEO_ACTION_PLAN.md`)

External off-page metrics (`3%` external factors, `1` referring domain per Seobility baseline) cannot be solved in frontend source code alone. This plan sets out practical, white-hat steps for Pizzana in Sector 7, Kharghar, Navi Mumbai.

> [!NOTE]
> All actions follow strict NAP (Name, Address, Phone) consistency and avoid spam directories, link schemes, paid link networks, or incentivized/fake reviews.

---

## 1. Canonical NAP Standards (Use Identically Everywhere)

- **Business Name:** `Pizzana`
- **Address:** `Shop No. 19, Swarna Society, Sector 7, Kharghar, Navi Mumbai, Maharashtra 410210, India`
- **Telephone:** `+91 91670 77066` (`tel:+919167077066`)
- **Email:** `pizzana2026@gmail.com`
- **Primary Website:** `https://pizzanaa.vercel.app/` (or future custom domain once migrated)
- **Menu URL:** `https://pizzanaa.vercel.app/menu`
- **Google Maps Listing:** `https://www.google.com/maps/place/Pizzana/@19.0354913,73.0634099,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3!8m2!3d19.0354913!4d73.0634099!16s%2Fg%2F11zxf9hn12` (`cid=13135426028172500403`)

---

## 2. Immediate Priority Channels (Zero Cost / High Trust)

1. **Google Business Profile (Primary Local Anchor)**
   - Confirm website field points to `https://pizzanaa.vercel.app/` and Menu URL field points to `https://pizzanaa.vercel.app/menu`.
   - Confirm primary category (`Pizza restaurant` / secondary categories only as accurate, e.g., `Italian restaurant` or `Fast food restaurant`).
   - Confirm Sector 7, Swarna Society pin coordinates (`19.0354913, 73.0634099`) and Friday closing hour.
   - Upload crisp photos of actual dishes (Classic Cheese, Chicken Tikka, Penne Alfredo, Pizza-Crust Sandwiches, storefront exterior signage).
   - Post weekly/monthly updates (new menu combos, late-evening dine-in hours) linking cleanly back to `/menu`.

2. **Verified Delivery & Dining Platforms (Consistent Profiles + Links)**
   - **Swiggy:** Keep `https://www.swiggy.com/city/mumbai/pizzana-kharghar-rest1468874` NAP details aligned with dine-in listing.
   - **District by Zomato:** Keep `https://www.district.in/dining/mumbai/pizzana-1-kharghar-navi-mumbai` aligned with website hours, address, and website link where supported.
   - **Zomato / Magicpin / EazyDiner (only if claiming official pages):** Claim owner profiles rather than creating duplicate entries; keep NAP exact.

3. **Owned Official Social Profiles (Reclaim Brand Entities)**
   - Link `https://pizzanaa.vercel.app/` (or `/menu` via link-in-bio) from Pizzana's official **Instagram** and **Facebook Page** bios (once confirmed by owner, add handles to `sameAs` in `src/config/cafe.config.ts`).
   - Add Kharghar location tags to Instagram posts (`Sector 7, Kharghar, Navi Mumbai`).

---

## 3. Authentic Local Community & Press Opportunities (Kharghar / Navi Mumbai)

- **Local Hyperlocal News & Campus Communities:** Reach out to genuine Navi Mumbai / Kharghar food creators, college society pages (NIFT, ITM, YMT, Bharti Vidyapeeth Kharghar areas near Sector 7), and Navi Mumbai food publications for tasting invitations — never offer payment strictly for dofollow backlinks.
- **Legitimate Indian Business Directories (Selective Only):** Claim profiles only on established platforms used by real diners (Justdial, Sulekha, IndiaMART only if appropriate, Zomato/Swiggy) with exact Sector 7 NAP — avoid bulk low-quality web directories.
- **Printed Table Materials & Takeaway Inserts:** Existing print QR artwork stays locked to `https://pizzanaa.vercel.app/`, while in-store table tents or bill sleeves using `https://pizzanaa.vercel.app/menu` drive real repeat branded searches and bookmark visits.

---

## 4. Custom Domain Migration Readiness

`pizzanaa.vercel.app` is structured around a single `NEXT_PUBLIC_SITE_URL` origin (`src/config/cafe.config.ts`, `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`). When the owner selects a dedicated branded domain (e.g., `pizzana.in` or `pizzanakharghar.com` — do not purchase without owner sign-off):

1. Enable HTTPS and pick one canonical hostname (apex or `www`).
2. Set `NEXT_PUBLIC_SITE_URL` in `.env` and Vercel project settings, then rebuild so canonicals, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD `@id`/`url`/`hasMenu` update automatically.
3. Configure HTTP `301` / `308` permanent redirects from `https://pizzanaa.vercel.app/*` to the new domain so existing printed QR codes and bookmarks forward cleanly.
4. Update Google Business Profile, Swiggy, District, social bios, and verify the new domain property in Google Search Console.
