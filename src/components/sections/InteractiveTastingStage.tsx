'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { StoryChapter } from '@/config/types';
import { getImageDimensions } from '@/lib/images';
import './InteractiveTastingStage.css';

interface InteractiveTastingStageProps {
  activeChapter: StoryChapter;
  hint: string;
}

const CHAPTER_MEDIA: Record<StoryChapter['id'], { src: string; alt: string }> = {
  crust: {
    src: '/images/pizzana_plain_cheese.webp',
    alt: 'Pizzana Plain Cheese Pizza baked golden with seasoned herbs',
  },
  crustwich: {
    src: '/images/pizzana_crust_bites.webp',
    alt: 'Pizzana oven-toasted mini crust bites with peppers, red onions, and herbs',
  },
  kitchen: {
    src: '/images/pizzana_chicken_tikka_board.webp',
    alt: 'Pizzana Chicken Tikka Pizza with red onion rings and coriander',
  },
  latehours: {
    src: '/images/pizzana_full_feast_overhead.webp',
    alt: 'Pizzana Sector 7 table spread ready for group hangouts',
  },
};

export function InteractiveTastingStage({
  activeChapter,
}: InteractiveTastingStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({
    active: false,
    horizontalLocked: false,
    startX: 0,
    startY: 0,
    lastX: 0,
  });
  const rotRef = useRef({ ry: 0, targetRy: 0 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const tick = () => {
      const r = rotRef.current;
      if (!pointerRef.current.active) {
        r.targetRy *= 0.94;
      }
      r.ry += (r.targetRy - r.ry) * 0.14;

      const shiftX = Math.max(-18, Math.min(18, r.ry * 0.45));
      stage.style.setProperty('--stage-shift-x', `${shiftX.toFixed(2)}px`);
      stage.style.setProperty('--stage-ry', `${(r.ry * 0.15).toFixed(2)}deg`);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const media = CHAPTER_MEDIA[activeChapter.id] ?? CHAPTER_MEDIA.crust;

  return (
    <div
      ref={stageRef}
      className={`hc-tstage ${dragging ? 'is-dragging' : ''}`}
      role="region"
      aria-label={`Featured highlight photo: ${media.alt}`}
      onPointerDown={(e) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        pointerRef.current = {
          active: true,
          horizontalLocked: e.pointerType === 'mouse',
          startX: e.clientX,
          startY: e.clientY,
          lastX: e.clientX,
        };
        if (e.pointerType === 'mouse') {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }
      }}
      onPointerMove={(e) => {
        const p = pointerRef.current;
        if (!p.active) return;

        if (!p.horizontalLocked) {
          const totalDx = Math.abs(e.clientX - p.startX);
          const totalDy = Math.abs(e.clientY - p.startY);
          if (totalDy > 8 && totalDy > totalDx) {
            p.active = false;
            return;
          }
          if (totalDx > 10 && totalDx > totalDy * 1.2) {
            p.horizontalLocked = true;
            setDragging(true);
          } else {
            return;
          }
        }

        const dx = e.clientX - p.lastX;
        p.lastX = e.clientX;
        rotRef.current.targetRy = Math.max(-28, Math.min(28, rotRef.current.targetRy + dx * 0.35));
      }}
      onPointerUp={(e) => {
        pointerRef.current.active = false;
        pointerRef.current.horizontalLocked = false;
        setDragging(false);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        pointerRef.current.active = false;
        pointerRef.current.horizontalLocked = false;
        setDragging(false);
      }}
    >
      <div className="hc-tstage-fullbleed">
        {(() => {
          const dims = getImageDimensions(media.src);
          return (
            <img
              key={activeChapter.id}
              src={media.src}
              alt={media.alt}
              width={dims.width}
              height={dims.height}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          );
        })()}
      </div>
    </div>
  );
}
