'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { cafeConfig } from '@/config/cafe.config';
import { getImageDimensions } from '@/lib/images';
import { PizzaWheelPlaceholder } from '@/components/brand/PizzaDoodles';
import { PillButton } from '@/components/ui/PillButton';
import './HeroSection.css';

const ORGANIC_HERO_CLIP =
  'M0.3 0 H1 V1 H0 C0.03 0.82 0.15 0.72 0.13 0.52 C0.11 0.34 -0.01 0.22 0.1 0.1 C0.16 0.04 0.22 0 0.3 0 Z';

function buildScallopPath(radius = 54, lobes = 16, amplitude = 3.6): string {
  const pts: string[] = [];
  for (let i = 0; i <= 240; i += 1) {
    const angle = (i / 240) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(angle * lobes);
    pts.push(
      `${i ? 'L' : 'M'}${(60 + r * Math.cos(angle)).toFixed(2)} ${(60 + r * Math.sin(angle)).toFixed(2)}`
    );
  }
  return `${pts.join('')}Z`;
}

const FEATURE_ICON_SRC: Record<'slice' | 'sandwich' | 'salad' | 'delivery', string> = {
  slice: '/images/brand/sticker-pizza.webp',
  sandwich: '/images/brand/sticker-sandwich.webp',
  salad: '/images/brand/sticker-salad.webp',
  delivery: '/images/brand/sticker-dining.webp',
};

function FeatureIcon({ kind }: { kind: 'slice' | 'sandwich' | 'salad' | 'delivery' }) {
  return (
    <img
      src={FEATURE_ICON_SRC[kind]}
      alt=""
      aria-hidden="true"
      width={38}
      height={38}
      loading="eager"
      decoding="sync"
      draggable={false}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
      }}
    />
  );
}

interface HeroSectionProps {
  isReady?: boolean;
}

