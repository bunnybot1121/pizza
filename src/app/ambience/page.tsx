import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { AmbienceGallery } from '@/components/sections/AmbienceGallery';

export const metadata = buildPageMetadata({
  title: 'Pizzana Food Gallery Archive | Kharghar',
  description: `Archive view of veg and non-veg pizzas, pasta, toasted crust bites, salads, and table spreads at ${cafeConfig.brand.name} in Sector 7, Kharghar.`,
  path: '/ambience',
  canonicalPath: '/gallery',
  noindex: true,
});

export default function AmbiencePage() {
  return <AmbienceGallery />;
}
