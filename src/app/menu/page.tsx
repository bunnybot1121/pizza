import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildMenuJsonLd, buildPageMetadata } from '@/lib/seo';
import { MenuExperience } from '@/components/sections/MenuExperience';

export const metadata = buildPageMetadata({
  title: 'Pizzana Menu | Pizza & Pasta in Kharghar',
  description:
    "Explore Pizzana's menu in Sector 7, Kharghar. Discover veg and non-veg pizzas, pasta, sandwiches, sides, desserts and more with prices.",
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
