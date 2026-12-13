export interface ImageDimensions {
  readonly width: number;
  readonly height: number;
}

export const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  '/images/brand/district-official.webp': { width: 192, height: 192 },
  '/images/brand/pizzana-crest.webp': { width: 512, height: 512 },
  '/images/brand/sticker-appetizer.webp': { width: 420, height: 420 },
  '/images/brand/sticker-dessert.webp': { width: 420, height: 420 },
  '/images/brand/sticker-dining.webp': { width: 420, height: 420 },
  '/images/brand/sticker-nonveg-pizza.webp': { width: 420, height: 420 },
  '/images/brand/sticker-oven.webp': { width: 420, height: 420 },
  '/images/brand/sticker-pasta.webp': { width: 420, height: 420 },
  '/images/brand/sticker-pizza.webp': { width: 420, height: 420 },
  '/images/brand/sticker-refresher.webp': { width: 420, height: 420 },
  '/images/brand/sticker-salad.webp': { width: 420, height: 420 },
  '/images/brand/sticker-sandwich.webp': { width: 420, height: 420 },
  '/images/gen_garlic_bread_fries.webp': { width: 960, height: 720 },
  '/images/gen_lava_dessert.webp': { width: 780, height: 1040 },
  '/images/gen_mint_mojito.webp': { width: 780, height: 1040 },
  '/images/gen_paneer_sandwich.webp': { width: 780, height: 1040 },
  '/images/gen_pasta_bowl.webp': { width: 780, height: 1040 },
  '/images/gen_salad_bowl.webp': { width: 960, height: 720 },
  '/images/og-cover.webp': { width: 1200, height: 630 },
  '/images/pizzana_bbq_chicken.webp': { width: 1024, height: 676 },
  '/images/pizzana_capsicum_jalapeno.webp': { width: 1024, height: 682 },
  '/images/pizzana_chicken_tikka_board.webp': { width: 1024, height: 680 },
  '/images/pizzana_crust_bites.webp': { width: 935, height: 1024 },
  '/images/pizzana_full_feast_overhead.webp': { width: 721, height: 1024 },
  '/images/pizzana_garden_cheese.webp': { width: 1024, height: 682 },
  '/images/pizzana_hero_paneer_peppers.webp': { width: 1024, height: 616 },
  '/images/pizzana_mushroom_onion.webp': { width: 1024, height: 682 },
  '/images/pizzana_nonveg_chicken_sausage.webp': { width: 960, height: 1011 },
  '/images/pizzana_nonveg_keema_tikka.webp': { width: 960, height: 1011 },
  '/images/pizzana_olive_jalapeno_slate.webp': { width: 1024, height: 682 },
  '/images/pizzana_paneer_makhani.webp': { width: 1024, height: 944 },
  '/images/pizzana_pepperoni_chicken.webp': { width: 1024, height: 604 },
  '/images/pizzana_plain_cheese.webp': { width: 960, height: 857 },
  '/images/pizzana_spiced_paneer_peppers.webp': { width: 900, height: 947 },
  '/images/pizzana_spicy_veg_jalapeno.webp': { width: 1024, height: 675 },
  '/images/pizzana_table_spread_paneer.webp': { width: 880, height: 927 },
  '/images/pizzana_veg_paneer_corn.webp': { width: 935, height: 1024 },
};

const DEFAULT_DIMENSIONS: ImageDimensions = { width: 1024, height: 768 };

export function getImageDimensions(src: string): ImageDimensions {
  return IMAGE_DIMENSIONS[src] ?? DEFAULT_DIMENSIONS;
}

export const MENU_CATEGORY_ALTS: Record<string, string> = {
  'veg-pizzas': 'Hand-stretched vegetarian pizza topped with tomatoes, mozzarella, and herbs at Pizzana Kharghar',
  'non-veg-pizzas': 'Spiced BBQ chicken and roasted chicken pizza baked fresh at Pizzana in Sector 7, Kharghar',
  pasta: 'Creamy penne Alfredo pasta bowl garnished with herbs at Pizzana Kharghar',
  appetizers: 'Toasted herb garlic bread and golden seasoned peri peri fries served at Pizzana',
  sandwiches: 'Grilled paneer masala pizza-crust sandwich plated at Pizzana in Sector 7, Kharghar',
  salads: 'Fresh tandoori chicken and garden crisp salad bowl at Pizzana Kharghar',
  refreshers: 'Chilled citrus mint lime mojito refresher served with ice at Pizzana',
  desserts: 'Warm chocolate choco lava cake with molten fudge center at Pizzana',
};

export function getMenuCategoryAlt(categoryId: string, categoryTitle: string): string {
  return (
    MENU_CATEGORY_ALTS[categoryId] ??
    `${categoryTitle} freshly prepared at Pizzana in Sector 7, Kharghar`
  );
}
