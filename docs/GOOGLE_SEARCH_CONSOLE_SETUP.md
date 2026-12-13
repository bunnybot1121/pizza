# Pizzana — Google Search Console Readiness & Monitoring Guide (`GOOGLE_SEARCH_CONSOLE_SETUP.md`)

`pizzanaa.vercel.app` is pre-configured for zero-friction Google Search Console onboarding. No fake verification tokens were added to production code.

---

## 1. Code Readiness Already Built

- **HTML Meta Verification Hook:** [`src/app/layout.tsx`](file:///c:/Users/Sachin/pizzaan/src/app/layout.tsx) reads `process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and automatically outputs `<meta name="google-site-verification" content="..." />` across all pages when defined.
- **Environment Variable Template:** Documented in [`.env.example`](file:///c:/Users/Sachin/pizzaan/.env.example).
- **Crawl & Index Infrastructure:** [`src/app/sitemap.ts`](file:///c:/Users/Sachin/pizzaan/src/app/sitemap.ts) (`https://pizzanaa.vercel.app/sitemap.xml`) and [`src/app/robots.ts`](file:///c:/Users/Sachin/pizzaan/src/app/robots.ts) (`https://pizzanaa.vercel.app/robots.txt`) serve cleanly without fake `lastmod` dates or blocked CSS/JS assets.

---

## 2. Step-by-Step Setup & Monitoring Checklist (Run After Deployment)

1. **Add the Property:** Open Google Search Console (`search.google.com/search-console`) and add URL-prefix property `https://pizzanaa.vercel.app/` (or Domain property once migrated to a custom domain).
2. **Verify Ownership (Two Clean Methods):**
   - **HTML Meta Tag (Recommended on `vercel.app`):** Copy only the token string from GSC's HTML tag method, set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` in Vercel Environment Variables, and redeploy.
   - **DNS TXT Record:** Recommended once a custom apex domain (`pizzana.in` / similar) is connected.
3. **Submit the Sitemap:** In Search Console -> *Indexing -> Sitemaps*, submit `sitemap.xml` (`https://pizzanaa.vercel.app/sitemap.xml`) and confirm `4` discovered URLs (`/`, `/menu`, `/about`, `/gallery`).
4. **Inspect the Homepage URL:** Run *URL Inspection* on `https://pizzanaa.vercel.app/` -> verify Googlebot fetches `Restaurant` JSON-LD and canonical matches `https://pizzanaa.vercel.app`.
5. **Inspect the Menu URL:** Run *URL Inspection* on `https://pizzanaa.vercel.app/menu` -> verify rendered screenshot includes headings (`Explore the Pizzana Menu`), `Veg Pizzas`, `Non-Veg Pizzas`, `Pasta`, `₹` pricing, and `Menu` JSON-LD.
6. **Request Indexing Judiciously:** Click *Request Indexing* once for `/` and `/menu` (and `/about` if newly surfaced) after the approved deployment — do not repeatedly re-submit unchanged URLs.
7. **Monitor Page Indexing:** Check *Pages* report for unexpected `4xx`, redirect errors, or accidental indexation of `/ambience` / `/our-story` (both should stay excluded via `noindex, follow`).
8. **Monitor Search Impressions:** Track growth for local Kharghar queries (`Pizzana Kharghar`, `pizza in Kharghar`, `Pizzana menu`) under *Performance -> Search results*.
9. **Monitor Search Clicks & CTR:** Watch CTR impact from the shortened `/menu` title (`40c`) and homepage title (`48c`).
10. **Monitor Core Web Vitals:** Once CrUX traffic accumulates, check *Experience -> Core Web Vitals* (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1` on mobile and desktop).
11. **Investigate Indexing or Enhancement Warnings:** Watch *Enhancements* / *Unparsable structured data* and fix any property warnings before requesting validation.
