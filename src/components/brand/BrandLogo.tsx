import React from 'react';
import { cafeConfig } from '@/config/cafe.config';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'lg';
  className?: string;
}

/**
 * Custom Pizzana brand lockup featuring the illustrated wood-fired kiln & slice crest
 * paired with warm Fraunces display typography and tracked Kharghar kicker.
 */
export function BrandLogo({
  variant = 'light',
  size = 'sm',
  className = '',
}: BrandLogoProps) {
  const isLightOnDark = variant === 'light';
  const primaryText = isLightOnDark ? '#FFF5DF' : '#191919';
  const accentFill = '#FFC928';
  const markSize = size === 'lg' ? 68 : 48;

  return (
    <span
      className={`pz-brand-lockup ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'lg' ? '1.05rem' : '0.75rem',
        lineHeight: 1,
      }}
    >
      <img
        src="/images/brand/pizzana-crest.webp"
        alt=""
        aria-hidden="true"
        width={markSize}
        height={markSize}
        loading="eager"
        decoding="sync"
        draggable={false}
        style={{
          width: `${markSize}px`,
          height: `${markSize}px`,
          objectFit: 'contain',
          borderRadius: '50%',
          flexShrink: 0,
          filter: isLightOnDark
            ? 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.36))'
            : 'drop-shadow(0 2px 6px rgba(25, 25, 25, 0.16))',
        }}
      />

      <span style={{ display: 'flex', flexDirection: 'column', gap: size === 'lg' ? '5px' : '2px' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: '0.18em',
            fontFamily: 'var(--font-display)',
            fontVariationSettings: "'SOFT' 100, 'WONK' 0, 'opsz' 48",
            fontWeight: 800,
            fontSize: size === 'lg' ? '2.2rem' : '1.55rem',
            letterSpacing: '-0.03em',
            color: primaryText,
            lineHeight: 0.92,
          }}
        >
          <span>{cafeConfig.brand.name}</span>
          <span
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: size === 'lg' ? '8px' : '6px',
              height: size === 'lg' ? '8px' : '6px',
              borderRadius: '2px',
              backgroundColor: accentFill,
              transform: 'rotate(45deg) translateY(-1px)',
              flexShrink: 0,
            }}
          />
        </span>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: size === 'lg' ? '0.68rem' : '0.58rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: isLightOnDark ? accentFill : '#4A4338',
          }}
        >
          {cafeConfig.brand.subtitle}
        </span>
      </span>
    </span>
  );
}
