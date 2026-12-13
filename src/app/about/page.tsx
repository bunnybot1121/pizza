import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { StoryShowcase } from '@/components/sections/StoryShowcase';
import { CoffeeMarquee } from '@/components/sections/CoffeeMarquee';

export const metadata = buildPageMetadata({
  title: 'About Pizzana | Pizzeria in Kharghar',
  description: `Learn about ${cafeConfig.brand.name} in Sector 7, Kharghar. Enjoy veg and non-veg pizzas, pasta, pizza-crust sandwiches, salads, and evening dining in Navi Mumbai.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <StoryShowcase asPageHero />
      <CoffeeMarquee />
    </>
  );
}
