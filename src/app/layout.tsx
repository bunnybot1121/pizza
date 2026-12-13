import React from 'react';
import type { Metadata } from 'next';
import { cafeConfig } from '@/config/cafe.config';
import { buildCafeJsonLd } from '@/lib/seo';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import '@/styles/tokens.css';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(cafeConfig.siteUrl),
  title: {
    default: 'Pizzana | Pizza & Pasta in Kharghar, Navi Mumbai',
    template: '%s',
  },
  description:
    'Discover Pizzana in Kharghar, Navi Mumbai. Explore our pizzas, pasta, sandwiches, sides and desserts. View the menu and find directions.',
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cafeJsonLd = buildCafeJsonLd();

  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/Fraunces-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Fraunces-Italic-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/PlusJakartaSans-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeJsonLd) }}
        />
      </body>
    </html>
  );
}
