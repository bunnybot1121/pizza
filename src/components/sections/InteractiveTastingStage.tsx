'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { StoryChapter } from '@/config/types';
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
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const rotRef = useRef({ ry: 0, targetRy: 0, scale: 1 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const tick = () => {
      const r = rotRef.current;
      if (!draggingRef.current && !prefersReduced) {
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
        draggingRef.current = true;
        lastXRef.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        rotRef.current.targetRy = Math.max(-28, Math.min(28, rotRef.current.targetRy + dx * 0.35));
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        setDragging(false);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
        setDragging(false);
      }}
    >
      <div className="hc-tstage-fullbleed">
        <img
          key={activeChapter.id}
          src={media.src}
          alt={media.alt}
          draggable={false}
        />
      </div>
    </div>
  );
}
