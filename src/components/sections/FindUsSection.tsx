'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Copy,
  Mail,
  Map as MapIcon,
  Phone,
  QrCode,
} from 'lucide-react';
import { DistrictLogo, GoogleMapsLogo, SwiggyLogo } from '@/components/brand/PlatformLogos';
import { cafeConfig } from '@/config/cafe.config';
import { getImageDimensions } from '@/lib/images';
import { formatMinutes, getFallbackHoursLabel, getLiveCafeStatus } from '@/lib/hours';
import { QrMenuModal } from '@/components/ui/QrMenuModal';
import './FindUsSection.css';

interface StatusState {
  isOpen: boolean;
  label: string;
  todayIndex: number;
}

function HangingOpenSign({ open }: { open: boolean }) {
  return (
    <svg
      className={`hc-fu-sign ${open ? 'is-open' : 'is-closed'}`}
      viewBox="0 0 170 230"
      role="img"
      aria-label={open ? "We're open" : "Sorry, we're closed"}
    >
      <g className="hc-fu-sway">
        <g className="hc-fu-kick">
          {/* Braided twin cord mount */}
          <path
            d="M85 10 L44 82 M85 10 L126 82"
            fill="none"
            stroke="#191919"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Enameled shingled plaque */}
          <rect
            className={`hc-fu-board ${open ? 'is-open' : 'is-closed'}`}
            x="20"
            y="74"
            width="130"
            height="128"
            rx="22"
          />
          {/* Subtle inner enamel frame pinstripe */}
          <rect
            x="27"
            y="81"
            width="116"
            height="114"
            rx="16"
            fill="none"
            stroke="#FFF5DF"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
          {/* Brass grommet eyelets */}
          <circle cx="44" cy="85" r="4.5" fill="#FFC928" stroke="#191919" strokeWidth="1.8" />
          <circle cx="126" cy="85" r="4.5" fill="#FFC928" stroke="#191919" strokeWidth="1.8" />
          {/* Artisan slice crest motif above sign copy */}
          <path
            d="M74 103 L85 88 L96 103 C89 106 81 106 74 103Z"
            fill="#FFC928"
            stroke="#191919"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="85" cy="97.5" r="1.6" fill="#C63226" />
          {open ? (
            <>
              <text x="85" y="133" fontSize="22" style={{ fontStyle: 'italic', fontWeight: 600 }}>
                we&rsquo;re
              </text>
              <text x="85" y="172" fontSize="40" style={{ fontWeight: 800 }}>
                open
              </text>
              <path
                d="M52 183 C66 190 76 177 90 185 S112 188 120 181"
                fill="none"
                stroke="#FFC928"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <text x="85" y="131" fontSize="19" style={{ fontStyle: 'italic' }}>
                sorry,
              </text>
              <text x="85" y="156" fontSize="20">
                we&rsquo;re
              </text>
              <text x="85" y="184" fontSize="28">
                closed
              </text>
            </>
          )}
        </g>
      </g>
      <circle cx="85" cy="10" r="5.5" fill="#FFC928" stroke="#191919" strokeWidth="2.2" />
    </svg>
  );
}

