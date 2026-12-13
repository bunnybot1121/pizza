'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cafeConfig } from '@/config/cafe.config';
import { getImageDimensions } from '@/lib/images';
import './CoffeeMarquee.css';

export function CoffeeMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const beltRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const slides = cafeConfig.showcase.items;

  useLayoutEffect(() => {
    const belt = beltRef.current;
    const track = trackRef.current;
    const cursor = cursorRef.current;
    const sec = sectionRef.current;
    if (!belt || !track || !sec) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    gsap.registerPlugin(ScrollTrigger);

    let x = 0;
    let baseSpeed = prefersReduced ? 0 : -46;
    let currentSpeed = baseSpeed;
    let halfWidth = track.scrollWidth / 2;
    let dragging = false;
    let pointerActive = false;
    let horizontalLocked = false;
    let activeInView = true;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTs = 0;
    let dragTilt = 0;

    gsap.set(track, { force3D: true });
    const setTrackX = gsap.quickSetter(track, 'x', 'px');
    const setCursorX = cursor ? gsap.quickSetter(cursor, 'x', 'px') : null;
    const setCursorY = cursor ? gsap.quickSetter(cursor, 'y', 'px') : null;

    const updateHalfWidth = () => {
      const sets = track.querySelectorAll<HTMLElement>('.hc-cm-set');
      if (sets.length >= 2) {
        halfWidth = sets[1].offsetLeft - sets[0].offsetLeft || sets[0].offsetWidth;
      } else {
        halfWidth = Math.max(1, track.scrollWidth / 2);
      }
    };
    updateHalfWidth();
    const ro = new ResizeObserver(updateHalfWidth);
    const firstSet = track.querySelector('.hc-cm-set');
    if (firstSet) ro.observe(firstSet);

    const onTick = (_time: number, deltaMs: number) => {
      if (!activeInView || !halfWidth) return;
      const dt = Math.min(deltaMs, 50) / 1000;
      if (!dragging) {
        currentSpeed += (baseSpeed - currentSpeed) * Math.min(1, dt * 4);
        x += currentSpeed * dt;
      }
      x = gsap.utils.wrap(-halfWidth, 0, x);
      setTrackX(x);

      const targetTilt = gsap.utils.clamp(-8, 8, -currentSpeed * 0.012);
      dragTilt += (targetTilt - dragTilt) * Math.min(1, dt * 6);
      belt.style.setProperty('--drag-tilt', `${dragTilt.toFixed(2)}deg`);
    };

    if (!prefersReduced) {
      gsap.ticker.add(onTick);
    }

    const onDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      pointerActive = true;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastTs = e.timeStamp;
      if (e.pointerType === 'mouse') {
        dragging = true;
        horizontalLocked = true;
        belt.classList.add('is-grab');
        belt.setPointerCapture(e.pointerId);
        if (cursor) gsap.to(cursor, { scale: 0.8, duration: 0.25, ease: 'power3.out' });
      } else {
        dragging = false;
        horizontalLocked = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (setCursorX && setCursorY && e.pointerType === 'mouse') {
        const rect = belt.getBoundingClientRect();
        setCursorX(e.clientX - rect.left);
        setCursorY(e.clientY - rect.top);
      }
      if (!pointerActive) return;

      if (!horizontalLocked) {
        const totalDx = Math.abs(e.clientX - startX);
        const totalDy = Math.abs(e.clientY - startY);
        if (totalDy > 8 && totalDy > totalDx) {
          pointerActive = false;
          return;
        }
        if (totalDx > 10 && totalDx > totalDy * 1.25) {
          horizontalLocked = true;
          dragging = true;
          lastX = e.clientX;
          lastTs = e.timeStamp;
          belt.classList.add('is-grab');
        } else {
          return;
        }
      }

      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dt = Math.max(1, e.timeStamp - lastTs) / 1000;
      lastX = e.clientX;
      lastTs = e.timeStamp;
      x += dx;
      currentSpeed = gsap.utils.clamp(-2400, 2400, (dx / dt) * 0.5 + currentSpeed * 0.5);
    };

    const onUp = (e: PointerEvent) => {
      pointerActive = false;
      horizontalLocked = false;
      if (!dragging) return;
      dragging = false;
      belt.classList.remove('is-grab');
      if (belt.hasPointerCapture(e.pointerId)) belt.releasePointerCapture(e.pointerId);
      if (cursor) gsap.to(cursor, { scale: 1, duration: 0.25, ease: 'power3.out' });
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        baseSpeed = 0;
        if (cursor) gsap.to(cursor, { scale: 1, duration: 0.28, ease: 'back.out(2)' });
      }
    };

    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        baseSpeed = prefersReduced ? 0 : -46;
        if (cursor) gsap.to(cursor, { scale: 0, duration: 0.22, ease: 'power2.in' });
      }
    };

    belt.addEventListener('pointerdown', onDown);
    belt.addEventListener('pointermove', onMove);
    belt.addEventListener('pointerup', onUp);
    belt.addEventListener('pointercancel', onUp);
    belt.addEventListener('pointerenter', onEnter);
    belt.addEventListener('pointerleave', onLeave);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          activeInView = self.isActive;
        },
      });

      if (prefersReduced) return;

      gsap
        .timeline({
          scrollTrigger: { trigger: sec, start: 'top 94%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('.hc-cm-head h2 i', { yPercent: 108, duration: 0.6, stagger: 0.08 })
        .from('.hc-cm-sub', { y: 14, opacity: 0, duration: 0.45, clearProps: 'transform,opacity' }, 0.1)
        .from(
          '.hc-cm-set:first-child .hc-cm-card',
          { y: 36, opacity: 0, duration: 0.55, stagger: 0.05, clearProps: 'transform,opacity' },
          0.14
        );
    }, sec);

    return () => {
      ro.disconnect();
      gsap.ticker.remove(onTick);
      belt.removeEventListener('pointerdown', onDown);
      belt.removeEventListener('pointermove', onMove);
      belt.removeEventListener('pointerup', onUp);
      belt.removeEventListener('pointercancel', onUp);
      belt.removeEventListener('pointerenter', onEnter);
      belt.removeEventListener('pointerleave', onLeave);
      ctx.revert();
    };
  }, []);

  const renderSlide = (
    item: (typeof slides)[number],
    idx: number,
    keySuffix: string
  ) => {
    const silhouette = idx % 2 === 0 ? 'arch' : 'bowl';
    if (item.type === 'quote') {
      return (
        <article
          key={`${item.id}-${keySuffix}`}
          className={`hc-cm-card hc-cm-quote-card is-${silhouette}`}
        >
          <span className="hc-cm-quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <p className="hc-cm-quote-text">{item.quote}</p>
          <img
            src="/images/brand/sticker-pizza.webp"
            alt=""
            aria-hidden="true"
            width={50}
            height={50}
            loading="lazy"
            decoding="async"
            style={{ width: '50px', height: '50px', objectFit: 'contain' }}
          />
        </article>
      );
    }

    const src = item.src ?? '';
    const dims = getImageDimensions(src);
    const isPrimarySet = keySuffix === 'a';
    return (
      <figure
        key={`${item.id}-${keySuffix}`}
        className={`hc-cm-card hc-cm-photo-card is-${silhouette}`}
      >
        <img
          src={src}
          alt={isPrimarySet ? item.alt ?? '' : ''}
          aria-hidden={!isPrimarySet ? true : undefined}
          width={dims.width}
          height={dims.height}
          loading={isPrimarySet && idx < 5 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </figure>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="hc-cm"
      aria-labelledby="hc-cm-heading"
    >
      <div className="hc-cm-head">
        <h2 id="hc-cm-heading">
          <span className="hc-cm-mask">
            <i>{cafeConfig.showcase.headingLine1}</i>
          </span>{' '}
          <span className="hc-cm-mask">
            <i>{cafeConfig.showcase.headingLine2}</i>
          </span>
        </h2>
        <p className="hc-cm-sub">{cafeConfig.showcase.subcopy}</p>
      </div>

      <div
        ref={beltRef}
        className="hc-cm-belt"
        role="region"
        aria-label="Draggable Pizzana food experience carousel"
      >
        <div ref={trackRef} className="hc-cm-track">
          <div className="hc-cm-set">
            {slides.map((item, idx) => renderSlide(item, idx, 'a'))}
          </div>
          <div className="hc-cm-set" aria-hidden="true">
            {slides.map((item, idx) => renderSlide(item, idx, 'b'))}
          </div>
        </div>
        <div ref={cursorRef} className="hc-cm-cursor" aria-hidden="true">
          Drag
        </div>
      </div>
    </section>
  );
}
