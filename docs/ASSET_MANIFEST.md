# Asset Inventory & Replacement Brief

All assets listed below were observed directly via network inspection of `https://www.salttcafe.com/` across `/`, `/menu`, `/our-story`, and `/ambience`.

**Strict Asset Policy:** No proprietary logos, brand wordmarks, restaurant photography, Supabase storage URLs, or copyrighted 3D models from `salttcafe.com` are copied into the reconstructed client website. Every third-party reference asset is cataloged below with licensing status and a replacement requirement.

---

## 1. Reference Asset Manifest (Measured)

### Brand & Logos
| Asset URL | Format | Dimensions | Byte Size | Usage Location | Ownership / License |
|---|---|---|---|---|---|
| `https://www.salttcafe.com/images/logo/saltt-logo.png` | PNG | `1245 × 699` | `66,345 B` (`64.8 KB`) | Navbar (`.sn-brand-img`) & Footer (`.ft-logo`) | Proprietary (`saltt Continental Café`) — **Replace** |
| `https://www.salttcafe.com/images/logo/saltt-final-logo.jpeg` | JPEG | Unmeasured (favicon) | N/A | `<link rel="icon">` | Proprietary — **Replace** |
| Inline SVG Wordmark (`zs` & Footer fallback) | Inline SVG | `420×160` / `650×520` | Inline JS | Opening Curtain (`zs`), Footer fallback (`tV`) | Proprietary — **Replace** |

### Fonts
| Asset URL | Format | Weight | Byte Size | Usage | License / Notes |
|---|---|---|---|---|---|
| `https://www.salttcafe.com/font/oswald.regular.ttf` | TTF | `400` | `50,944 B` | Global override in `index.css` (aliased as Oswald & Figtree) | SIL OFL (Oswald), but global override broke serif/sans pairing |
| `https://www.salttcafe.com/font/oswald.bold.ttf` | TTF | `700` | `53,056 B` | Global override in `index.css` (aliased as Oswald & Fraunces) | SIL OFL |
| `https://fonts.googleapis.com/css2?family=Fraunces...&family=Figtree...` | CSS/WOFF2 | `500..800`, `400..600` | External CSS | Imported in `OurStory` `<style>` (overridden on prod) | SIL OFL (Google Fonts) — Recommended proper pairing for editorial cafe |

### 3D Model
| Asset URL | Format | Dimensions | Byte Size | Usage Location | Ownership / License |
|---|---|---|---|---|---|
| `https://www.salttcafe.com/models/burger.glb` | glTF Binary (`.glb`) | 3D multi-mesh | **`31,319,268 B` (`29.9 MB`)** | `#our-story` Three.js WebGL stage (eagerly preloaded on *all* routes!) | Unknown / Proprietary — **Do NOT reuse**; replace with lightweight original interactive asset (< 150 KB) |

### Hero & Fallback Dish Photography (`/images/dishes/`)
| Asset URL | Format | Dimensions | Byte Size | Usage Location | Status / Replacement |
|---|---|---|---|---|---|
| `https://www.salttcafe.com/images/dishes/dish1.jpg` | JPEG | `736 × 920` | `88,021 B` | Hero Slide 1 (Burgers) & Highlights fallback | Proprietary — **Replace** |
| `https://www.salttcafe.com/images/dishes/dish2.jpg` | JPEG | `736 × 920` | `100,473 B` | Hero Slide 3 (Fries) & Highlights fallback | Proprietary — **Replace** |
| `https://www.salttcafe.com/images/dishes/dish4.jpg` | JPEG | `736 × 736` | `94,060 B` | Hero Slide 2 (Pizza) & Highlights fallback | Proprietary — **Replace** |
| `https://www.salttcafe.com/images/dishes/dish8.jpg` | JPEG | `736 × 1202` | `102,141 B` | Hero Slide 4 (Shakes) & Highlights fallback | Proprietary — **Replace** |
| `dish3.jpg`, `dish5.jpg`, `dish6.jpg`, `dish7.jpg`, `dish9.jpg`, `dish10.jpg` | JPEG | Dish fallbacks | `46.7 KB – 144.6 KB` | Highlights fallback thumbnails (`RB/dishN.jpg`) | Proprietary — **Replace** |

