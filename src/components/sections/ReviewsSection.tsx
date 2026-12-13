'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Star } from 'lucide-react';
import { cafeConfig } from '@/config/cafe.config';
import { DistrictLogo, GoogleMapsLogo, SwiggyLogo } from '@/components/brand/PlatformLogos';
import { PillButton } from '@/components/ui/PillButton';
import './ReviewsSection.css';

function HighlightIcon({ id, size = 18 }: { id: string; size?: number }) {
  if (id === 'vh-maps') return <GoogleMapsLogo size={size} />;
  if (id === 'vh-district') return <DistrictLogo size={size} />;
  return <SwiggyLogo size={size} />;
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reviews, location } = cafeConfig;

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: root, start: 'top 95%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-rv-kicker', { y: 10, opacity: 0, duration: 0.4, clearProps: 'transform,opacity' })
        .from('.hc-rv-mask > i', { yPercent: 108, duration: 0.55, stagger: 0.08 }, 0.05)
        .from('.hc-rv-sub, .hc-rv-notice', { y: 14, opacity: 0, duration: 0.4, stagger: 0.05, clearProps: 'transform,opacity' }, 0.12)
        .from('.hc-rv-head-right > *', { y: 14, opacity: 0, duration: 0.4, stagger: 0.06, clearProps: 'transform,opacity' }, 0.15)
        .from('.pz-vh-card', { y: 22, opacity: 0, duration: 0.45, stagger: 0.07, clearProps: 'transform,opacity' }, 0.18);
    }, root);

    return () => ctx.revert();
  }, []);

  const hrefMap: Record<string, string> = {
    'vh-maps': reviews.googleMapsReviewUrl,
    'vh-district': reviews.districtListingUrl,
    'vh-swiggy': location.swiggyUrl,
  };

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="hc-rv"
      aria-labelledby="hc-rv-heading"
    >
      <div className="hc-rv-container">
        <header className="hc-rv-head">
          <div className="hc-rv-head-left">
            <span className="hc-rv-kicker">{reviews.tag}</span>
            <h2 id="hc-rv-heading">
              <span className="hc-rv-mask">
                <i>{reviews.heading}</i>
              </span>
            </h2>
            <p className="hc-rv-sub">{reviews.subcopy}</p>
            <p className="hc-rv-notice">{reviews.verificationNote}</p>
          </div>

          <div className="hc-rv-head-right">
            <div className="hc-rv-rating-pill">
              <Star size={14} fill="currentColor" aria-hidden="true" />
              <span>{reviews.googleRatingDisplay}</span>
            </div>
            <div className="hc-rv-cta-row">
              <PillButton
                href={reviews.googleMapsReviewUrl}
                external
                variant="solid"
                showArrow
              >
                View on Google Maps
              </PillButton>
              <PillButton href={location.districtBookUrl} external variant="ghost">
                Reserve on District
              </PillButton>
            </div>
          </div>
        </header>

        <div className="pz-vh-grid">
          {reviews.highlights.map((item) => (
            <article key={item.id} className="pz-vh-card">
              <div className="pz-vh-top">
                <span className="pz-vh-badge">
                  <span className="pz-vh-badge-ico" aria-hidden="true">
                    <HighlightIcon id={item.id} size={17} />
                  </span>
                  <span>{item.badge}</span>
                </span>
              </div>

              <div>
                <h3 className="pz-vh-title">{item.title}</h3>
                <p className="pz-vh-detail">{item.detail}</p>
              </div>

              <a
                href={hrefMap[item.id] ?? reviews.googleMapsReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pz-vh-link"
              >
                <span className="pz-vh-link-left">
                  <span className="pz-vh-link-logo" aria-hidden="true">
                    <HighlightIcon id={item.id} size={22} />
                  </span>
                  <span className="pz-vh-link-label">{item.sourceLabel}</span>
                </span>
                <span className="pz-vh-link-orb" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={2.3} />
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
