'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cafeConfig } from '@/config/cafe.config';
import { getImageDimensions } from '@/lib/images';
import { PizzaWheelPlaceholder } from '@/components/brand/PizzaDoodles';
import { PillButton } from '@/components/ui/PillButton';
import './HighlightsCarousel.css';

const padIndex = (n: number) => String(n + 1).padStart(2, '0');

export function HighlightsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const prevOffsetsRef = useRef<Record<number, number>>({});
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const isFirstRenderRef = useRef(true);
  const dragStateRef = useRef({
    startX: 0,
    startY: 0,
    active: false,
    moved: false,
    verticalScroll: false,
  });

  const [activeIdx, setActiveIdx] = useState(0);

  const dishes = cafeConfig.highlights.dishes;
  const total = dishes.length;

  const layoutCards = useCallback(
    (immediate = false) => {
      const root = sectionRef.current;
      if (!root) return;
      const cards = root.querySelectorAll<HTMLElement>('.hc-mh-card');
      if (!cards.length) return;

      const stepX = cards[0].offsetWidth * 0.8;
      const visibleLimit = window.innerWidth < 700 ? 1 : 2;

      cards.forEach((card, idx) => {
        let offset = idx - activeRef.current;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const absOffset = Math.abs(offset);
        const props = {
          xPercent: -50,
          x: offset * stepX,
          y: absOffset * 16,
          scale: absOffset === 0 ? 1 : Math.max(0.7, 1 - absOffset * 0.14),
          rotation: offset * 3.5,
          opacity: absOffset === 0 ? 1 : absOffset > visibleLimit ? 0 : Math.max(0.28, 1 - absOffset * 0.34),
          zIndex: 20 - absOffset,
          pointerEvents: (absOffset > visibleLimit ? 'none' : 'auto') as 'none' | 'auto',
        };

        const wrappedAcross =
          prevOffsetsRef.current[idx] !== undefined &&
          Math.abs(offset - prevOffsetsRef.current[idx]) > 1.5;

        if (immediate || wrappedAcross || reducedMotionRef.current) {
          gsap.set(card, props);
        } else {
          gsap.to(card, { ...props, duration: 0.85, ease: 'power3.out', overwrite: 'auto' });
        }
        prevOffsetsRef.current[idx] = offset;

        const priceBadge = card.querySelector('.hc-mh-price');
        if (priceBadge) {
          if (immediate || reducedMotionRef.current) {
            gsap.set(priceBadge, { scale: absOffset === 0 ? 1 : 0, opacity: absOffset === 0 ? 1 : 0 });
          } else {
            gsap.to(priceBadge, {
              scale: absOffset === 0 ? 1 : 0,
              opacity: absOffset === 0 ? 1 : 0,
              rotation: absOffset === 0 ? 0 : -40,
              duration: absOffset === 0 ? 0.55 : 0.12,
              delay: absOffset === 0 ? 0.3 : 0,
              ease: absOffset === 0 ? 'back.out(2.5)' : 'power2.in',
              overwrite: 'auto',
            });
          }
        }
      });
    },
    [total]
  );

  const selectDish = useCallback(
    (target: number) => {
      const next = ((target % total) + total) % total;
      if (next === activeRef.current) return;

      const prev = activeRef.current;
      activeRef.current = next;
      setActiveIdx(next);
      layoutCards(false);

      const words = sectionRef.current?.querySelectorAll('.hc-mh-word');
      if (!words?.length) return;

      gsap.killTweensOf(words);

      if (reducedMotionRef.current) {
        words.forEach((word, idx) => {
          gsap.set(word, {
            opacity: idx === next ? 0.22 : 0,
            visibility: idx === next ? 'visible' : 'hidden',
            yPercent: idx === next ? 0 : -105,
          });
        });
      } else {
        words.forEach((word, idx) => {
          if (idx !== next && idx !== prev) {
            gsap.set(word, { opacity: 0, yPercent: -105, visibility: 'hidden' });
          }
        });
        gsap.set(words[next], { yPercent: 105, opacity: 0, visibility: 'hidden' });
        gsap.to(words[prev], {
          yPercent: -105,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.in',
          overwrite: true,
          onComplete: () => {
            gsap.set(words[prev], { visibility: 'hidden' });
          },
        });
        gsap.to(words[next], {
          yPercent: 0,
          opacity: 0.22,
          duration: 0.5,
          delay: 0.18,
          ease: 'power3.out',
          overwrite: true,
          onStart: () => {
            gsap.set(words[next], { visibility: 'visible' });
          },
        });
      }
    },
    [layoutCards, total]
  );

  useLayoutEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      layoutCards(true);
      gsap.set('.hc-mh-word', { yPercent: 105, opacity: 0, visibility: 'hidden' });
      const firstWord = sectionRef.current?.querySelectorAll('.hc-mh-word')[0];
      if (firstWord) gsap.set(firstWord, { yPercent: 0, opacity: 0.22, visibility: 'visible' });
      gsap.set('.hc-mh-fill', { scaleX: 1 / total });

      if (reducedMotionRef.current) return;

      gsap
        .timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 94%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-mh-head h2 i', { yPercent: 105, duration: 0.6, stagger: 0.08 })
        .from('.hc-mh-sub', { y: 16, opacity: 0, duration: 0.45, clearProps: 'transform,opacity' }, 0.1)
        .from('.hc-mh-stage', { y: 40, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, 0.14)
        .from('.hc-mh-ctrl, .hc-mh-cta', { y: 14, opacity: 0, duration: 0.45, stagger: 0.06, clearProps: 'transform,opacity' }, 0.24);

      gsap
        .timeline({
          scrollTrigger: { trigger: '.hc-mh-combos', start: 'top 95%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-mh-combos h3', { y: 16, opacity: 0, duration: 0.45, clearProps: 'transform,opacity' })
        .from(
          '.hc-mh-ticket',
          { y: 20, opacity: 0, rotation: 2.5, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)', clearProps: 'transform,opacity' },
          0.1
        );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          inViewRef.current = self.isActive;
        },
      });
    }, sectionRef);

    const onResize = () => layoutCards(true);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, [layoutCards, total]);

  useLayoutEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    if (reducedMotionRef.current) {
      gsap.set('.hc-mh-fill', { scaleX: (activeIdx + 1) / total });
      return;
    }
    const root = sectionRef.current;
    if (!root) return;

    const titleLine = root.querySelector('.hc-mh-name i');
    if (titleLine) {
      gsap.fromTo(titleLine, { yPercent: 105 }, { yPercent: 0, duration: 0.65, ease: 'power3.out' });
    }
    gsap.fromTo(
      root.querySelectorAll('.hc-mh-anim'),
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, delay: 0.08, ease: 'power3.out' }
    );
    gsap.to('.hc-mh-fill', { scaleX: (activeIdx + 1) / total, duration: 0.75, ease: 'power3.out' });
  }, [activeIdx, total]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (inViewRef.current && !pausedRef.current) {
        selectDish(activeRef.current + 1);
      }
    }, 4800);
    return () => clearInterval(timer);
  }, [selectDish]);

  const currentDish = dishes[activeIdx] ?? dishes[0];

  return (
    <section
      ref={sectionRef}
      id="highlights"
      className="hc-mh"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        pausedRef.current = false;
      }}
    >
      <header className="hc-mh-head">
        <h2>
          <span className="hc-mh-mask">
            <i>{cafeConfig.highlights.headingLine1}</i>
          </span>{' '}
          <span className="hc-mh-mask">
            <i>{cafeConfig.highlights.headingLine2}</i>
          </span>
        </h2>
        <p className="hc-mh-sub">{cafeConfig.highlights.subcopy}</p>
      </header>

      <div className="hc-mh-wrap">
        <div className="hc-mh-words" aria-hidden="true">
          {dishes.map((dish, idx) => (
            <span
              key={dish.slot}
              className={`hc-mh-word${idx === activeIdx ? ' is-active' : ''}`}
            >
              {dish.category}
            </span>
          ))}
        </div>

        <div
          className="hc-mh-stage"
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label="Signature dishes carousel. Use left and right arrow keys or drag."
          onPointerDown={(e) => {
            dragStateRef.current = {
              startX: e.clientX,
              startY: e.clientY,
              active: true,
              moved: false,
              verticalScroll: false,
            };
            e.currentTarget.classList.add('is-drag');
          }}
          onPointerMove={(e) => {
            if (!dragStateRef.current.active) return;
            const dx = Math.abs(e.clientX - dragStateRef.current.startX);
            const dy = Math.abs(e.clientY - dragStateRef.current.startY);
            if (dy > 10 && dy > dx) {
              dragStateRef.current.verticalScroll = true;
              dragStateRef.current.active = false;
              e.currentTarget.classList.remove('is-drag');
              return;
            }
            if (dx > 8) dragStateRef.current.moved = true;
          }}
          onPointerUp={(e) => {
            if (!dragStateRef.current.active || dragStateRef.current.verticalScroll) {
              dragStateRef.current.active = false;
              e.currentTarget.classList.remove('is-drag');
              return;
            }
            const delta = e.clientX - dragStateRef.current.startX;
            const dy = Math.abs(e.clientY - dragStateRef.current.startY);
            dragStateRef.current.active = false;
            e.currentTarget.classList.remove('is-drag');
            if (Math.abs(delta) > dy * 1.15) {
              if (delta < -42) selectDish(activeRef.current + 1);
              else if (delta > 42) selectDish(activeRef.current - 1);
            }
          }}
          onPointerCancel={(e) => {
            dragStateRef.current.active = false;
            e.currentTarget.classList.remove('is-drag');
          }}
          onPointerLeave={(e) => {
            dragStateRef.current.active = false;
            e.currentTarget.classList.remove('is-drag');
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              selectDish(activeRef.current + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              selectDish(activeRef.current - 1);
            }
          }}
        >
          {dishes.map((dish, idx) => (
            <div
              key={dish.slot}
              className="hc-mh-card"
              aria-hidden={idx !== activeIdx}
              onClick={() => {
                if (!dragStateRef.current.moved) selectDish(idx);
              }}
            >
              <div className="hc-mh-frame">
                <div className="hc-mh-ph">
                  <PizzaWheelPlaceholder />
                </div>
                <div className="hc-mh-pic">
                  {(() => {
                    const dims = getImageDimensions(dish.src);
                    return (
                      <img
                        className="hc-mh-img"
                        src={dish.src}
                        alt={dish.alt}
                        width={dims.width}
                        height={dims.height}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    );
                  })()}
                </div>
                <span className="hc-mh-num">{padIndex(idx)}</span>
              </div>
              <div className={`hc-mh-price${dish.price === null ? ' is-tag' : ''}`}>
                <span>
                  {dish.price !== null ? (
                    <>
                      {dish.priceSourceLabel && <small>{dish.priceSourceLabel}</small>}
                      {dish.badgeLabel ?? `${cafeConfig.menu.currencySymbol}${dish.price}`}
                    </>
                  ) : (
                    dish.badgeLabel ?? 'Pizzana'
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hc-mh-info" aria-live="polite">
        <span className="hc-mh-cat hc-mh-anim">
          <span
            className={`pz-diet-mark pz-diet-mark--${currentDish.dietary}`}
            aria-label={currentDish.dietary === 'veg' ? 'Vegetarian item' : 'Non-vegetarian item'}
          />
          <span>{currentDish.category}</span>
        </span>
        <h3 className="hc-mh-name">
          <span className="hc-mh-mask">
            <i>{currentDish.name}</i>
          </span>
        </h3>
        <p className="hc-mh-note hc-mh-anim">{currentDish.note}</p>
        {currentDish.addonNote && <span className="hc-mh-add hc-mh-anim">{currentDish.addonNote}</span>}
      </div>

      <div className="hc-mh-ctrl">
        <button
          type="button"
          className="hc-mh-arrow p"
          aria-label="Previous featured dish"
          onClick={() => selectDish(activeRef.current - 1)}
        >
          ←
        </button>
        <div className="hc-mh-prog">
          <span>{padIndex(activeIdx)}</span>
          <span className="hc-mh-bar" aria-hidden="true">
            <span className="hc-mh-fill" />
          </span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>
        <button
          type="button"
          className="hc-mh-arrow n"
          aria-label="Next featured dish"
          onClick={() => selectDish(activeRef.current + 1)}
        >
          →
        </button>
      </div>

      <div className="hc-mh-cta">
        <PillButton href="/menu" variant="solid" showArrow>
          {cafeConfig.highlights.ctaLabel}
        </PillButton>
        <PillButton href="/gallery" variant="ghost">
          Gallery ({cafeConfig.ambience.photos.length} photos)
        </PillButton>
      </div>

      <div className="hc-mh-combos">
        <h3>{cafeConfig.highlights.ticketsHeading}</h3>
        <div className="hc-mh-tickets">
          {cafeConfig.highlights.tickets.map((ticket) => (
            <div key={ticket.id} className="hc-mh-ticket">
              <div className="pz-ticket-left">
                <span
                  className={`pz-diet-mark pz-diet-mark--${ticket.dietary}`}
                  aria-label={ticket.dietary === 'veg' ? 'Vegetarian item' : 'Non-vegetarian item'}
                />
                <span>{ticket.title}</span>
              </div>
              <b>{ticket.priceLabel}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
