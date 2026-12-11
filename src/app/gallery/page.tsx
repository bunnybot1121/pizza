import React from 'react';
import { cafeConfig } from '@/config/cafe.config';
import { buildPageMetadata } from '@/lib/seo';
import { AmbienceGallery } from '@/components/sections/AmbienceGallery';

export const metadata = buildPageMetadata({
  title: 'Gallery — Pizzana Sector 7 Kharghar',
  description: `Explore the visual direction, table spread previews, and pizzeria mood of ${cafeConfig.brand.name} in Sector 7, Kharghar, Navi Mumbai.`,
  path: '/gallery',
});

export default function GalleryPage() {
  return <AmbienceGallery />;
}
