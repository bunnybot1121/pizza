# Pizzana — Client Verification & Approval Ledger

All verified public listing facts used across the application are centralized in [cafe.config.ts](file:///c:/Users/Sachin/pizzaan/src/config/cafe.config.ts). Nothing below has been fabricated or guessed.

---

## 1. Verified Information (Confirmed via Google Maps, District & Swiggy Public Listings)

- **Business Name:** Pizzana (Marathi script on Maps: `पिझ्झाना`)
- **Coordinates:** `19.0354913, 73.0634099`
- **Google Maps URL:** `https://www.google.com/maps/place/Pizzana/@19.0354913,73.0634099,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c3cf7a30c37d:0xb64a65654eb2ddb3!8m2!3d19.0354913!4d73.0634099!16s%2Fg%2F11zxf9hn12`
- **Google Maps Directions URL:** `https://www.google.com/maps/dir/?api=1&destination=Pizzana%2C+Shop+No.+19%2C+Swarna+Society%2C+Sector+7%2C+Kharghar%2C+Navi+Mumbai&destination_place_id=ChIJfcMwes_D5zsRs92yTmVlSrY`
- **Address:** Shop No. 19, Swarna Society, Sector 7, Kharghar, Navi Mumbai, Maharashtra 410210
- **Primary Google Maps Phone:** `074000 66464` (`tel:+917400066464`)
- **Verified Ordering Channel (Swiggy):** `https://www.swiggy.com/city/mumbai/pizzana-kharghar-rest1468874`
- **Verified Table Booking Channel (District Dining):** `https://www.district.in/dining/mumbai/pizzana-1-kharghar-navi-mumbai/book`
- **Observed Dietary Mix:** Serves both **Vegetarian** and **Non-Vegetarian** dishes (FSSAI green Veg & red Non-Veg indicators applied across UI and Schema).
- **Verified Online Item Prices Indexed (Swiggy Kharghar):**
  - `Plain Cheese Pizza` (Veg): Small `₹270` · Medium `₹421` · Large `₹641`
  - `Solo Pizza` (Non-Veg — BBQ Chicken / Chicken Tikka / Spicy Chicken): Small `₹348` · Medium `₹652` · Large `₹928`
  - `Chicken Tikka Pizza` (Non-Veg): Small `₹506`
  - `Peppy Paneer Sandwich` (Veg Crustwich): Indicative `₹353` online
  - `Chicken Tikka Salad` (Non-Veg): Indicative `₹505` online

---

## 2. Unverified Items & Discrepancies Requiring Business Owner Approval

| Item | Current Public Discrepancy / Status | Action Required From Owner |
|---|---|---|
| **Printed Dine-In Prices** | `Garden Cheese`, `Simply Veg`, `Spicy Veg`, `Paneer Makhani`, `Mother's Recipe`, `Chicken Sandwich`, `Barbecued Chicken Salad`, `Chocolate Lava Cake`, and `Chocolate Mousse` currently show `"Check in-store"` rather than guessed prices; displayed `₹` prices reflect online aggregator indexing. | Share the official printed dine-in menu card PDF/sheet with confirmed `Small / Medium / Large` and takeaway prices. |
| **Opening Hours Discrepancy** | District JSON-LD lists **Mon–Sun `1:00 PM – 11:45 PM`**, whereas Google Maps displayed **`12:00 PM – 1:00 AM` on Friday**. Both are surfaced cleanly via an explanatory note in [FindUsSection.tsx](file:///c:/Users/Sachin/pizzaan/src/components/sections/FindUsSection.tsx). | Confirm official daily weekday vs weekend opening and late-night closing times. |
| **Phone Number Difference** | Google Maps primary number is **`074000 66464`**; District Dining JSON-LD listed **`+918424011794`**. | Confirm which contact number should be primary on click-to-call and footer. |
| **Live Production Domain** | Currently set to placeholder `https://pizzana-kharghar.example.com` in `cafeConfig.siteUrl`. Printing `/menu` QR codes is **guarded/disabled in the QR modal** until replaced with a real `https://` domain. | Confirm Pizzana's live production domain before generating or printing table QR codes. |
| **Social / WhatsApp / Email / Zomato Ordering** | No verified Instagram handle, business WhatsApp ordering number, official email, or direct Zomato checkout URL was confirmed without assumptions. Fake links were omitted. | Provide verified handles/numbers so they can be enabled cleanly inside `cafe.config.ts`. |
| **Customer Testimonials** | Fake reviews and invented customer quotes were intentionally excluded. Currently shows verified platform summary links + `Leave Google Feedback` CTA. | Confirm whether verified, owner-approved Google review excerpts should be featured later. |
