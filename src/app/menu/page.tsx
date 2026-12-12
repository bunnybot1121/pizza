import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildMenuJsonLd, buildPageMetadata } from '@/lib/seo';
import { MenuExperience } from '@/components/sections/MenuExperience';

export const metadata = buildPageMetadata({
  title: 'Pizzana Menu — Veg & Non-Veg Pizzas, Pasta, Sandwiches & Desserts',
  description: `Browse ${cafeConfig.brand.name} menu items in Sector 7, Kharghar, Navi Mumbai: Veg & Non-Veg Pizzas in 8", 10", and 12" sizes, Pasta, Appetizers, Pizza-Crust Sandwiches, Salads, Refreshers, and Desserts.`,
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