### Live Supabase Menu Highlights Photography (`cafe-images/menu-highlights/`)
*(Note: All 10 photos served raw at 6048×4032 / 4032×6048 DSLR resolution despite `~298×398px` render size!)*
| Slot & Dish | Byte Size | Natural Dimensions | Usage | Status |
|---|---|---|---|---|
| `slot-1` Mexican King Burger | `308,621 B` | `6048 × 4032` | `#highlights` Card 01 | Proprietary — **Replace** |
| `slot-2` Korean Cheesy Fries | `690,543 B` | `6048 × 4032` | `#highlights` Card 02 | Proprietary — **Replace** |
| `slot-3` Cheese Melting Gravy Momos | `371,412 B` | `6048 × 4032` | `#highlights` Card 03 | Proprietary — **Replace** |
| `slot-4` Four Cheese Pizza | `777,058 B` | `6048 × 4032` | `#highlights` Card 04 | Proprietary — **Replace** |
| `slot-5` Hot Passion Spicy Maggie | `387,053 B` | `4032 × 6048` | `#highlights` Card 05 | Proprietary — **Replace** |
| `slot-6` Alfredo Pasta | `374,894 B` | `6048 × 4032` | `#highlights` Card 06 | Proprietary — **Replace** |
| `slot-7` Garlic Bread | `656,969 B` | `4032 × 6048` | `#highlights` Card 07 | Proprietary — **Replace** |
| `slot-8` Blue Heaven Mojito | `463,031 B` | `4032 × 6048` | `#highlights` Card 08 | Proprietary — **Replace** |
| `slot-9` Hot Chocolate | `379,658 B` | `6048 × 4032` | `#highlights` Card 09 | Proprietary — **Replace** |
| `slot-10` Rose Delight Shake | `404,928 B` | `4032 × 6048` | `#highlights` Card 10 | Proprietary — **Replace** |

### Coffee Showcase Photography (`cafe-images/coffee/`)
| Slot | Byte Size | Usage | Status |
|---|---|---|---|
| `slot-1` – `slot-6` | `295 KB – 1,059 KB` each (`3.94 MB` total) | `#coffee-showcase` horizontal drag strip | Proprietary — **Replace** |

### Menu Item Badges (`/images/menu/img1..13.jpg`)
| Assets | Format | Byte Sizes | Usage | Status |
|---|---|---|---|---|
| `img1.jpg` – `img13.jpg` | JPEG | `22.4 KB – 69.7 KB` | `/menu` ("Snacks & Sips") category circular stickers & combo cards | Proprietary — **Replace** |

### Ambience Interior Photography (`ambience/` + `cafe-images/ambience/`)
| Assets | Format | Dimensions | Byte Sizes | Usage | Status |
|---|---|---|---|---|---|
| Local fallbacks `img1.jpg`–`img8.jpg` | JPEG | Local fallback | `71.6 KB – 175.7 KB` | `/ambience` initial render | Proprietary — **Replace** |
| Live Supabase `slot-1`–`slot-8` | JPEG | `6048 × 4032` | `679 KB – 1,564 KB` (`8.2 MB` total) | `/ambience` gallery wall + lightbox | Proprietary — **Replace** |

### Inline SVG Illustrations, Icons & Masks
- Hero `#sh-frame` S-curve `<clipPath>` & `.sh-outline` hairline
- Hero rotating scalloped stamp (`Us()` 240-point sine perimeter path)
- Hero & Footer & Menu scattered background doodles (coffee bean, heart, coffee cup, pizza slice, burger, syringe, cupcake, lemon slice)
- Story 4 chapter sticker illustrations (`AN`: espresso mug with steam, cheese syringe plunging onto burger bun, botanical leaf, salt shaker with `"tt"` & rising salt grains)
- Menu category line-art stickers (`burger`, `fries`, `momos`, `wrap`, `pizza`, `kulhad`, `sandwich`, `bowl`, `basket`, `toast`, `bread`, `nacho`, `glass`, `shake`, `cup`, `dessert`)
- Find Us hanging open/closed sign (`FB`)
- Ambience festoon bulb string (`am-lights`) & candle (`am-candle`)
- Footer 24-arch scalloped awning (`ft-awning`)
- **Action:** Reconstruct **all decorative vectors, icons, and masks as original SVG geometry** tailored to the client café's identity (using Lucide icons for UI controls + custom bespoke café line-art SVGs).

---

## 2. Client Asset Generation & Replacement Brief

Until the commercial café client supplies licensed photography and brand files, all visual slots will use **original, high-craft studio-generated / SVG / procedural WebP assets** (zero copyrighted scraping, zero external broken placeholder links, zero `salttcafe.com` URLs).

### Required Client Deliverables Checklist (Before Production Launch)
1. **Brand Identity Files:**
   - Primary horizontal lockup SVG + transparent PNG (`>= 1200px` wide) in light-on-dark and dark-on-light variants
   - Square favicon (`512×512` PNG + `icon.svg`) and `1200×630` Open Graph social sharing banner
2. **Hero Food & Drink Photography (4 portrait/square frames, min `1200×1400` WebP `< 180 KB`):**
   - Hero Slide 1: Signature café burger / savory sourdough toast or specialty plate, warm moody lighting, warm wood/stone surface
   - Hero Slide 2: Artisan wood-fired / sourdough pizza cheese pull
   - Hero Slide 3: Loaded crispy fries / small plate sharing dish
   - Hero Slide 4: Signature iced coffee / specialty cooler / milk beverage