export function HeroSection({ isReady = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const currentIdxRef = useRef(0);
  const animatingRef = useRef(false);

  const [activeIdx, setActiveIdx] = useState(0);
  const scallopPath = useMemo(() => buildScallopPath(), []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    animatingRef.current = false;

    const ctx = gsap.context(() => {
      gsap.set('.hc-hero-img', {
        opacity: (i: number) => (i === currentIdxRef.current ? 1 : 0),
        scale: 1,
        xPercent: 0,
        zIndex: (i: number) => (i === currentIdxRef.current ? 1 : 0),
      });

      if (prefersReduced) return;

      const squigPath = sectionRef.current?.querySelector<SVGGeometryElement>('.hc-hero-squig path');
      if (squigPath) {
        squigPath.setAttribute('pathLength', '1');
        gsap.set(squigPath, { strokeDasharray: 1, strokeDashoffset: 1 });
      }

      const activeImg = sectionRef.current?.querySelectorAll('.hc-hero-img')[currentIdxRef.current];
      const tl = gsap.timeline({ paused: !isReady, defaults: { ease: 'power3.out' } });

      tl.from('.hc-hero-kicker span', { y: 8, duration: 0.38, clearProps: 'transform' }, 0.02)
        .from('.hc-hero-line > span', { y: 12, duration: 0.46, stagger: 0.06, clearProps: 'transform' }, 0.04);

      if (activeImg) {
        tl.from(activeImg, { scale: 1.08, duration: 0.9, ease: 'power3.out' }, 0.08);
      }
      if (squigPath) {
        tl.to(squigPath, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' }, 0.35);
      }

      tl.from('.hc-hero-copy, .hc-hero-cta', { y: 14, duration: 0.55, stagger: 0.07, clearProps: 'transform' }, 0.25)
        .from('.hc-hero-outline', { opacity: 0, duration: 0.55 }, 0.4)
        .from('.hc-hero-feat', { y: 14, duration: 0.45, stagger: 0.05, clearProps: 'transform' }, 0.45)
        .from('.hc-hero-ctrl', { y: -10, duration: 0.45, clearProps: 'transform' }, 0.5)
        .from('.hc-hero-badge', { scale: 0, rotation: -60, duration: 0.65, ease: 'back.out(2)' }, 0.55)
        .from('.hc-hero-sticker', { scale: 0, rotation: 10, duration: 0.65, ease: 'back.out(2.2)' }, 0.62);

      introTlRef.current = tl;

      gsap.to('.hc-hero-ring', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      gsap.to('.hc-hero-sticker', {
        rotation: -3,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2.2,
      });
    }, sectionRef);

    ctxRef.current = ctx;
    return () => {
      ctx.revert();
      ctxRef.current = null;
      introTlRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (isReady && introTlRef.current) {
      introTlRef.current.play(0);
    }
  }, [isReady]);

  const switchSlide = (targetIdx: number) => {
    const slides = cafeConfig.hero.slides;
    const next = ((targetIdx % slides.length) + slides.length) % slides.length;
    if (animatingRef.current || next === currentIdxRef.current || !sectionRef.current) return;

    const prev = currentIdxRef.current;
    const imgs = sectionRef.current.querySelectorAll('.hc-hero-img');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    currentIdxRef.current = next;
    setActiveIdx(next);

    if (prefersReduced || !ctxRef.current) {
      gsap.set(imgs[prev], { opacity: 0, zIndex: 0 });
      gsap.set(imgs[next], { opacity: 1, zIndex: 1 });
      return;
    }

    animatingRef.current = true;
    ctxRef.current.add(() => {
      gsap.set(imgs[next], { zIndex: 2 });
      gsap.set(imgs[prev], { zIndex: 1 });

      gsap
        .timeline({
          onComplete: () => {
            gsap.set(imgs[prev], { opacity: 0, zIndex: 0, scale: 1, xPercent: 0 });
            gsap.set(imgs[next], { zIndex: 1 });
            animatingRef.current = false;
          },
        })
        .fromTo(
          imgs[next],
          { opacity: 0, scale: 1.12, xPercent: 5 },
          { opacity: 1, scale: 1, xPercent: 0, duration: 0.85, ease: 'power3.out' },
          0
        )
        .to(imgs[prev], { scale: 0.97, xPercent: -3, duration: 0.85, ease: 'power2.inOut' }, 0)
        .fromTo(
          '.hc-hero-tag span',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.18
        )
        .to(
          '.hc-hero-badge-bg',
          { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.inOut', transformOrigin: '50% 50%' },
          0
        );
    });
  };

  return (
    <section ref={sectionRef} id="top" className="hc-hero">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="hc-hero-clip" clipPathUnits="objectBoundingBox">
            <path d={ORGANIC_HERO_CLIP} />
          </clipPath>
        </defs>
      </svg>

      <div className="hc-hero-main">
        <div className="hc-hero-left">
          <span className="hc-hero-kicker">
            <span>{cafeConfig.hero.kicker}</span>
          </span>

          <h1>
            <span className="hc-hero-line">
              <span>{cafeConfig.hero.headlineLine1}</span>
            </span>{' '}
            <span className="hc-hero-line">
              <span>{cafeConfig.hero.headlineLine2}</span>
            </span>
          </h1>

          <svg className="hc-hero-squig" viewBox="0 0 170 16" aria-hidden="true">
            <path d="M3 9 C15 -1 25 -1 36 9 S58 19 69 9 S91 -1 102 9 S124 19 135 9 S157 -1 167 9" />
          </svg>

          <p className="hc-hero-copy">{cafeConfig.hero.subcopy}</p>

          <div className="hc-hero-cta">
            <PillButton href={cafeConfig.hero.primaryBtn.href} variant="solid" showArrow>
              {cafeConfig.hero.primaryBtn.label}
            </PillButton>
            <PillButton
              href={cafeConfig.hero.secondaryBtn.href}
              external={cafeConfig.hero.secondaryBtn.external}
              variant="ghost"
            >
              {cafeConfig.hero.secondaryBtn.label}
            </PillButton>
          </div>
        </div>

        <div className="hc-hero-right">
          <div
            className="hc-hero-art"
            role="button"
            tabIndex={0}
            aria-label={`Showcase photo: ${cafeConfig.hero.slides[activeIdx].tag}. Click or press Enter for next dish.`}
            onClick={() => switchSlide(currentIdxRef.current + 1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                switchSlide(currentIdxRef.current + 1);
              }
            }}
          >
            <div className="hc-hero-art-in">
              <div className="hc-hero-empty">
                <PizzaWheelPlaceholder />
              </div>
              {cafeConfig.hero.slides.map((slide, idx) => {
                const dims = getImageDimensions(slide.src);
                return (
                  <img
                    key={slide.id}
                    src={slide.src}
                    alt={idx === activeIdx ? slide.alt : ''}
                    aria-hidden={idx !== activeIdx}
                    width={dims.width}
                    height={dims.height}
                    className="hc-hero-img"
                    draggable={false}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                  />
                );
              })}
            </div>
          </div>

          <svg className="hc-hero-outline" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
            <path d={ORGANIC_HERO_CLIP} />
          </svg>

          <div className="hc-hero-ctrl" role="group" aria-label="Choose a featured dish showcase">
            <button
              type="button"
              className="hc-hero-nav-btn is-prev"
              aria-label="Previous hero dish"
              onClick={() => switchSlide(currentIdxRef.current - 1)}
            >
              ‹
            </button>
            <span className="hc-hero-tag" aria-live="polite">
              <span>{cafeConfig.hero.slides[activeIdx].tag}</span>
            </span>
            <span className="hc-hero-step" aria-hidden="true">
              {activeIdx + 1}/{cafeConfig.hero.slides.length}
            </span>
            <button
              type="button"
              className="hc-hero-nav-btn is-next"
              aria-label="Next hero dish"
              onClick={() => switchSlide(currentIdxRef.current + 1)}
            >
              ›
            </button>
            <div className="hc-hero-dots">
              {cafeConfig.hero.slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className="hc-hero-dot"
                  aria-label={`Show ${slide.tag}`}
                  aria-current={idx === activeIdx ? 'true' : undefined}
                  onClick={() => switchSlide(idx)}
                >
                  <span className="hc-hero-dot-visual" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div className="hc-hero-sticker">
            <img
              src="/images/brand/pizzana-crest.webp"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              loading="eager"
              decoding="sync"
              style={{
                width: '32px',
                height: '32px',
                objectFit: 'contain',
                borderRadius: '50%',
                flexShrink: 0,
              }}
            />
            <p>
              {cafeConfig.hero.stickerLabel}
              <b>{cafeConfig.hero.stickerValue}</b>
            </p>
          </div>

          <div className="hc-hero-badge" aria-hidden="true">
            <svg className="hc-hero-badge-bg" viewBox="0 0 120 120">
              <path className="pz-seal-scallop" d={scallopPath} />
              <circle
                className="pz-seal-dash"
                cx="60"
                cy="60"
                r="46"
              />
              <circle className="pz-seal-core" cx="60" cy="60" r="27" />
              <rect className="pz-seal-veg" x="41.5" y="52.5" width="15" height="15" rx="2.5" />
              <circle className="pz-seal-veg-fill" cx="49" cy="60" r="3.6" />
              <rect className="pz-seal-nonveg" x="63.5" y="52.5" width="15" height="15" rx="2.5" />
              <polygon className="pz-seal-nonveg-fill" points="71,56 75.2,63.5 66.8,63.5" />
            </svg>
            <svg className="hc-hero-ring" viewBox="0 0 120 120">
              <defs>
                <path id="hc-seal-circle" d="M60 60 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
              </defs>
              <text>
                <textPath href="#hc-seal-circle">{cafeConfig.brand.sealText}</textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="hc-hero-strip">
        {cafeConfig.hero.features.map((feat) => (
          <div key={feat.id} className="hc-hero-feat">
            <div className="hc-hero-ficon">
              <FeatureIcon kind={feat.icon} />
            </div>
            <span>
              {feat.lines[0]}
              <br />
              {feat.lines[1]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
