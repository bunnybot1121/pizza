import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { AmbienceGallery } from '@/components/sections/AmbienceGallery';

export const metadata = buildPageMetadata({
  title: 'Gallery — Pizzana Sector 7 Kharghar',
  description: `Browse 18 photos of Veg & Non-Veg pizzas, toasted crust bites, and table spreads from ${cafeConfig.brand.name} in Sector 7, Kharghar, Navi Mumbai.`,
  path: '/gallery',
});

export default function AmbiencePage() {
  return <AmbienceGallery />;
}
