'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cafeConfig } from '@/config/cafe.config';
import { StoryStickerArt } from '@/components/brand/PizzaDoodles';
import { InteractiveTastingStage } from './InteractiveTastingStage';
import './StoryShowcase.css';

interface StoryShowcaseProps {
  asPageHero?: boolean;
}

const CHAPTER_DURATION_SEC = 6.5;

export function StoryShowcase({ asPageHero = false }: StoryShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statValues, setStatValues] = useState<number[]>(() =>
    cafeConfig.story.stats.map((s) => s.value)
  );

  const indexRef = useRef(0);
  const prevIndexRef = useRef<number | null>(null);
  const timerTweenRef = useRef<gsap.core.Tween | null>(null);
  const hoveredRef = useRef(false);
  const visibleRef = useRef(false);
  const firstRenderRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const chapters = cafeConfig.story.chapters;
  const total = chapters.length;
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const animateSticker = useCallback((idx: number) => {
    const root = sectionRef.current;
    if (!root) return;
    const arts = root.querySelectorAll<HTMLElement>('.hc-os-art');
    const target = arts[idx];
    if (!target) return;

    if (reducedMotionRef.current) {
      gsap.set(target, { opacity: 1, scale: 1, rotation: 0 });
      return;
    }

    gsap.fromTo(
      target,
      { opacity: 0, scale: 0.62, rotation: -12, transformOrigin: '50% 55%' },
      { opacity: 1, scale: 1, rotation: 0, duration: 0.55, ease: 'back.out(1.8)', overwrite: true }
    );
  }, []);

  const selectChapter = useCallback(
    (nextIdx: number) => {
      const wrapped = ((nextIdx % total) + total) % total;
      indexRef.current = wrapped;
      setActiveIndex(wrapped);
    },
    [total]
  );

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set('.hc-os-art', { opacity: 0 });

      ScrollTrigger.create({
        trigger: root,
        start: 'top 85%',
        end: 'bottom 15%',
        onToggle: (self) => {
          visibleRef.current = self.isActive;
          if (timerTweenRef.current) {
            if (self.isActive && !hoveredRef.current) {
              timerTweenRef.current.resume();
            } else {
              timerTweenRef.current.pause();
            }
          }
        },
      });

      if (reducedMotionRef.current) {
        gsap.set('.hc-st-sticker', { scale: 1 });
        animateSticker(0);
        return;
      }

      gsap.set('.hc-st-sticker', { scale: 0 });

      const scribble = root.querySelector<SVGGeometryElement>('.hc-st-scribble path');
      if (scribble) {
        scribble.setAttribute('pathLength', '1');
        gsap.set(scribble, { strokeDasharray: 1, strokeDashoffset: 1 });
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 94%', once: true },
        defaults: { ease: 'power3.out' },
      });

      tl.from('.hc-st-mask > i', { yPercent: 108, duration: 0.6, stagger: 0.08 });
      if (scribble) {
        tl.to(scribble, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' }, 0.12);
      }
      tl.from('.hc-st-tab', { y: 14, opacity: 0, duration: 0.4, stagger: 0.05, clearProps: 'transform,opacity' }, 0.12)
        .from('.hc-st-panel > *', { y: 14, opacity: 0, duration: 0.45, stagger: 0.05, clearProps: 'transform,opacity' }, 0.18)
        .from('.hc-st-stat', { y: 12, opacity: 0, duration: 0.4, stagger: 0.05, clearProps: 'transform,opacity' }, 0.24)
        .from(
          '.hc-st-arch',
          { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.85, clearProps: 'clipPath' },
          0.08
        )
        .from('.hc-st-arch-line', { opacity: 0, x: -12, y: -12, duration: 0.6, clearProps: 'transform,opacity' }, 0.2)
        .to('.hc-st-sticker', { scale: 1, duration: 0.65, ease: 'back.out(2)' }, 0.35)
        .add(() => animateSticker(0), 0.4)
        .from('.hc-st-count', { scale: 0, rotation: -20, duration: 0.45, ease: 'back.out(2)' }, 0.45);

      cafeConfig.story.stats.forEach((stat, idx) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 1.0,
          ease: 'power2.out',
          delay: 0.15,
          scrollTrigger: { trigger: root, start: 'top 94%', once: true },
          onUpdate: () => {
            setStatValues((prev) => {
              const next = [...prev];
              next[idx] = Math.round(obj.val);
              return next;
            });
          },
        });
      });

      const moveStageX = gsap.quickTo('.hc-st-stage-inner', 'x', { duration: 0.8, ease: 'power3.out' });
      const moveStageY = gsap.quickTo('.hc-st-stage-inner', 'y', { duration: 0.8, ease: 'power3.out' });
      const moveStickerX = gsap.quickTo('.hc-st-sticker', 'x', { duration: 0.9, ease: 'power3.out' });
      const moveStickerY = gsap.quickTo('.hc-st-sticker', 'y', { duration: 0.9, ease: 'power3.out' });

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const rect = root.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        moveStageX(nx * -12);
        moveStageY(ny * -12);
        moveStickerX(nx * 20);
        moveStickerY(ny * 20);
      };

      root.addEventListener('pointermove', onPointerMove);
      return () => root.removeEventListener('pointermove', onPointerMove);
    }, root);

    return () => ctx.revert();
  }, [animateSticker]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    if (!firstRenderRef.current) {
      if (prevIndexRef.current !== null && prevIndexRef.current !== activeIndex) {
        const oldArt = root.querySelectorAll('.hc-os-art')[prevIndexRef.current];
        if (oldArt) {
          gsap.to(oldArt, {
            opacity: 0,
            scale: 0.6,
            rotation: -18,
            duration: reducedMotionRef.current ? 0 : 0.28,
            ease: 'power2.in',
          });
        }
      }
      animateSticker(activeIndex);

      if (!reducedMotionRef.current) {
        const titleEl = root.querySelector('.hc-st-chap-title i');
        if (titleEl) {
          gsap.fromTo(
            titleEl,
            { yPercent: 105 },
            { yPercent: 0, duration: 0.7, ease: 'power3.out' }
          );
        }
        gsap.fromTo(
          root.querySelectorAll('.hc-st-chap-body, .hc-st-tag'),
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.08, ease: 'power3.out' }
        );
        gsap.fromTo(
          root.querySelector('.hc-st-sticker'),
          { rotation: 0 },
          { rotation: 6, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.inOut' }
        );
      }
    } else {
      firstRenderRef.current = false;
    }

    prevIndexRef.current = activeIndex;

    if (timerTweenRef.current) timerTweenRef.current.kill();
    const bars = root.querySelectorAll<HTMLElement>('.hc-st-prog');
    gsap.set(bars, { scaleX: 0 });
    const activeBar = bars[activeIndex];
    if (activeBar && !reducedMotionRef.current) {
      timerTweenRef.current = gsap.fromTo(
        activeBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: CHAPTER_DURATION_SEC,
          ease: 'none',
          paused: !visibleRef.current || hoveredRef.current,
          onComplete: () => selectChapter(indexRef.current + 1),
        }
      );
    }

    return () => {
      if (timerTweenRef.current) timerTweenRef.current.kill();
    };
  }, [activeIndex, animateSticker, selectChapter]);

  const pauseProgress = () => {
    hoveredRef.current = true;
    timerTweenRef.current?.pause();
  };

  const resumeProgress = () => {
    hoveredRef.current = false;
    if (visibleRef.current) timerTweenRef.current?.resume();
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`hc-st ${asPageHero ? 'hc-st-standalone' : ''}`}
      aria-labelledby="hc-st-heading"
      onMouseEnter={pauseProgress}
      onMouseLeave={resumeProgress}
      onFocus={pauseProgress}
      onBlur={resumeProgress}
    >
      <div className="hc-st-grid">
        <div className="hc-st-copy">
          <span className="hc-st-kicker">PIZZANA · SECTOR 7 KHARGHAR</span>
          {asPageHero ? (
            <h1 id="hc-st-heading">
              <span className="hc-st-mask">
                <i>{cafeConfig.story.heading}</i>
              </span>
            </h1>
          ) : (
            <h2 id="hc-st-heading">
              <span className="hc-st-mask">
                <i>{cafeConfig.story.heading}</i>
              </span>
            </h2>
          )}

          <svg className="hc-st-scribble" viewBox="0 0 220 18" aria-hidden="true">
            <path d="M3 12 C46 2, 86 18, 128 8 C164 1, 194 14, 217 6" />
          </svg>

          <div className="hc-st-tabs" role="tablist" aria-label="Pizzana experience highlights">
            {chapters.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="hc-st-panel"
                  id={`hc-st-tab-${chapter.id}`}
                  className={`hc-st-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => selectChapter(idx)}
                >
                  <span>{chapter.tabLabel}</span>
                  <span className="hc-st-prog" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div
            id="hc-st-panel"
            role="tabpanel"
            aria-labelledby={`hc-st-tab-${activeChapter.id}`}
            className="hc-st-panel"
          >
            {asPageHero ? (
              <h2 className="hc-st-chap-title">
                <span className="hc-st-mask">
                  <i>{activeChapter.headline}</i>
                </span>
              </h2>
            ) : (
              <h3 className="hc-st-chap-title">
                <span className="hc-st-mask">
                  <i>{activeChapter.headline}</i>
                </span>
              </h3>
            )}
            <p className="hc-st-chap-body">{activeChapter.body}</p>
            <span className="hc-st-tag">{activeChapter.tag}</span>
          </div>

          <div className="hc-st-stats" aria-label="Verified outlet quick facts">
            {cafeConfig.story.stats.map((stat, idx) => (
              <div key={stat.label} className="hc-st-stat">
                <b>
                  {stat.prefix ?? ''}
                  {statValues[idx] ?? stat.value}
                  {stat.suffix ?? ''}
                </b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hc-st-stage">
          <div className="hc-st-stage-box">
            <div className="hc-st-arch-line" aria-hidden="true" />
            <div className="hc-st-arch">
              <div className="hc-st-stage-inner">
                <InteractiveTastingStage
                  activeChapter={activeChapter}
                  hint={cafeConfig.story.stageHint}
                />
              </div>
            </div>

            <button
              type="button"
              className="hc-st-sticker"
              onClick={() => selectChapter(activeIndex + 1)}
              aria-label="Advance to next Pizzana highlight"
            >
              {chapters.map((chap, i) => (
                <StoryStickerArt
                  key={chap.id}
                  kind={chap.illustration}
                  active={i === activeIndex}
                />
              ))}
            </button>

            <span className="hc-st-count" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
