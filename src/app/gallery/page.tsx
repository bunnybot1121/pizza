import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { AmbienceGallery } from '@/components/sections/AmbienceGallery';

export const metadata = buildPageMetadata({
  title: 'Pizzana Gallery | Food & Restaurant',
  description: `Browse 18 photos of veg and non-veg pizzas, pasta, toasted crust bites, salads, and table spreads from ${cafeConfig.brand.name} in Sector 7, Kharghar.`,
  path: '/gallery',
});

export default function GalleryPage() {
  return <AmbienceGallery />;
}
