'use client';

import React, { useCallback, useState } from 'react';
import { OpeningCurtain } from '@/components/brand/OpeningCurtain';
import { HeroSection } from '@/components/sections/HeroSection';

export function HomeHeroWithSplash() {
  const [heroReady, setHeroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <>
      <OpeningCurtain onRevealStart={handleRevealStart} />
      <HeroSection isReady={heroReady} />
    </>
  );
}