3. **Menu Highlights (8–10 vertical `3:4` photos, `900×1200` WebP `< 120 KB` each):**
   - Clean, centered overhead or 45-degree dish composition so arch crop (`border-radius: 999px 999px 26px 26px`) frames food cleanly without cutting main subject edges
4. **Ambience & Interior Gallery (6–8 editorial interior photos, `1400px` max edge WebP `< 200 KB` each):**
   - Window seating, espresso bar / pour-over station, warm pendant lighting, ceramic tableware details, cozy evening corner
5. **Coffee & Space Strip (6 `4:5` lifestyle pours & café moments, `900×1125` WebP `< 140 KB` each)**

### Immediate Placeholder Implementation for Reconstructed Demo
All visual slots in the reconstructed **Hearth & Crumb Café** site use original AI-generated photography converted into compressed WebP assets inside `public/images/`, self-hosted variable fonts in `public/fonts/`, and an original vector favicon (`public/icon.svg`) — zero proprietary `salttcafe.com` assets remain in the project.

---

## 3. Reconstructed Assets Delivered in `public/`

All assets below were generated specifically for the client preview or self-hosted under open font licenses and verified at runtime (`0` broken images across all viewports and routes):

| Asset Path | Format | Dimensions | Exact Byte Size | Usage Location | Ownership / License |
|---|---|---|---|---|---|
| `public/icon.svg` | SVG | Scalable vector | `518 B` | Site favicon & header monogram crest basis | Original vector artwork |
| `public/fonts/Fraunces-Variable.woff2` | WOFF2 | Weights `400..800` | `62,212 B` (`60.8 KB`) | Display serif headings (preloaded in `layout.tsx`) | SIL Open Font License |
| `public/fonts/PlusJakartaSans-Variable.woff2` | WOFF2 | Weights `400..700` | `27,348 B` (`26.7 KB`) | UI & body sans-serif copy (preloaded in `layout.tsx`) | SIL Open Font License |
| `public/images/gen_pizza.webp` | WebP | `864 × 1152` | `116,674 B` (`113.9 KB`) | Hero Slide 1, Highlights Card 1, Story Starter stage, Showcase Slide 2, Ambience Tile 4 | Generated placeholder (replace with client bake photo) |
| `public/images/gen_burger.webp` | WebP | `864 × 1152` | `106,704 B` (`104.2 KB`) | Hero Slide 2, Highlights Card 2, Story Fonduta stage, Menu Combos, Ambience Tile 6 | Generated placeholder (replace with client burger photo) |
| `public/images/gen_coffee.webp` | WebP | `864 × 1152` | `77,540 B` (`75.7 KB`) | Hero Slide 3, Highlights Card 4, Story Roast stage, Showcase Slide 1, Ambience Tile 2 | Generated placeholder (replace with client espresso photo) |
| `public/images/gen_fries.webp` | WebP | `864 × 1152` | `104,588 B` (`102.1 KB`) | Hero Slide 4, Highlights Card 3, Showcase Slide 4, Menu Combos, Ambience Tile 7 | Generated placeholder (replace with client fries photo) |
| `public/images/gen_momos.webp` | WebP | `864 × 1152` | `104,182 B` (`101.7 KB`) | Highlights Card 5, Story Pure-Veg stage | Generated placeholder (replace with client momos photo) |
| `public/images/gen_cooler.webp` | WebP | `864 × 1152` | `104,540 B` (`102.1 KB`) | Highlights Card 6, Showcase Slide 5, Menu Botanicals badge, Ambience Tile 5 | Generated placeholder (replace with client drink photo) |
| `public/images/gen_pasta.webp` | WebP | `864 × 1152` | `98,356 B` (`96.1 KB`) | Highlights Card 7, Ambience Tile 8 | Generated placeholder (replace with client pasta photo) |
| `public/images/gen_lounge.webp` | WebP | `864 × 1152` | `81,580 B` (`79.7 KB`) | Highlights Card 8, Showcase Slide 6, Menu Cold Brews badge, Find Us Arch Preview, Ambience Tile 3 | Generated placeholder (replace with client espresso bar photo) |
| `public/images/gen_ambience_lounge.webp` | WebP | `864 × 1152` | `55,102 B` (`53.8 KB`) | Showcase Slide 3, Ambience Tile 1 | Generated placeholder (replace with client dining room photo) |
| `public/images/og-cover.webp` | WebP | `1200 × 630` | `66,862 B` (`65.3 KB`) | Open Graph & Twitter share image across all routes | Original composite of generated preview assets |

**Total Reconstructed Media + Font Footprint:** `972,188 B` (`~949.4 KB` total on disk across all 10 WebP images + 2 variable fonts + favicon SVG), compared against `~44.9 MB` observed on `salttcafe.com`.

