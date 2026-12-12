import React from 'react';

interface DoodleProps {
  className?: string;
  size?: number;
}

/**
 * Hand-inked wood-oven pizza wheel emblem used as subtle texture behind loading frames.
 */
export function PizzaWheelPlaceholder({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="42" cy="42" r="36" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="42" cy="42" r="29" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3.5 3.5" />
      <circle cx="42" cy="42" r="21" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
      <path d="M42 13V71M13 42H71" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.6" />
      <path d="M21.5 21.5L62.5 62.5M62.5 21.5L21.5 62.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.4" />
      <circle cx="42" cy="42" r="4.5" fill="var(--brand-yellow, #FFC928)" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="30" cy="27" r="2.1" fill="currentColor" fillOpacity="0.55" />
      <circle cx="55" cy="31" r="2.3" fill="currentColor" fillOpacity="0.55" />
      <circle cx="32" cy="54" r="2" fill="currentColor" fillOpacity="0.55" />
      <circle cx="54" cy="53" r="2.2" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Artisanal pizza slice doodle with puffed cornicione rim, drip cheese fold,
 * tomato discs, olive ring, and basil sprig.
 */
export function PizzaSliceDoodle({ className = '', size = 48 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M11 22C24 12 41 12 54 22L32 56L11 22Z"
        fill="#FFC928"
        fillOpacity="0.32"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 22C24 11.5 41 11.5 54.5 22C56.2 20.4 55.8 17.6 53.5 16.4C40 8 25 8 11.5 16.4C9.2 17.6 8.8 20.4 10.5 22Z"
        fill="#FFC928"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M17.5 24.8C27 21 37 21 46.5 24.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
      <circle cx="29" cy="30" r="3.6" fill="#C63226" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="37.5" cy="38.5" r="2.8" fill="#C63226" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="24" cy="39" r="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M34 27C35 24.5 38 24 39.5 25.8C40.2 28.2 36.8 29 34 27Z"
        fill="#36583B"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="17.5" r="1.15" fill="currentColor" />
      <circle cx="33" cy="14.5" r="1.2" fill="currentColor" />
      <circle cx="44" cy="17.5" r="1.15" fill="currentColor" />
    </svg>
  );
}

/**
 * Heirloom ribbed tomato with sculpted 5-sepal calyx crown.
 */
export function TomatoDoodle({ className = '', size = 40 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 54C47 54 54 44.5 54 34.5C54 24.5 46.5 19.5 32 22C17.5 19.5 10 24.5 10 34.5C10 44.5 17 54 32 54Z"
        fill="#C63226"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 22.5C27.5 18 21 18.5 19 22.5M32 22.5C36.5 18 43 18.5 45 22.5M32 22.5C32 16 32.5 12 34.5 9.5M32 22.5L26 26.5M32 22.5L38 26.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 32.5C16.5 37.5 18.2 42 22 45"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Paired botanical basil sprig with crisp lateral leaf venation.
 */
export function BasilDoodle({ className = '', size = 42 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M31 54C31 38 35 23 49 12"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M32 38C21 41 12 33 13 21C24 19 33 27 32 38Z"
        fill="#36583B"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M35 30C35 19 43 10 54 11C53 23 45 31 35 30Z"
        fill="#36583B"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 25L29 35M23 33L22 27M41 25L49 16M44 21H49"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Brass-rivet wooden pizza wheel cutter with chamfered guard bolster.
 */
export function PizzaCutterDoodle({ className = '', size = 46 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="23"
        cy="23"
        r="14.5"
        fill="#FFC928"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="2.3"
      />
      <circle cx="23" cy="23" r="9.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2.5 2.5" />
      <circle cx="23" cy="23" r="3" fill="currentColor" />
      <path
        d="M27.5 27.5L36.5 36.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M34.5 38.5L38.5 34.5L53.5 47.5C55.4 49.3 55.4 52.3 53.5 54.1C51.6 55.9 48.6 55.9 46.7 54L34.5 38.5Z"
        fill="#FFF5DF"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="48.5" cy="49.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Sliced cremini mushroom showing flared bell cap and underside gill contours.
 */
export function MushroomDoodle({ className = '', size = 40 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 31C12 18.5 21 11.5 32 11.5C43 11.5 52 18.5 52 31C52 34 48.8 35.5 45 35.5H19C15.2 35.5 12 34 12 31Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 35.5V47.5C25.5 50.8 28.4 53 32 53C35.6 53 38.5 50.8 38.5 47.5V35.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M18.5 35.5L21 31M26.5 35.5L27.5 31M37.5 35.5L36.5 31M45.5 35.5L43 31" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M22 18.5C25 16.8 28.5 16 32 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65" />
    </svg>
  );
}

/**
 * Isometric folded artisan takeaway pizza box with front tuck lip and stamp seal.
 */
export function PizzaBoxDoodle({ className = '', size = 46 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 27L32 15L55 27L32 39L9 27Z"
        fill="#FFC928"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9 27V38L32 50L55 38V27"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M32 39V50" stroke="currentColor" strokeWidth="2.1" />
      <circle cx="32" cy="27" r="4.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M29.8 28.8L32 24.5L34.2 28.8Z" fill="currentColor" />
      <path d="M27.5 42.8L30 44.1M36.5 42.8L34 44.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Editorial woodcut 4-point sparkle with companion offset twinkle.
 */
export function SparkStarDoodle({ className = '', size = 32 }: DoodleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M23 5C24.5 16.5 29.5 21.5 41 23C29.5 24.5 24.5 29.5 23 41C21.5 29.5 16.5 24.5 5 23C16.5 21.5 21.5 16.5 23 5Z"
        fill="#FFC928"
        fillOpacity="0.32"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M39 7C39.6 10.5 41.2 12.1 44.5 12.7C41.2 13.3 39.6 14.9 39 18.4C38.4 14.9 36.8 13.3 33.5 12.7C36.8 12.1 38.4 10.5 39 7Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-inked directional sketch arrow with double sweep barb.
 */
export function SketchArrowDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="56"
      height="32"
      viewBox="0 0 56 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 21C16 11.5 32 10.5 47 16.5M47 16.5L39.5 9.5M47 16.5L38 22.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Custom illustrated chapter medallions rendered inside StoryShowcase's rotating badge.
 * Preserves `.ic` classes for GSAP pathLength line-draw animations and `.fl` for fills.
 */
const STORY_STICKER_SRC: Record<'pizza' | 'box' | 'basil' | 'oven', string> = {
  pizza: '/images/brand/sticker-pizza.webp',
  box: '/images/brand/sticker-sandwich.webp',
  basil: '/images/brand/sticker-salad.webp',
  oven: '/images/brand/sticker-oven.webp',
};

/**
 * Illustrated gourmet emblem badges rendered inside StoryShowcase's rotating sticker.
 * Uses transparent woodcut-and-gouache WebP artwork inside `.hc-os-art` for instant
 * visual richness across chapters.
 */
export function StoryStickerArt({
  kind,
  active = false,
  className = '',
}: {
  kind: 'pizza' | 'box' | 'basil' | 'oven';
  active?: boolean;
  className?: string;
}) {
  return (
    <img
      src={STORY_STICKER_SRC[kind]}
      alt=""
      aria-hidden="true"
      width={120}
      height={120}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`hc-os-art ${active ? 'is-active' : ''} ${className}`.trim()}
      style={{ objectFit: 'contain' }}
    />
  );
}

const MENU_CATEGORY_BADGE_SRC: Record<string, string> = {
  'pizza-veg': '/images/brand/sticker-pizza.webp',
  'pizza-nonveg': '/images/brand/sticker-nonveg-pizza.webp',
  sandwich: '/images/brand/sticker-sandwich.webp',
  salad: '/images/brand/sticker-salad.webp',
  dessert: '/images/brand/sticker-dessert.webp',
};

function CategoryCustomBadgeSvg({ icon }: { icon: string }) {
  if (icon === 'pasta') {
    return (
      <svg viewBox="0 0 46 46" className="hc-mp-mc-img" fill="none" aria-hidden="true">
        <circle cx="23" cy="23" r="21" fill="#FFC928" stroke="#191919" strokeWidth="2" />
        <path
          d="M11 24C11 30.6 16.4 35 23 35C29.6 35 35 30.6 35 24H11Z"
          fill="#FFF5DF"
          stroke="#191919"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M14 21C16 17.5 19.5 17.5 21.5 21M20.5 21C22.5 17 26.5 17 28.5 21M27 21C28.5 18 31 18 32.5 21"
          stroke="#191919"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M18 14L27 11M20 16.5L29 13.5" stroke="#191919" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'appetizer') {
    return (
      <svg viewBox="0 0 46 46" className="hc-mp-mc-img" fill="none" aria-hidden="true">
        <circle cx="23" cy="23" r="21" fill="#FFC928" stroke="#191919" strokeWidth="2" />
        <rect x="11" y="18" width="24" height="12" rx="4" fill="#FFF5DF" stroke="#191919" strokeWidth="2" />
        <path d="M17 18V30M23 18V30M29 18V30" stroke="#191919" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M15 14C15.5 12 17 12 17.5 14M22 13C22.5 11 24 11 24.5 13M28.5 14C29 12 30.5 12 31 14" stroke="#191919" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'refresher') {
    return (
      <svg viewBox="0 0 46 46" className="hc-mp-mc-img" fill="none" aria-hidden="true">
        <circle cx="23" cy="23" r="21" fill="#FFC928" stroke="#191919" strokeWidth="2" />
        <path
          d="M16 17H30L28 34H18L16 17Z"
          fill="#FFF5DF"
          stroke="#191919"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M25 17L28.5 10.5H32" stroke="#191919" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="25" r="2.2" fill="#FFC928" stroke="#191919" strokeWidth="1.4" />
        <circle cx="25.5" cy="29.5" r="1.5" fill="#191919" />
      </svg>
    );
  }
  return null;
}

/**
 * Hand-illustrated category badge medallions rendered on /menu headers.
 */
export function MenuCategoryBadgeIcon({ icon }: { icon: string }) {
  const custom = CategoryCustomBadgeSvg({ icon });
  if (custom) return custom;

  const src = MENU_CATEGORY_BADGE_SRC[icon] ?? MENU_CATEGORY_BADGE_SRC.dessert;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={46}
      height={46}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="hc-mp-mc-img"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
      }}
    />
  );
}
