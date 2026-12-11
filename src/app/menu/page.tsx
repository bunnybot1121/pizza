import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildMenuJsonLd, buildPageMetadata } from '@/lib/seo';
import { MenuExperience } from '@/components/sections/MenuExperience';

export const metadata = buildPageMetadata({
  title: 'Pizzana Menu — Veg & Non-Veg Pizzas, Crust Sandwiches & Desserts',
  description: `Browse verified ${cafeConfig.brand.name} menu items in Sector 7, Kharghar, Navi Mumbai: Plain Cheese Pizza, Chicken Tikka Pizza, Peppy Paneer Crust Sandwich, salads, and Chocolate Lava Cake.`,
  path: '/menu',
});

export default function MenuPage() {
  const menuJsonLd = buildMenuJsonLd();

  return (
    <>
      <MenuExperience />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
    </>
  );
}
