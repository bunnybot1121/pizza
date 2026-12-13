'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cafeConfig } from '@/config/cafe.config';
import { getImageDimensions } from '@/lib/images';
import { PillButton } from '@/components/ui/PillButton';
import './AmbienceGallery.css';

export function AmbienceGallery() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const photos = cafeConfig.ambience.photos;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: '.hc-am-head', start: 'top 88%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-am-kicker', { y: 14, opacity: 0, duration: 0.6 })
        .from('.hc-am-head .hc-am-mask > i', { yPercent: 108, duration: 1, stagger: 0.12 }, 0.1)
        .from('.hc-am-sub', { y: 20, opacity: 0, duration: 0.8 }, 0.35);

      gsap.to('.hc-am-festoon', { rotation: 0.5, duration: 4.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });

      el.querySelectorAll<HTMLElement>('.hc-am-tile').forEach((tile) => {
        const frame = tile.querySelector('.hc-am-btn');
        const tape = tile.querySelector('.hc-am-tape');
        if (!frame) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: tile, start: 'top 92%', once: true },
          defaults: { ease: 'power3.out' },
        });
        tl.from(frame, {
          y: 26,
          duration: 0.75,
          clearProps: 'transform',
        });
        if (tape) {
          tl.from(tape, { scale: 0.5, rotation: -18, duration: 0.5, ease: 'back.out(2)' }, 0.15);
        }
      });

      gsap
        .timeline({
          scrollTrigger: { trigger: '.hc-am-closing', start: 'top 88%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-am-candle', { y: 22, duration: 0.7 })
        .from('.hc-am-closing h2 i', { yPercent: 108, duration: 0.85 }, 0.12)
        .from('.hc-am-closing p, .hc-am-close-actions', { y: 14, duration: 0.65, stagger: 0.08 }, 0.25);

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        el.querySelectorAll<HTMLElement>('.hc-am-tile').forEach((tile) => {
          const shift = Number(tile.dataset.parallax ?? -35);
          const img = tile.querySelector<HTMLElement>('img');
          gsap.fromTo(
            tile,
            { y: -shift * 0.4 },
            {
              y: shift * 0.6,
              ease: 'none',
              scrollTrigger: {
                trigger: tile,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12, yPercent: -4 },
              {
                scale: 1.12,
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: tile,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            );
          }
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    const trigger = prevFocusRef.current;
    prevFocusRef.current = null;
    requestAnimationFrame(() => {
      trigger?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    if (!prevFocusRef.current) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % photos.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length,
        );
      } else if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex, photos.length, closeLightbox]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <div ref={rootRef} className="hc-am">
      <div className="hc-am-festoon" aria-hidden="true">
        <svg viewBox="0 0 1200 76" preserveAspectRatio="none" className="hc-am-festoon-svg">
          <path
            d="M0,12 Q300,56 600,18 T1200,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {[120, 270, 420, 570, 720, 870, 1020].map((cx, i) => (
            <g key={cx} className={`hc-am-bulb hc-am-bulb-${(i % 3) + 1}`}>
              <circle cx={cx} cy={34 + (i % 2) * 5} r="7" fill="var(--accent-warm)" stroke="currentColor" strokeWidth="1.6" />
            </g>
          ))}
        </svg>
      </div>

      <header className="hc-am-head">
        <span className="hc-am-kicker">Sector 7 · Food Gallery</span>
        <h1>
          <span className="hc-am-mask">
            <i>{cafeConfig.ambience.headingLine1}</i>
          </span>{' '}
          <span className="hc-am-mask">
            <i className="hc-am-accent">{cafeConfig.ambience.headingLine2}</i>
          </span>
        </h1>
        <p className="hc-am-sub">{cafeConfig.ambience.subcopy}</p>
      </header>

      <section className="hc-am-wall" aria-label="Pizzana pizza and food photography gallery">
        {photos.map((photo, index) => (
          <figure
            key={photo.slot}
            data-parallax={photo.parallaxY}
            className={`hc-am-tile hc-am-col-${photo.colSpan}`}
            style={{
              ['--tile-mt' as string]: photo.marginTop,
              ['--tile-rot' as string]: `${photo.rotateDeg}deg`,
              ['--tile-ar' as string]: photo.aspectRatio,
            }}
          >
            <button
              type="button"
              className={`hc-am-btn is-${photo.shape}`}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open full view: ${photo.caption}`}
            >
              <span className="hc-am-tape" aria-hidden="true" />
              {(() => {
                const dims = getImageDimensions(photo.src);
                return (
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    width={dims.width}
                    height={dims.height}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                );
              })()}
              <span className="hc-am-cap">{photo.caption}</span>
            </button>
          </figure>
        ))}
      </section>

      <section className="hc-am-closing" aria-labelledby="hc-am-close-title">
        <div className="hc-am-candle" aria-hidden="true">
          <svg viewBox="0 0 64 90" width="52" height="72">
            <path d="M32 8c5 8 7 15 0 21-7-6-5-13 0-21Z" fill="var(--accent-warm)" stroke="currentColor" strokeWidth="2" className="hc-am-flame" />
            <rect x="20" y="34" width="24" height="46" rx="5" fill="var(--surface-card)" stroke="currentColor" strokeWidth="2.2" />
            <path d="M12 80h40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
        <h2 id="hc-am-close-title">
          <span className="hc-am-mask">
            <i>{cafeConfig.ambience.closingHeading}</i>
          </span>
        </h2>
        <p>{cafeConfig.ambience.closingCopy}</p>
        <div className="hc-am-close-actions">
          <PillButton href={cafeConfig.location.googleMapsUrl} external variant="solid">
            Get Directions to Pizzana
          </PillButton>
          <PillButton href="/menu" variant="ghost">
            Explore the Pizzana Menu
          </PillButton>
        </div>
      </section>

      {activePhoto && (
        <div
          ref={lightboxRef}
          className="hc-am-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${activePhoto.caption}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="hc-am-lb-close"
            onClick={closeLightbox}
            aria-label="Close photo lightbox"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="hc-am-lb-nav is-prev"
            onClick={() =>
              setSelectedIndex((prev) =>
                prev === null ? 0 : (prev - 1 + photos.length) % photos.length,
              )
            }
            aria-label="Previous photograph"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>

          <figure className="hc-am-lb-figure">
            <img src={activePhoto.src} alt={activePhoto.caption} />
            <figcaption>
              <strong>{activePhoto.caption}</strong>
              <span>
                {(selectedIndex ?? 0) + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="hc-am-lb-nav is-next"
            onClick={() =>
              setSelectedIndex((prev) =>
                prev === null ? 0 : (prev + 1) % photos.length,
              )
            }
            aria-label="Next photograph"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
