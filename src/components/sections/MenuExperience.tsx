'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ExternalLink,
  QrCode,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { cafeConfig } from '@/config/cafe.config';
import { MenuCategoryBadgeIcon } from '@/components/brand/PizzaDoodles';
import { QrMenuModal } from '@/components/ui/QrMenuModal';
import './MenuExperience.css';

export function MenuExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [collectionId] = useState(cafeConfig.menu.collections[0]?.id ?? 'pizzana-menu');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCatId, setActiveCatId] = useState('');
  const [qrOpen, setQrOpen] = useState(false);

  const activeCollection = useMemo(
    () =>
      cafeConfig.menu.collections.find((c) => c.id === collectionId) ??
      cafeConfig.menu.collections[0],
    [collectionId]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeCollection.categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => {
          const matchesDiet = dietFilter === 'all' || item.dietary === dietFilter;
          if (!matchesDiet) return false;
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            (item.description ?? '').toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCollection, dietFilter, searchQuery]);

  useEffect(() => {
    setActiveCatId(filteredCategories[0]?.id ?? activeCollection.categories[0]?.id ?? '');
  }, [activeCollection, filteredCategories]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.hc-mp-hero h1 i', {
        yPercent: 108,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const jumpToCategory = (id: string) => {
    setActiveCatId(id);
    const target = document.getElementById(`cat-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currency = cafeConfig.menu.currencySymbol;

  return (
    <div ref={rootRef} className="hc-mp">
      <div className="hc-mp-sticky-dock">
        <div className="hc-mp-bar">
          <div className="hc-mp-toggle" role="group" aria-label="Dietary filter">
            {(
              [
                { id: 'all', label: 'All Items' },
                { id: 'veg', label: 'Veg Only' },
                { id: 'non-veg', label: 'Non-Veg' },
              ] as const
            ).map((opt) => {
              const isSelected = opt.id === dietFilter;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`hc-mp-col-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setDietFilter(opt.id)}
                >
                  {opt.id !== 'all' && (
                    <span
                      className={`pz-diet-mark pz-diet-mark--${opt.id}`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hc-mp-tools">
            <label htmlFor="hc-mp-search" className="sr-only">
              Search menu items
            </label>
            <div className="hc-mp-search-wrap">
              <Search size={15} className="hc-mp-search-ico" aria-hidden="true" />
              <input
                id="hc-mp-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pizzas, paneer, chicken..."
                className="hc-mp-search"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="hc-mp-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              className="hc-mp-qr-btn"
              onClick={() => setQrOpen(true)}
            >
              <QrCode size={16} aria-hidden="true" />
              <span>Menu QR</span>
            </button>
          </div>
        </div>

        <nav className="hc-mp-cats" aria-label="Menu categories">
          <div className="hc-mp-cats-scroll">
            {filteredCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`hc-mp-cat-pill ${activeCatId === cat.id ? 'is-active' : ''}`}
                onClick={() => jumpToCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </nav>
      </div>

      <header className="hc-mp-hero">
        <div className="pz-mp-top-row">
          <Link href="/" className="pz-mp-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <span className="hc-mp-kicker">{cafeConfig.brand.dietaryBadge}</span>
        </div>

        <h1>
          <span className="hc-mp-mask">
            <i>{activeCollection.headline}</i>
          </span>
        </h1>
        <p className="hc-mp-sub">{activeCollection.subcopy}</p>
      </header>

      <div className="hc-mp-body">
        {filteredCategories.length === 0 ? (
          <div className="hc-mp-empty" role="status">
            <p>
              No dishes match &ldquo;{searchQuery}&rdquo; under the{' '}
              {dietFilter === 'all' ? 'full menu' : `${dietFilter} filter`}.
            </p>
            <button
              type="button"
              className="hc-mp-reset-btn"
              onClick={() => {
                setSearchQuery('');
                setDietFilter('all');
              }}
            >
              Reset Filter &amp; Show All Items
            </button>
          </div>
        ) : (
          <div className="hc-mp-grid">
            {filteredCategories.map((cat) => (
              <section
                key={cat.id}
                id={`cat-${cat.id}`}
                className="hc-mp-cat-card"
                aria-labelledby={`cat-head-${cat.id}`}
              >
                <div className="hc-mp-cat-top">
                  <div className="hc-mp-cat-icon-wrap">
                    <MenuCategoryBadgeIcon icon={cat.icon} />
                  </div>
                  <div className="hc-mp-cat-title-group">
                    <h2 id={`cat-head-${cat.id}`}>{cat.title}</h2>
                    {cat.subtitle && (
                      <span className="hc-mp-cat-addon">{cat.subtitle}</span>
                    )}
                  </div>
                  {cat.badgeImage && (
                    <div className="hc-mp-cat-thumb">
                      <img
                        src={cat.badgeImage}
                        alt={`${cat.title} showcase at Pizzana`}
                        loading="eager"
                        decoding="sync"
                      />
                    </div>
                  )}
                </div>

                {cat.spotlight && (
                  <div className="hc-mp-spotlight">
                    <Sparkles size={16} aria-hidden="true" />
                    <div>
                      <strong>{cat.spotlight.title}: </strong>
                      <span>{cat.spotlight.description}</span>
                    </div>
                  </div>
                )}

                <ul className="hc-mp-items">
                  {cat.items.map((item) => (
                    <li key={item.name} className="hc-mp-item">
                      <div className="hc-mp-item-row">
                        <span
                          className={`pz-diet-mark pz-diet-mark--${item.dietary}`}
                          title={item.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                          aria-label={item.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                        />
                        <span className="hc-mp-item-name">
                          {item.name}
                          {item.featured && (
                            <span className="pz-featured-pill">Popular Pick</span>
                          )}
                        </span>
                        <span className="hc-mp-leader" aria-hidden="true" />
                        <span className="hc-mp-item-price">
                          {item.price !== null
                            ? `${currency}${item.price}`
                            : item.priceNote ?? 'Confirm in-store'}
                        </span>
                      </div>

                      {item.variants && item.variants.length > 0 && (
                        <div className="pz-variant-row" aria-label={`Size options for ${item.name}`}>
                          {item.variants.map((v) => (
                            <span key={v.label} className="pz-variant-chip">
                              {v.label}: {currency}
                              {v.price}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.description && (
                        <p className="hc-mp-item-desc">{item.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <p className="hc-mp-footnote">{activeCollection.footnote}</p>

        <div className="hc-mp-order-row">
          <a
            href={cafeConfig.location.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hc-mp-wa-float"
            aria-label={`${cafeConfig.menu.orderCtaLabel} — ${cafeConfig.menu.orderCtaSub}`}
          >
            <span className="hc-mp-wa-ico" aria-hidden="true">
              <ExternalLink size={18} />
            </span>
            <span className="hc-mp-wa-text">
              <strong>{cafeConfig.menu.orderCtaLabel}</strong>
              <small>{cafeConfig.menu.orderCtaSub}</small>
            </span>
          </a>
        </div>
      </div>

      <QrMenuModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
