'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  Check,
  ChefHat,
  ChevronRight,
  ExternalLink,
  Flame,
  Info,
  Search,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { cafeConfig } from '@/config/cafe.config';
import { getImageDimensions, getMenuCategoryAlt } from '@/lib/images';
import type { MenuItem } from '@/config/types';
import { MenuCategoryBadgeIcon } from '@/components/brand/PizzaDoodles';
import './MenuExperience.css';

function getSharedMatrixColumns(items: MenuItem[]): string[] {
  if (items.length === 0) return [];
  const firstVariants = items[0].variants;
  if (!firstVariants || firstVariants.length < 2) return [];
  const labels = firstVariants.map((v) => v.label);
  const allMatch = items.every(
    (item) =>
      item.variants &&
      item.variants.length === labels.length &&
      item.variants.every((v, idx) => v.label === labels[idx]),
  );
  return allMatch ? labels : [];
}

function ItemDietaryMark({
  dietary,
  dietFilter,
}: {
  dietary: MenuItem['dietary'];
  dietFilter: 'all' | 'veg' | 'non-veg';
}) {
  const effectiveDiet =
    dietary === 'both' && dietFilter !== 'all' ? dietFilter : dietary;

  if (effectiveDiet === 'both') {
    return (
      <span className="pz-diet-pair" aria-label="Available in Veg or Non-Veg">
        <span className="pz-diet-mark pz-diet-mark--veg" aria-hidden="true" />
        <span className="pz-diet-mark pz-diet-mark--non-veg" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={`pz-diet-mark pz-diet-mark--${effectiveDiet}`}
      title={effectiveDiet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={effectiveDiet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
    />
  );
}

function ItemBadge({
  badge,
  featured,
}: {
  badge?: MenuItem['badge'];
  featured?: boolean;
}) {
  if (badge === 'spicy') {
    return (
      <span className="pz-item-badge is-spicy">
        <Flame size={11} aria-hidden="true" />
        <span>Spicy</span>
      </span>
    );
  }
  if (badge === 'chef') {
    return (
      <span className="pz-item-badge is-chef">
        <ChefHat size={11} aria-hidden="true" />
        <span>Chef&rsquo;s Pick</span>
      </span>
    );
  }
  if (badge === 'special' || featured) {
    return (
      <span className="pz-featured-pill">
        {badge === 'special' && <Star size={11} aria-hidden="true" />}
        <span>{badge === 'special' ? 'House Special' : 'Popular Pick'}</span>
      </span>
    );
  }
  return null;
}

export function MenuExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const catsScrollRef = useRef<HTMLDivElement | null>(null);
  const [collectionId] = useState(
    cafeConfig.menu.collections[0]?.id ?? 'pizzana-menu',
  );
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCatId, setActiveCatId] = useState('');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const activeCollection = useMemo(
    () =>
      cafeConfig.menu.collections.find((c) => c.id === collectionId) ??
      cafeConfig.menu.collections[0],
    [collectionId],
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeCollection.categories
      .map((cat) => ({
        ...cat,
        items: cat.items
          .filter((item) => {
            const matchesDiet =
              dietFilter === 'all' ||
              item.dietary === dietFilter ||
              item.dietary === 'both';
            if (!matchesDiet) return false;
            if (!q) return true;
            return (
              item.name.toLowerCase().includes(q) ||
              (item.description ?? '').toLowerCase().includes(q) ||
              cat.title.toLowerCase().includes(q)
            );
          })
          .map((item) => {
            if (dietFilter === 'all' || !item.variants) return item;
            const scopedVariants = item.variants.filter(
              (v) => !v.dietary || v.dietary === dietFilter,
            );
            return scopedVariants.length > 0
              ? { ...item, variants: scopedVariants }
              : item;
          }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCollection, dietFilter, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  const updateCatScrollIndicators = useCallback(() => {
    const scroller = catsScrollRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    setCanScrollLeft(scroller.scrollLeft > 6);
    setCanScrollRight(maxScroll - scroller.scrollLeft > 6);
  }, []);

  useEffect(() => {
    setActiveCatId(
      filteredCategories[0]?.id ?? activeCollection.categories[0]?.id ?? '',
    );
    requestAnimationFrame(updateCatScrollIndicators);
  }, [activeCollection, filteredCategories, updateCatScrollIndicators]);

  useEffect(() => {
    const root = rootRef.current;
    const bar = barRef.current;
    const scroller = catsScrollRef.current;

    const syncBarHeight = () => {
      if (root && bar) {
        root.style.setProperty(
          '--mp-bar-h',
          `${Math.round(bar.getBoundingClientRect().height)}px`,
        );
      }
      updateCatScrollIndicators();
    };

    syncBarHeight();
    const ro = new ResizeObserver(syncBarHeight);
    if (bar) ro.observe(bar);
    if (scroller) ro.observe(scroller);
    window.addEventListener('resize', syncBarHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncBarHeight);
    };
  }, [updateCatScrollIndicators]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.hc-mp-hero .pz-mp-tagline i', {
        yPercent: 108,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const jumpToCategory = (id: string) => {
    setActiveCatId(id);
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const scroller = catsScrollRef.current;
    const pill = scroller?.querySelector<HTMLElement>(
      `[data-cat-pill="${id}"]`,
    );
    if (scroller && pill) {
      const nextLeft =
        pill.offsetLeft - scroller.clientWidth / 2 + pill.offsetWidth / 2;
      scroller.scrollTo({
        left: Math.max(0, nextLeft),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }

    const target = document.getElementById(`cat-${id}`);
    if (!target) return;

    const navEl = document.querySelector('.hc-nav');
    const barEl = barRef.current;
    const catsEl = rootRef.current?.querySelector('.hc-mp-cats');

    const navH = navEl ? navEl.getBoundingClientRect().height : 72;
    const barStickyH =
      barEl && getComputedStyle(barEl).position === 'sticky'
        ? barEl.getBoundingClientRect().height
        : 0;
    const catsH = catsEl ? catsEl.getBoundingClientRect().height : 54;
    const stickyHeight = navH + barStickyH + catsH;

    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, targetTop - stickyHeight - 14),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const currency = cafeConfig.menu.currencySymbol;

  return (
    <div ref={rootRef} className="hc-mp">
      <div ref={barRef} className="hc-mp-bar">
        <div className="hc-mp-bar-inner">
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
                placeholder="Search pizzas, pasta, sides..."
                className="hc-mp-search"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="hc-mp-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {filteredCategories.length > 0 && (
        <nav
          className={`hc-mp-cats${canScrollLeft ? ' can-left' : ''}${
            canScrollRight ? ' can-right' : ''
          }`}
          aria-label="Menu categories"
        >
          <div className="hc-mp-cats-frame">
            <div
              ref={catsScrollRef}
              className="hc-mp-cats-scroll"
              onScroll={updateCatScrollIndicators}
            >
              {filteredCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  data-cat-pill={cat.id}
                  className={`hc-mp-cat-pill ${activeCatId === cat.id ? 'is-active' : ''}`}
                  onClick={() => jumpToCategory(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>
            {canScrollRight && (
              <button
                type="button"
                className="hc-mp-cats-hint"
                aria-label="Scroll menu categories right"
                onClick={() => {
                  catsScrollRef.current?.scrollBy({ left: 160, behavior: 'smooth' });
                }}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </nav>
      )}

      <header className={`hc-mp-hero${isSearching ? ' is-compact-search' : ''}`}>
        <div className="pz-mp-top-row">
          <Link href="/" className="pz-mp-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <div className="pz-mp-top-actions">
            <span className="hc-mp-kicker">{cafeConfig.brand.dietaryBadge}</span>
            <button
              type="button"
              className="pz-mp-share-btn"
              onClick={() => {
                const shareUrl = `${cafeConfig.siteUrl}/menu`;
                if (typeof navigator !== 'undefined' && navigator.share) {
                  navigator
                    .share({
                      title: 'Pizzana Menu | Pizza & Pasta in Kharghar',
                      text: 'Explore the Pizzana menu in Sector 7, Kharghar.',
                      url: shareUrl,
                    })
                    .catch(() => {});
                } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
                  navigator.clipboard
                    .writeText(shareUrl)
                    .then(() => {
                      setCopiedShare(true);
                      window.setTimeout(() => setCopiedShare(false), 2200);
                    })
                    .catch(() => {});
                }
              }}
              aria-label="Share the Pizzana menu link"
            >
              {copiedShare ? <Check size={14} aria-hidden="true" /> : <Share2 size={14} aria-hidden="true" />}
              <span>{copiedShare ? 'Link copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {isSearching ? (
          <p className="pz-mp-search-status" role="status">
            Showing results for &ldquo;{searchQuery.trim()}&rdquo; across{' '}
            {filteredCategories.length}{' '}
            {filteredCategories.length === 1 ? 'section' : 'sections'}
          </p>
        ) : (
          <>
            <p className="pz-mp-tagline">
              <span className="hc-mp-mask">
                <i>{activeCollection.headline}</i>
              </span>
            </p>
            <h1 className="pz-mp-seo-h1">Explore the Pizzana Menu</h1>
            <p className="hc-mp-sub">
              Explore the Pizzana menu in Kharghar, featuring veg and non-veg pizzas, pasta,
              sandwiches, sides and desserts.
            </p>
          </>
        )}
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
            {filteredCategories.map((cat) => {
              const columnLabels = getSharedMatrixColumns(cat.items);
              const isMatrix = columnLabels.length >= 2;
              const colsStyle = isMatrix
                ? ({ '--matrix-cols': columnLabels.length } as React.CSSProperties)
                : undefined;

              return (
                <section
                  key={cat.id}
                  id={`cat-${cat.id}`}
                  className="hc-mp-cat-card"
                  aria-labelledby={`cat-head-${cat.id}`}
                >
                  <div className="hc-mp-cat-top">
                    <div className="pz-cat-head-meta">
                      <div className="hc-mp-cat-icon-wrap">
                        <MenuCategoryBadgeIcon icon={cat.icon} />
                      </div>
                      <div className="hc-mp-cat-title-group">
                        <h2 id={`cat-head-${cat.id}`}>{cat.title}</h2>
                        {cat.subtitle && (
                          <span className="hc-mp-cat-addon">{cat.subtitle}</span>
                        )}
                      </div>
                    </div>
                    {cat.badgeImage && (() => {
                      const thumbDims = getImageDimensions(cat.badgeImage);
                      return (
                        <div className="hc-mp-cat-thumb">
                          <img
                            src={cat.badgeImage}
                            alt={getMenuCategoryAlt(cat.id, cat.title)}
                            width={thumbDims.width}
                            height={thumbDims.height}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      );
                    })()}
                  </div>

                  {isMatrix && (
                    <div className="pz-matrix-head" style={colsStyle} aria-hidden="true">
                      <span>Dish</span>
                      {columnLabels.map((label) => (
                        <span key={label} className="pz-matrix-col-title">
                          {label}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="hc-mp-items">
                    {cat.items.map((item) => {
                      const singlePrice =
                        item.variants && item.variants.length === 1
                          ? item.variants[0].price
                          : item.price;

                      if (isMatrix && item.variants) {
                        return (
                          <li
                            key={item.name}
                            className="hc-mp-item is-matrix"
                            style={colsStyle}
                          >
                            <div className="pz-matrix-info">
                              <div className="pz-item-title-line">
                                <ItemDietaryMark
                                  dietary={item.dietary}
                                  dietFilter={dietFilter}
                                />
                                <span className="hc-mp-item-name">
                                  {item.name}
                                  <ItemBadge
                                    badge={item.badge}
                                    featured={item.featured}
                                  />
                                </span>
                              </div>
                              {item.description && (
                                <p className="hc-mp-item-desc">{item.description}</p>
                              )}
                            </div>

                            <div
                              className="pz-matrix-cells"
                              aria-label={`Prices for ${item.name}`}
                            >
                              {item.variants.map((v) => (
                                <div key={v.label} className="pz-matrix-cell">
                                  <span className="pz-cell-label">{v.label}</span>
                                  <span className="pz-cell-price">
                                    {currency}
                                    {v.price}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </li>
                        );
                      }

                      return (
                        <li key={item.name} className="hc-mp-item">
                          <div className="hc-mp-item-row">
                            <ItemDietaryMark
                              dietary={item.dietary}
                              dietFilter={dietFilter}
                            />
                            <span className="hc-mp-item-name">
                              {item.name}
                              <ItemBadge
                                badge={item.badge}
                                featured={item.featured}
                              />
                            </span>
                            <span className="hc-mp-item-price">
                              {singlePrice !== null
                                ? `${currency}${singlePrice}`
                                : item.priceNote ?? 'Check in-store'}
                            </span>
                          </div>
                          {item.description && (
                            <p className="hc-mp-item-desc">{item.description}</p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        )}

        {!isSearching && (activeCollection.crusts || activeCollection.addons) && (
          <div className="pz-custom-grid" aria-label="Pizza customizations">
            {activeCollection.crusts && (
              <section
                className="hc-mp-cat-card pz-custom-card"
                aria-labelledby="crust-heading"
              >
                <h2 id="crust-heading" className="pz-custom-heading">
                  Choose Your Crust
                </h2>
                <ul className="pz-custom-list">
                  {activeCollection.crusts.map((crust) => (
                    <li key={crust.name} className="pz-custom-row">
                      <span>{crust.name}</span>
                      <b>
                        {crust.addonPrice
                          ? `+${currency}${crust.addonPrice}`
                          : crust.note ?? 'Included'}
                      </b>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {activeCollection.addons && (
              <section
                className="hc-mp-cat-card pz-custom-card"
                aria-labelledby="addons-heading"
              >
                <h2 id="addons-heading" className="pz-custom-heading">
                  Make It Yours
                </h2>
                <ul className="pz-custom-list">
                  {activeCollection.addons.map((addon) => (
                    <li key={addon.name} className="pz-custom-row">
                      <span>{addon.name}</span>
                      <b>
                        {currency}
                        {addon.price}
                      </b>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {activeCollection.deliveryNote && (
          <section className="hc-mp-cat-card pz-delivery-callout" aria-labelledby="delivery-rates-head">
            <div className="pz-delivery-head">
              <Info size={16} aria-hidden="true" />
              <h2 id="delivery-rates-head">{activeCollection.deliveryNote.heading}</h2>
            </div>
            <p className="pz-delivery-summary">{activeCollection.deliveryNote.summary}</p>
            {activeCollection.deliveryNote.items && (
              <ul className="pz-custom-list pz-delivery-list">
                {activeCollection.deliveryNote.items.map((row) => (
                  <li key={row.label} className="pz-custom-row">
                    <span>{row.label}</span>
                    <b>{row.prices}</b>
                  </li>
                ))}
              </ul>
            )}
          </section>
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
    </div>
  );
}
