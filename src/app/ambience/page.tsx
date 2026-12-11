import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { AmbienceGallery } from '@/components/sections/AmbienceGallery';

export const metadata = buildPageMetadata({
  title: 'Gallery — Pizzana Sector 7 Kharghar',
  description: `Explore the visual preview gallery for ${cafeConfig.brand.name} in Sector 7, Kharghar, Navi Mumbai.`,
  path: '/gallery',
});

export default function AmbiencePage() {
  return <AmbienceGallery />;
}
