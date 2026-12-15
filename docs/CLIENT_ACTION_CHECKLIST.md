# Pizzana — Owner & Marketing Handoff Checklist (`CLIENT_ACTION_CHECKLIST.md`)

Technical, structural, metadata, image, and Schema.org fixes are complete in the codebase and verified locally. The items below require **business-owner input, verification, or external account access**.

---

## 1. Information Requiring Owner Confirmation (Unresolved in Repo)

- [ ] **Friday Opening/Closing Hours:** Website currently displays `Mon – Sun: 1:00 pm – 11:45 pm` (and notes potential variance on Fridays, e.g., `11:00 pm`). Confirm exact Friday hours so [`src/config/cafe.config.ts`](file:///c:/Users/Sachin/pizzaan/src/config/cafe.config.ts) can remove ambiguity.
- [ ] **Menu & Pricing Sign-Off:** Confirm all `39` dishes (`Veg Pizzas`, `Non-Veg Pizzas`, `Pasta`, `Appetizers`, `Sandwiches`, `Refreshers`, `Salads`, `Desserts`), `₹` dine-in rates vs. Swiggy rate note, and `Classic (Regular)` / `Thin & Crispy` / `Cheese Burst (+₹89)` / `Whole Wheat (+₹59)` crust options are current.
- [x] **Contact Phone Number & Email:** Owner confirmed `+91 91670 77066` (`tel:+919167077066`) and `pizzana2026@gmail.com` (`mailto:pizzana2026@gmail.com`) across the website and structured data. Note: confirm if Google Business Profile still showing `074000 66464` should be updated to `+91 91670 77066` for strict NAP consistency.
- [ ] **Direct Google Review Link:** Currently all feedback/review CTAs safely link to Pizzana's verified [Google Maps Place listing](https://www.google.com/maps/place/Pizzana/@19.0354913,73.0634099,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3!8m2!3d19.0354913!4d73.0634099!16s%2Fg%2F11zxf9hn12) (`View on Google Maps`). Provide your official direct Review URL (`https://g.page/r/.../review`) if you want a one-tap review prompt added.
- [ ] **Official Social Handles:** Confirm official Instagram / Facebook URLs so they can be added to `sameAs` in `Restaurant` JSON-LD and Footer social links.
- [ ] **Custom Branded Domain Decision:** Confirm whether Pizzana will remain on `https://pizzanaa.vercel.app/` or migrate to a custom domain (e.g., `.in` / `.com`). Do not buy DNS before approving deploy strategy.

---

## 2. Google Business Profile (GBP) Verification & Updates

- [ ] Sign into the verified Google Business Profile matching `0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3` (`cid=13135426028172500403`).
- [ ] Set **Website URL** to `https://pizzanaa.vercel.app/` and **Menu URL** to `https://pizzanaa.vercel.app/menu`.
- [ ] Verify exact Name (`Pizzana`), Category (`Pizza restaurant`), Address (`Shop No. 19, Swarna Society, Sector 7, Kharghar, Navi Mumbai, Maharashtra 410210`), Coordinates (`19.0354913, 73.0634099`), Phone (`+91 91670 77066`), Email (`pizzana2026@gmail.com`), and Opening Hours.
- [ ] Upload high-resolution photos of your interior dining seating, storefront signage, and signature pizzas/pasta (note: on-site Gallery currently showcases food photography only).
- [ ] Encourage genuine, un-incentivized reviews from satisfied and everyday diners alike, and reply professionally to all reviews.

---

## 3. Pre-Launch & Post-Deploy Checklist

- [ ] Approve code changes for production deployment to `https://pizzanaa.vercel.app/`.
- [ ] Paste Google Search Console meta verification token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Environment Variables if using meta-tag verification (see [`GOOGLE_SEARCH_CONSOLE_SETUP.md`](file:///c:/Users/Sachin/pizzaan/docs/GOOGLE_SEARCH_CONSOLE_SETUP.md)).
- [ ] After deploy, submit `https://pizzanaa.vercel.app/sitemap.xml` in Search Console and validate `/` and `/menu` on:
  - Google Rich Results Test
  - Schema.org Validator
  - Google PageSpeed Insights (mobile & desktop)
  - Seobility SEO Checker (live URL re-audit)
- [ ] Verify physical printed QR signage (`https://pizzanaa.vercel.app/`) still resolves cleanly and verify Android Chrome + iPhone Safari on real phones.
