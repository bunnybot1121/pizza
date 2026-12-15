'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cafeConfig } from '@/config/cafe.config';
import { getHoursSummary } from '@/lib/hours';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { DistrictLogo, GoogleMapsLogo, SwiggyLogo } from '@/components/brand/PlatformLogos';
import { PillButton } from '@/components/ui/PillButton';
import './SiteFooter.css';

gsap.registerPlugin(ScrollTrigger);

const SCALLOP_OFFSETS = Array.from({ length: 24 }, (_, idx) => idx * 60);

function ChannelIcon({ kind }: { kind: 'maps' | 'swiggy' | 'district' }) {
  if (kind === 'maps') return <GoogleMapsLogo size={20} />;
  if (kind === 'swiggy') return <SwiggyLogo size={19} />;
  return <DistrictLogo size={20} />;
}

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.set('.hc-ft-scallop', { transformOrigin: '50% 0%', transformBox: 'fill-box' });

      // Scrubbed Cream/Yellow -> Charcoal top apron morph so footer copy always stays high-contrast on Charcoal
      gsap.fromTo(
        '.pz-ft-transition-veil',
        { backgroundColor: '#F5E6C4', opacity: 1, scaleY: 1 },
        {
          backgroundColor: '#191919',
          opacity: 0,
          scaleY: 0.2,
          transformOrigin: '50% 0%',
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            end: 'top 52%',
            scrub: 0.45,
          },
        }
      );

      gsap
        .timeline({
          scrollTrigger: { trigger: footerRef.current, start: 'top 95%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-ft-scallop', {
          scaleY: 0,
          duration: 0.65,
          stagger: { each: 0.025, from: 'center' },
          ease: 'back.out(2.2)',
        })
        .from('.hc-ft-top h2 i', { y: 26, duration: 0.7, stagger: 0.08, clearProps: 'transform' }, 0.08)
        .from('.hc-ft-cta > *', { y: 16, duration: 0.55, stagger: 0.08, clearProps: 'transform' }, 0.14)
        .from('.hc-ft-grid > *', { y: 18, duration: 0.55, stagger: 0.07, clearProps: 'transform' }, 0.18)
        .from(
          '.hc-ft-social',
          { scale: 0.75, rotation: -18, duration: 0.55, stagger: 0.07, ease: 'back.out(2.4)', clearProps: 'transform' },
          0.25
        )
        .from('.hc-ft-mark span', { yPercent: 28, duration: 0.85, clearProps: 'transform' }, 0.25);

      gsap.to('.hc-ft-doodle', {
        y: 'random(-12, 12)',
        rotation: '+=random(-12, 12)',
        duration: 'random(3.2, 5.2)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.35,
      y: (e.clientY - rect.top - rect.height / 2) * 0.35,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleMagneticLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.85,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  const hoursSummary = getHoursSummary(cafeConfig.location.weeklyHours);

  return (
    <footer ref={footerRef} id="footer" className="hc-ft">
      <div className="hc-ft-morph-bg" aria-hidden="true" />
      <div className="pz-ft-transition-veil" aria-hidden="true" />
      <svg className="hc-ft-awning" viewBox="0 0 1440 30" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <rect x="0" y="-2" width="1440" height="3" />
        {SCALLOP_OFFSETS.map((x) => (
          <path key={x} className="hc-ft-scallop" d={`M${x} 0 H${x + 60} A30 30 0 0 1 ${x} 0 Z`} />
        ))}
      </svg>

      <span className="hc-ft-doodle" style={{ left: '6%', top: '24%', opacity: 0.22 }} aria-hidden="true">
        <img src="/images/brand/sticker-pizza.webp" alt="" aria-hidden="true" width={58} height={58} loading="lazy" style={{ width: 58, height: 58, objectFit: 'contain' }} />
      </span>
      <span className="hc-ft-doodle" style={{ left: '90%', top: '18%', opacity: 0.22 }} aria-hidden="true">
        <img src="/images/brand/sticker-oven.webp" alt="" aria-hidden="true" width={56} height={56} loading="lazy" style={{ width: 56, height: 56, objectFit: 'contain' }} />
      </span>
      <span className="hc-ft-doodle" style={{ left: '93%', top: '62%', opacity: 0.22 }} aria-hidden="true">
        <img src="/images/brand/sticker-salad.webp" alt="" aria-hidden="true" width={58} height={58} loading="lazy" style={{ width: 58, height: 58, objectFit: 'contain' }} />
      </span>
      <span className="hc-ft-doodle" style={{ left: '3%', top: '68%', opacity: 0.22 }} aria-hidden="true">
        <img src="/images/brand/sticker-dessert.webp" alt="" aria-hidden="true" width={56} height={56} loading="lazy" style={{ width: 56, height: 56, objectFit: 'contain' }} />
      </span>

      <div className="hc-ft-top">
        <h2>
          <span className="hc-ft-mask">
            <i>{cafeConfig.footer.calloutLine1}</i>
          </span>{' '}
          <span className="hc-ft-mask">
            <i>{cafeConfig.footer.calloutLine2}</i>
          </span>
        </h2>

        <div className="hc-ft-cta">
          <PillButton href={cafeConfig.location.googleMapsUrl} external variant="dark-solid" showArrow>
            Get Directions to Pizzana
          </PillButton>
          <PillButton href="/menu" variant="dark-ghost">
            View Pizza &amp; Pasta Menu
          </PillButton>
        </div>
      </div>

      <div className="hc-ft-grid">
        <div className="hc-ft-brand">
          <BrandLogo variant="light" size="lg" />
          <p className="hc-ft-tag">{cafeConfig.brand.tagline}</p>
          <span className="hc-ft-veg">
            <span className="pz-diet-mark pz-diet-mark--veg" aria-hidden="true" />
            <span className="pz-diet-mark pz-diet-mark--non-veg" aria-hidden="true" />
            {cafeConfig.brand.dietaryBadge}
          </span>
          <div className="hc-ft-socials">
            {cafeConfig.footer.verifiedChannels.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hc-ft-social"
                aria-label={item.name}
                title={item.name}
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
              >
                <ChannelIcon kind={item.kind} />
              </a>
            ))}
          </div>
        </div>

        <nav className="hc-ft-col" aria-label="Footer navigation">
          <h3>EXPLORE</h3>
          <ul>
            {cafeConfig.footer.exploreLinks.map((link) => (
              <li key={link.label}>
                <Link className="hc-ft-link" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hc-ft-col">
          <h3>VISIT</h3>
          <address>
            {cafeConfig.location.addressLines.map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </address>
          <p>
            <a className="hc-ft-link" href={cafeConfig.location.phoneHref}>
              {cafeConfig.location.phoneDisplay}
            </a>
          </p>
          {cafeConfig.location.email && (
            <p>
              <a className="hc-ft-link pz-ft-email" href={`mailto:${cafeConfig.location.email}`}>
                {cafeConfig.location.email}
              </a>
            </p>
          )}
        </div>

        <div className="hc-ft-col">
          <h3>OPEN</h3>
          <div className="hc-ft-hours">
            {hoursSummary.map(([days, hours]) => (
              <React.Fragment key={days}>
                <span>{days}</span>
                <span>{hours}</span>
              </React.Fragment>
            ))}
          </div>
          <p className="pz-ft-hours-note">Friday late hours vary · call ahead</p>
        </div>
      </div>

      <div className="hc-ft-bar">
        <span>
          © {new Date().getFullYear()} {cafeConfig.brand.copyrightOwner}. {cafeConfig.brand.footerSignoff}
        </span>
        <button
          type="button"
          className="hc-ft-up"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth',
            })
          }
        >
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>

      <div className="hc-ft-mark" aria-hidden="true">
        <span>{cafeConfig.brand.shortWordmark}</span>
      </div>
    </footer>
  );
}
