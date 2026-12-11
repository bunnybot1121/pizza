import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { StoryShowcase } from '@/components/sections/StoryShowcase';
import { CoffeeMarquee } from '@/components/sections/CoffeeMarquee';

export const metadata = buildPageMetadata({
  title: 'About Pizzana — Kharghar Pizzeria',
  description: `Inside ${cafeConfig.brand.name} at Swarna Society, Sector 7, Kharghar, Navi Mumbai.`,
  path: '/about',
});

export default function OurStoryPage() {
  return (
    <>
      <StoryShowcase asPageHero />
      <CoffeeMarquee />
    </>
  );
}
