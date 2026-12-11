'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, ExternalLink, MapPin, Phone } from 'lucide-react';
import { cafeConfig } from '@/config/cafe.config';
import './MobileActionBar.css';

/**
 * Compact mobile conversion bar (Menu, Directions, Call, Order) shown below 768px
 * without overlapping main copy or footer links.
 */
export function MobileActionBar() {
  return (
    <nav className="pz-mobile-bar" aria-label="Quick customer actions">
      <Link href="/menu" className="pz-mb-btn is-primary">
        <BookOpen size={17} aria-hidden="true" />
        <span>Menu</span>
      </Link>

      <a
        href={cafeConfig.location.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pz-mb-btn"
      >
        <MapPin size={17} aria-hidden="true" />
        <span>Directions</span>
      </a>

      <a href={cafeConfig.location.phoneHref} className="pz-mb-btn">
        <Phone size={17} aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={cafeConfig.location.swiggyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pz-mb-btn"
      >
        <ExternalLink size={17} aria-hidden="true" />
        <span>Order</span>
      </a>
    </nav>
  );
}
