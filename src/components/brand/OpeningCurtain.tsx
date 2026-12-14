'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { cafeConfig } from '@/config/cafe.config';

interface OpeningCurtainProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

/**
 * Tracks whether the initial entry splash has already played in this client session
 * so clicking back to "/" from /menu or /gallery doesn't replay a full-screen curtain.
 * A hard page load or browser refresh resets module memory and plays cleanly.
 */
let hasPlayedPizzanaIntro = false;

/**
 * Signature Yellow (#FFC928) paint-brush reveal + trailing Charcoal wave sheet.
 * Expressive SVG brush ribbons sweep in the bespoke illustrated Pizzana medallion
 * with a circular stamp halo before parting cleanly into the Hero entrance.
 * Respects prefers-reduced-motion.
 */
export function OpeningCurtain({ onRevealStart, onComplete }: OpeningCurtainProps) {
  const [visible, setVisible] = useState(() => !hasPlayedPizzanaIntro);
  const rootRef = useRef<HTMLDivElement>(null);
  const primaryLayerRef = useRef<HTMLDivElement>(null);
  const creamLayerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || hasPlayedPizzanaIntro) {
      hasPlayedPizzanaIntro = true;
      setVisible(false);
      onRevealStart?.();
      onComplete?.();
      return;
    }

    hasPlayedPizzanaIntro = true;

    const ctx = gsap.context(() => {
      const ribbons = gsap.utils.toArray<SVGGeometryElement>('.pz-paint-ribbon');
      ribbons.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      });

      const haloStrokes = gsap.utils.toArray<SVGGeometryElement>('.pz-curtain-stroke');
      haloStrokes.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      });

      gsap.set('.pz-curtain-crest', {
        opacity: 0,
        scale: 0.65,
        rotation: -14,
        transformOrigin: '50% 50%',
      });
      gsap.set('.pz-curtain-word', { opacity: 0, y: 18 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 12, letterSpacing: '0.32em' });

      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      tl.to(ribbons, {
        strokeDashoffset: 0,
        duration: 0.62,
        ease: 'power2.out',
        stagger: 0.09,
      })
        .to(
          haloStrokes,
          { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut', stagger: 0.08 },
          0.08
        )
        .to(
          '.pz-curtain-crest',
          { opacity: 1, scale: 1, rotation: 0, duration: 0.58, ease: 'back.out(1.6)' },
          0.14
        )
        .to('.pz-curtain-word', { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.32)
        .to(
          subtitleRef.current,
          { opacity: 1, y: 0, letterSpacing: '0.2em', duration: 0.45, ease: 'power3.out' },
          0.42
        )
        .to(innerRef.current, { y: -20, opacity: 0, duration: 0.36, ease: 'power2.in' }, 1.35)
        .to(
          primaryLayerRef.current,
          { yPercent: -115, duration: 0.82, ease: 'expo.inOut' },
          1.48
        )
        .add(() => onRevealStart?.(), 1.68)
        .to(
          creamLayerRef.current,
          { yPercent: -115, duration: 0.82, ease: 'expo.inOut' },
          1.64
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onRevealStart, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-preloader)',
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Trailing Warm Charcoal wave veil */}
      <div
        ref={creamLayerRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--brand-charcoal)',
        }}
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            left: 0,
            top: '99%',
            width: '100%',
            height: '82px',
            display: 'block',
          }}
        >
          <path
            d="M0,0 L1440,0 L1440,38 Q1080,108 720,44 T0,58 Z"
            fill="var(--brand-charcoal)"
          />
        </svg>
      </div>

      {/* Signature Yellow paint-wash opening curtain */}
      <div
        ref={primaryLayerRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--brand-yellow)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Expressive brush-stroke ribbons */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.24,
            pointerEvents: 'none',
          }}
          fill="none"
        >
          <path
            className="pz-paint-ribbon"
            d="M-60 220 C280 120 560 320 920 190 C1180 98 1340 210 1520 150"
            stroke="#FFF5DF"
            strokeWidth="74"
            strokeLinecap="round"
          />
          <path
            className="pz-paint-ribbon"
            d="M-40 660 C320 540 680 760 1040 610 C1260 520 1380 620 1520 570"
            stroke="#191919"
            strokeWidth="36"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            left: 0,
            top: '99%',
            width: '100%',
            height: '82px',
            display: 'block',
          }}
        >
          <path
            d="M0,0 L1440,0 L1440,56 Q1080,10 720,66 T0,36 Z"
            fill="var(--brand-yellow)"
          />
        </svg>

        <div
          ref={innerRef}
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            userSelect: 'none',
            padding: '1.25rem',
          }}
        >
          {/* Illustrated Pizzana Medallion + animated orbital ink halo */}
          <div
            style={{
              position: 'relative',
              width: '188px',
              height: '188px',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <svg
              width="188"
              height="188"
              viewBox="0 0 188 188"
              fill="none"
              style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
            >
              <circle
                className="pz-curtain-stroke"
                cx="94"
                cy="94"
                r="88"
                stroke="#191919"
                strokeWidth="2.4"
                strokeDasharray="6 6"
              />
              <circle
                className="pz-curtain-stroke"
                cx="94"
                cy="94"
                r="80"
                stroke="#FFF5DF"
                strokeWidth="2.8"
              />
            </svg>

            <img
              className="pz-curtain-crest"
              src="/images/brand/pizzana-crest.webp"
              alt=""
              width={150}
              height={150}
              decoding="sync"
              loading="eager"
              style={{
                width: '150px',
                height: '150px',
                objectFit: 'contain',
                borderRadius: '50%',
                backgroundColor: '#FFF5DF',
                boxShadow: '0 14px 32px rgba(25, 25, 25, 0.22)',
              }}
            />
          </div>

          <span
            className="pz-curtain-word"
            style={{
              marginTop: '14px',
              fontFamily: 'var(--font-display)',
              fontVariationSettings: "'SOFT' 100, 'WONK' 0, 'opsz' 96",
              fontWeight: 800,
              fontSize: '3.15rem',
              letterSpacing: '-0.03em',
              color: '#191919',
              lineHeight: 0.94,
            }}
          >
            {cafeConfig.brand.name}
          </span>
          <p
            ref={subtitleRef}
            style={{
              margin: '12px 0 0',
              padding: '0.32rem 0.9rem',
              borderRadius: '999px',
              backgroundColor: '#191919',
              color: '#FFF5DF',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: '0.72rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
            }}
          >
            {cafeConfig.brand.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
