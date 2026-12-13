import type { MetadataRoute } from 'next';
import { cafeConfig } from '@/config/cafe.config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: cafeConfig.siteUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${cafeConfig.siteUrl}/menu`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${cafeConfig.siteUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${cafeConfig.siteUrl}/gallery`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
