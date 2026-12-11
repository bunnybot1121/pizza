import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { HomeHeroWithSplash } from '@/components/sections/HomePageShell';
import { HighlightsCarousel } from '@/components/sections/HighlightsCarousel';
import { StoryShowcase } from '@/components/sections/StoryShowcase';
import { CoffeeMarquee } from '@/components/sections/CoffeeMarquee';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { FindUsSection } from '@/components/sections/FindUsSection';

export const metadata = buildPageMetadata({
  title: `${cafeConfig.brand.name} — Pizzas & Crust Sandwiches in Sector 7, Kharghar`,
  description: cafeConfig.brand.tagline,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HomeHeroWithSplash />
      <HighlightsCarousel />
      <StoryShowcase />
      <CoffeeMarquee />
      <ReviewsSection />
      <FindUsSection />
    </>
  );
}
