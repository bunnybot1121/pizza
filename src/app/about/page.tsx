import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { StoryShowcase } from '@/components/sections/StoryShowcase';
import { CoffeeMarquee } from '@/components/sections/CoffeeMarquee';

export const metadata = buildPageMetadata({
  title: 'About Pizzana — Kharghar Pizzeria',
  description: `Inside ${cafeConfig.brand.name} in Swarna Society, Sector 7, Kharghar: veg & non-veg pizzas, pizza-crust sandwiches, salads, and late-evening dining.`,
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