export function FindUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyBtnRef = useRef<HTMLButtonElement | null>(null);
  const swingResetTimerRef = useRef<number | null>(null);

  const loc = cafeConfig.location;

  const [status, setStatus] = useState<StatusState>(() => ({
    isOpen: true,
    label: getFallbackHoursLabel(loc.weeklyHours),
    todayIndex: -1,
  }));
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [mapActive, setMapActive] = useState(false);

  useEffect(() => {
    const update = () => {
      const live = getLiveCafeStatus(loc.weeklyHours, loc.timezone);
      setStatus(live);
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, [loc.weeklyHours, loc.timezone]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: '.hc-fu-head', start: 'top 95%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-fu-head h2 i', { yPercent: 108, duration: 0.6, stagger: 0.08 })
        .from(
          '.hc-fu-status',
          { y: 12, opacity: 0, scale: 0.94, duration: 0.45, ease: 'back.out(1.8)', clearProps: 'transform,opacity' },
          0.12
        );

      gsap
        .timeline({
          scrollTrigger: { trigger: '.hc-fu-stage', start: 'top 95%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-fu-arch-frame', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 0.85,
          clearProps: 'clipPath',
        })
        .from('.hc-fu-arch-line', { opacity: 0, x: -12, y: -12, duration: 0.6, clearProps: 'transform,opacity' }, 0.15)
        .fromTo(
          '.hc-fu-kick',
          { rotation: -20 },
          { rotation: 0, duration: 1.2, ease: 'elastic.out(1, 0.38)', svgOrigin: '85 10' },
          0.15
        );

      gsap
        .timeline({
          scrollTrigger: { trigger: '.hc-fu-info', start: 'top 96%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-fu-kicker, .hc-fu-addr, .hc-fu-actions, .hc-fu-chips', {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          clearProps: 'transform,opacity',
        })
        .from('.hc-fu-hours .hc-fu-label', { y: 10, opacity: 0, duration: 0.35, clearProps: 'transform,opacity' }, 0.18)
        .from('.hc-fu-hour-row', { y: 10, opacity: 0, duration: 0.35, stagger: 0.03, clearProps: 'transform,opacity' }, 0.22);

      gsap.fromTo(
        '.hc-fu-sway',
        { rotation: -3.5 },
        {
          rotation: 3.5,
          duration: 2.6,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          svgOrigin: '85 10',
        }
      );

      ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          if (Math.abs(velocity) < 35) return;
          const angle = gsap.utils.clamp(-18, 18, -velocity * 0.011);
          gsap.to('.hc-fu-kick', {
            rotation: angle,
            duration: 0.25,
            ease: 'power2.out',
            svgOrigin: '85 10',
            overwrite: 'auto',
          });
          if (swingResetTimerRef.current) window.clearTimeout(swingResetTimerRef.current);
          swingResetTimerRef.current = window.setTimeout(() => {
            gsap.to('.hc-fu-kick', {
              rotation: 0,
              duration: 1.7,
              ease: 'elastic.out(1, 0.35)',
              svgOrigin: '85 10',
              overwrite: 'auto',
            });
          }, 90);
        },
      });
    }, root);

    return () => {
      if (swingResetTimerRef.current) window.clearTimeout(swingResetTimerRef.current);
      ctx.revert();
    };
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(loc.addressLines.join(', '));
      setCopiedAddr(true);
      if (
        copyBtnRef.current &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        gsap.fromTo(copyBtnRef.current, { scale: 0.9 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
      }
      window.setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      setCopiedAddr(false);
    }
  };

  const kickSign = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      '.hc-fu-kick',
      { rotation: 16 },
      { rotation: 0, duration: 1.8, ease: 'elastic.out(1, 0.3)', svgOrigin: '85 10', overwrite: 'auto' }
    );
  };

  return (
    <section
      ref={sectionRef}
      id="find-us"
      className="hc-fu"
      aria-labelledby="hc-fu-heading"
    >
      <div className="hc-fu-inner">
        <header className="hc-fu-head">
          <h2 id="hc-fu-heading">
            <span className="hc-fu-mask">
              <i>{loc.headingLine1}</i>
            </span>{' '}
            <span className="hc-fu-mask">
              <i>{loc.headingLine2}</i>
            </span>
          </h2>

          <div
            className={`hc-fu-status ${
              status.todayIndex === -1
                ? 'is-neutral'
                : status.isOpen
                  ? 'is-open'
                  : 'is-closed'
            }`}
            role="status"
            aria-live="polite"
          >
            <span className="hc-fu-status-dot" aria-hidden="true" />
            <span>{status.label}</span>
          </div>
        </header>

        <div className="hc-fu-grid">
          <div className="hc-fu-info">
            <div className="hc-fu-kicker">
              <span className="hc-fu-label">SECTOR 7 · KHARGHAR</span>
              <span className="hc-fu-badge-pill">Swarna Society</span>
            </div>

            <address className="hc-fu-addr">
              {loc.addressLines.map((line) => (
                <span key={line} className="hc-fu-addr-line">
                  {line}
                </span>
              ))}
            </address>

            <div className="hc-fu-actions">
              <a
                href={loc.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hc-fu-btn solid"
              >
                <GoogleMapsLogo size={16} />
                <span>Get directions</span>
                <span className="arr" aria-hidden="true">
                  &rarr;
                </span>
              </a>

              <a href={loc.phoneHref} className="hc-fu-btn ghost">
                <Phone size={15} aria-hidden="true" />
                <span>Call {loc.phoneDisplay}</span>
              </a>

              <a
                href={loc.districtBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hc-fu-btn hc-fu-wa"
              >
                <DistrictLogo size={16} />
                <span>Book Table</span>
              </a>

              <button
                ref={copyBtnRef}
                type="button"
                className="hc-fu-copy"
                onClick={handleCopyAddress}
              >
                {copiedAddr ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copiedAddr ? 'Copied' : 'Copy address'}</span>
              </button>
            </div>

            <div className="pz-fu-sublinks">
              <a
                href={loc.swiggyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pz-fu-textlink"
              >
                <SwiggyLogo size={15} />
                <span>Order on Swiggy</span>
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                className="pz-fu-textlink"
                onClick={() => setQrOpen(true)}
              >
                <QrCode size={14} aria-hidden="true" />
                <span>Table QR Menu</span>
              </button>
              {loc.email && (
                <a href={`mailto:${loc.email}`} className="pz-fu-textlink pz-fu-email-link">
                  <Mail size={14} aria-hidden="true" />
                  <span>{loc.email}</span>
                </a>
              )}
            </div>

            <div className="hc-fu-chips" aria-label="Pizzeria highlights">
              <span className="hc-fu-chip">Veg &amp; Non-Veg</span>
              <span className="hc-fu-chip">Indoor Seating</span>
              <span className="hc-fu-chip">Takeaway</span>
            </div>

            <div className="hc-fu-hours">
              <p className="hc-fu-label">OPENING HOURS</p>
              <ul>
                {loc.weeklyHours.map((entry, idx) => {
                  const isToday = idx === status.todayIndex;
                  const timeStr =
                    entry.open !== null && entry.close !== null
                      ? `${formatMinutes(entry.open)} – ${formatMinutes(entry.close)}`
                      : 'Closed';
                  return (
                    <li
                      key={entry.day}
                      className={`hc-fu-hour-row ${isToday ? 'is-today' : ''}`}
                    >
                      <span className="hc-fu-day">{entry.day}</span>
                      {isToday && <span className="hc-fu-tag">TODAY</span>}
                      <span className="hc-fu-dots" aria-hidden="true" />
                      <span className="hc-fu-time">{timeStr}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="pz-fu-hours-note">{loc.hoursVarianceNote}</p>
            </div>
          </div>

          <div className="hc-fu-stage">
            <div className="hc-fu-arch-line" aria-hidden="true" />
            <div className="hc-fu-arch-frame">
              {mapActive ? (
                <iframe
                  title={`Map showing ${cafeConfig.brand.name} at Sector 7, Kharghar`}
                  src={loc.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="hc-fu-map-iframe"
                />
              ) : (
                <div className="hc-fu-map-preview">
                  {(() => {
                    const dims = getImageDimensions('/images/pizzana_table_spread_paneer.webp');
                    return (
                      <img
                        src="/images/pizzana_table_spread_paneer.webp"
                        alt={`Pizza table spread with paneer pie and mini bites at ${cafeConfig.brand.name} Sector 7, Kharghar`}
                        width={dims.width}
                        height={dims.height}
                        className="hc-fu-preview-img"
                        loading="lazy"
                        decoding="async"
                      />
                    );
                  })()}
                  <div className="hc-fu-preview-overlay">
                    <span className="hc-fu-overlay-badge">
                      Swarna Society · Sector 7
                    </span>
                    <p className="hc-fu-overlay-copy">
                      Shop No. 19, Kharghar, Navi Mumbai. Tap below to open the interactive map.
                    </p>
                    <button
                      type="button"
                      className="pz-load-map-btn"
                      onClick={() => setMapActive(true)}
                    >
                      <MapIcon size={15} aria-hidden="true" />
                      <span>Load Interactive Map</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className="hc-fu-sign-wrap"
              onMouseEnter={kickSign}
              onClick={kickSign}
              aria-label={status.isOpen ? "We're open — swing sign" : "Sorry, we're closed — swing sign"}
            >
              <HangingOpenSign open={status.isOpen} />
            </button>
          </div>
        </div>
      </div>

      <QrMenuModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </section>
  );
}
