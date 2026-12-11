# Pizzana — Asset Inventory & Client Requirements

This manifest documents all visual assets active in `public/images/` and `public/fonts/`, clearly separating **Client-Supplied Photography (18 photos)** from the remaining **Illustrative Placeholders** and missing brand/interior items needed from the business owner.

---

## 1. Integrated Client-Supplied Photography (`public/images/`)

Converted cleanly from the client-supplied uploads into progressive `.webp` assets:

| Asset Path | Pixel Dimensions | Size | Usage Location | Subject & Notes |
|---|---|---|---|---|
| `pizzana_plain_cheese.webp` | `960 × 857` | `92,628 B` | Hero Slide #1, Highlights Card #1, About Crust Stage, Menu Veg Pizzas Thumb, Gallery | Classic mozzarella & herb pizza on oak paddle |
| `pizzana_bbq_chicken.webp` | `1024 × 676` | `132,720 B` | Hero Slide #2, Highlights Card #4, Marquee Slide, Menu Non-Veg Thumb, Gallery | Barbecued Chicken & mushroom pizza with onions |
| `pizzana_garden_cheese.webp` | `1024 × 682` | `59,320 B` | Hero Slide #3, Marquee Slide, Gallery | Sweet corn, bell pepper, tomato & onion Veg pie |
| `pizzana_hero_paneer_peppers.webp` | `1024 × 616` | `117,462 B` | Hero Slide #4, `og-cover.webp` (`1200×630` / `129,328 B`) | Spiced paneer & bell pepper pie beside pizza cutter |
| `pizzana_chicken_tikka_board.webp` | `1024 × 680` | `133,258 B` | Hero Slide #5, Highlights Card #2, About Kitchen Stage, Menu Salads Thumb, Gallery | Chicken Tikka Pizza with onions, cilantro & spice bowls |
| `pizzana_spiced_paneer_peppers.webp` | `900 × 947` | `97,648 B` | Reserve / Highlights | Paneer tikka & bell pepper pie on engraved `VEG` board |
| `pizzana_paneer_makhani.webp` | `1024 × 944` | `118,248 B` | Showcase Marquee, Gallery | Paneer Makhani pizza drizzled with spiced sauce & scallions |
| `pizzana_table_spread_paneer.webp` | `880 × 927` | `117,560 B` | Visit Preview Card (`FindUsSection`), Showcase Marquee | Big Paneer pizza + 4 mini crust bites + condiments |
| `pizzana_full_feast_overhead.webp` | `721 × 1024` | `143,740 B` | Highlights Card #5, About Late Hours Stage, Marquee, Gallery #1 | Overhead group spread (half-chicken, paneer pie, mini bites) |
| `pizzana_crust_bites.webp` | `935 × 1024` | `93,164 B` | About Crustwich Stage, Gallery #3 | 4 mini toasted open crust bites on oak paddle |
| `pizzana_nonveg_keema_tikka.webp` | `960 × 1011` | `73,064 B` | Backup Non-Veg pie | Chicken tikka & spiced mince pizza on `NON` board |
| `pizzana_nonveg_chicken_sausage.webp` | `960 × 1011` | `86,898 B` | Gallery #4 | Chicken sausage & roast chicken strips on `NON` board |
| `pizzana_capsicum_jalapeno.webp` | `1024 × 682` | `100,050 B` | Gallery #5 | Green pepper, onion & jalapeno veg pie |
| `pizzana_mushroom_onion.webp` | `1024 × 682` | `101,820 B` | Gallery #6 | Sliced mushroom & red onion pie on parchment |
| `pizzana_olive_jalapeno_slate.webp` | `1024 × 682` | `91,612 B` | Stored ready for menu detail | Black olive, jalapeno & red onion veg pie |
| `pizzana_veg_paneer_corn.webp` | `935 × 1024` | `86,192 B` | Stored ready for menu detail | Paneer, corn & mushroom veg pie on `VEG` paddle |
| `pizzana_pepperoni_chicken.webp` | `1024 × 604` | `122,434 B` | Stored ready for Non-Veg promo | Pepperoni/chicken slices & basil on dark wood |
| `pizzana_spicy_veg_jalapeno.webp` | `1024 × 675` | `132,630 B` | Stored ready for Spicy Veg promo | Pickled jalapeno & olive pie beside cutter |

---

## 2. Remaining Placeholders (Explicitly Labelled)

| File | Size | Usage Location | Required Client Replacement |
|---|---|---|---|
| `gen_paneer_sandwich.webp` | `95,212 B` (`780 × 1040`) | Highlights Card #3 & Menu `Pizza Crust Sandwiches` thumbnail | Supply real photo of Pizzana's folded **Peppy Paneer** & **Chicken Pizza Crust Sandwich**. |
| `gen_lava_dessert.webp` | `61,106 B` (`780 × 1040`) | Menu `Chocolate Desserts` thumbnail | Supply real photo of Pizzana's **Chocolate Lava Cake** and **Chocolate Mousse**. |

---

## 3. Additional Client Assets Needed Before Go-Live

1. **Official Brand Logo:** High-resolution vector `.svg` (or transparent `.png`) of Pizzana's official wordmark & emblem once supplied by the owner, replacing the illustrated wood-fired medallion in [BrandLogo.tsx](file:///c:/Users/Sachin/pizzaan/src/components/brand/BrandLogo.tsx) and [icon.png](file:///c:/Users/Sachin/pizzaan/public/icon.png).
2. **Restaurant Interior & Exterior Shots (`min. 1200×1500` portrait & `1600×900` landscape):** Shopfront at Shop No. 19, Swarna Society, indoor seating area, pizza deck oven, and packaging boxes.
3. **Specific Dish Photography:** Dedicated photos of folded **Peppy Paneer Sandwich**, **Chicken Sandwich**, **Barbecued Chicken Salad**, **Chicken Tikka Salad**, **Chocolate Lava Cake**, and **Chocolate Mousse** in natural light.
