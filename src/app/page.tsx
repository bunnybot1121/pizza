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
  title: `${cafeConfig.brand.name} | Pizza & Pasta in Kharghar, Navi Mumbai`,
  description:
    'Discover Pizzana in Kharghar, Navi Mumbai. Explore our pizzas, pasta, sandwiches, sides and desserts. View the menu and find directions.',
  path: '/',
});

export default function HomePage() {
  const lcpSlideSrc = cafeConfig.hero.slides[0]?.src;
  return (
    <>
      {lcpSlideSrc ? <link rel="preload" as="image" href={lcpSlideSrc} fetchPriority="high" /> : null}
      <HomeHeroWithSplash />
      <HighlightsCarousel />
      <StoryShowcase />
      <CoffeeMarquee />
      <ReviewsSection />
      <FindUsSection />
    </>
  );
}
