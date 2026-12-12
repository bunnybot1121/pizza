import type { Metadata } from 'next';
import { cafeConfig } from '@/config/cafe.config';

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${cafeConfig.siteUrl}${options.path === '/' ? '' : options.path}`;
  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      siteName: cafeConfig.brand.name,
      title: options.title,
      description: options.description,
      url,
      images: [
        {
          url: `${cafeConfig.siteUrl}/images/og-cover.webp`,
          width: 1200,
          height: 630,
          alt: `${cafeConfig.brand.name} — ${cafeConfig.brand.subtitle}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: options.description,
      images: [`${cafeConfig.siteUrl}/images/og-cover.webp`],
    },
  };
}

/**
 * Generates authentic Restaurant JSON-LD anchored on Pizzana's verified coordinates,
 * address, District Dining reservation action, and Swiggy listing. Zero fabricated reviews.
 */
export function buildCafeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: cafeConfig.brand.name,
    url: cafeConfig.siteUrl,
    description: cafeConfig.brand.tagline,
    servesCuisine: ['Italian', 'Pizza'],
    priceRange: '₹600 for two',
    hasMenu: `${cafeConfig.siteUrl}/menu`,
    hasMap: cafeConfig.location.googleMapsUrl,
    acceptsReservations: 'True',
    sameAs: [cafeConfig.location.swiggyUrl, cafeConfig.reviews.districtListingUrl],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: cafeConfig.location.latitude,
      longitude: cafeConfig.location.longitude,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: cafeConfig.location.addressLines[0],
      addressLocality: cafeConfig.location.addressLines[1],
      addressRegion: 'Maharashtra',
      postalCode: '410210',
      addressCountry: 'IN',
    },
    telephone: cafeConfig.location.phoneDisplay,
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: cafeConfig.location.districtBookUrl,
      },
    },
    openingHoursSpecification: cafeConfig.location.weeklyHours
      .filter((d) => d.open !== null && d.close !== null)
      .map((d) => {
        const closeMin = (d.close ?? 0) % 1440;
        return {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: d.day,
          opens: `${String(Math.floor((d.open ?? 0) / 60)).padStart(2, '0')}:${String((d.open ?? 0) % 60).padStart(2, '0')}`,
          closes: `${String(Math.floor(closeMin / 60)).padStart(2, '0')}:${String(closeMin % 60).padStart(2, '0')}`,
        };
      }),
  };
}

export function buildMenuJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${cafeConfig.brand.name} Digital Menu`,
    url: `${cafeConfig.siteUrl}/menu`,
    hasMenuSection: cafeConfig.menu.collections.flatMap((col) =>
      col.categories.map((cat) => ({
        '@type': 'MenuSection',
        name: cat.title,
        hasMenuItem: cat.items.map((item) => {
          const offers =
            item.variants && item.variants.length > 0
              ? item.variants.map((v) => ({
                  '@type': 'Offer',
                  name: `${v.label} (Dine-in)`,
                  price: v.price,
                  priceCurrency: 'INR',
                }))
              : item.price !== null
                ? {
                    '@type': 'Offer',
                    name: item.priceNote ?? 'Dine-in',
                    price: item.price,
                    priceCurrency: 'INR',
                  }
                : undefined;

          return {
            '@type': 'MenuItem',
            name: item.name,
            ...(item.description ? { description: item.description } : {}),
            ...(offers ? { offers } : {}),
            ...(item.dietary === 'veg'
              ? { suitableForDiet: 'https://schema.org/VegetarianDiet' }
              : {}),
          };
        }),
      }))
    ),
  };
}
