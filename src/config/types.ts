export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  tag: string;
  isPlaceholder?: boolean;
}

export interface HeroFeatureItem {
  id: string;
  lines: [string, string];
  icon: 'slice' | 'sandwich' | 'salad' | 'delivery';
}

export interface HighlightDish {
  slot: number;
  name: string;
  category: string;
  price: number | null;
  priceSourceLabel?: string;
  badgeLabel?: string;
  dietary: 'veg' | 'non-veg';
  addonNote?: string;
  note: string;
  src: string;
  alt: string;
  isPlaceholder?: boolean;
}

export interface PriceHighlightTicket {
  id: string;
  title: string;
  priceLabel: string;
  dietary: 'veg' | 'non-veg';
}

export interface StoryChapter {
  id: 'crust' | 'crustwich' | 'kitchen' | 'latehours';
  tabLabel: string;
  headline: string;
  body: string;
  tag: string;
  illustration: 'pizza' | 'box' | 'basil' | 'oven';
}

export interface StatCounter {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ShowcaseSlide {
  id: string;
  type: 'image' | 'quote';
  src?: string;
  alt?: string;
  quote?: string;
}

export interface VenueHighlightItem {
  id: string;
  badge: string;
  title: string;
  detail: string;
  sourceLabel: string;
}

export interface DaySchedule {
  day: string;
  /** Minutes since midnight (e.g. 780 = 1:00 pm). Null means closed. */
  open: number | null;
  /** Minutes since midnight (e.g. 1425 = 11:45 pm; >1440 crosses midnight). */
  close: number | null;
}

export interface MenuVariant {
  label: string;
  price: number;
  dietary?: 'veg' | 'non-veg';
}

export interface MenuItem {
  name: string;
  price: number | null;
  priceNote?: string;
  description?: string;
  dietary: 'veg' | 'non-veg' | 'both';
  badge?: 'spicy' | 'chef' | 'special';
  featured?: boolean;
  variants?: MenuVariant[];
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  icon:
    | 'pizza-veg'
    | 'pizza-nonveg'
    | 'pasta'
    | 'appetizer'
    | 'sandwich'
    | 'salad'
    | 'refresher'
    | 'dessert';
  spotlight?: {
    title: string;
    description: string;
  };
  badgeImage?: string;
  items: MenuItem[];
}

export interface MenuCrustOption {
  name: string;
  note?: string;
  addonPrice?: number;
}

export interface MenuAddonOption {
  name: string;
  price: number;
}

export interface MenuCollection {
  id: string;
  label: string;
  headline: string;
  subcopy: string;
  crusts?: MenuCrustOption[];
  addons?: MenuAddonOption[];
  deliveryNote?: {
    heading: string;
    summary: string;
    items?: { label: string; prices: string }[];
  };
  categories: MenuCategory[];
  footnote: string;
}

export interface AmbiencePhoto {
  slot: number;
  caption: string;
  src: string;
  shape: 'arch' | 'circle' | 'bowl' | 'round';
  colSpan: number;
  marginTop: string;
  rotateDeg: number;
  aspectRatio: string;
  parallaxY: number;
  isPlaceholder?: boolean;
}

export interface CafeThemeTokens {
  signatureYellow: string;
  warmCream: string;
  charcoalBlack: string;
  tomatoRed: string;
  basilGreen: string;
}

export interface CafeBrandConfig {
  isPlaceholderDomain: boolean;
  hasProvisionalPricingNotice: boolean;
  brand: {
    name: string;
    shortWordmark: string;
    subtitle: string;
    tagline: string;
    dietaryBadge: string;
    copyrightOwner: string;
    footerSignoff: string;
    sealText: string;
  };
  theme: CafeThemeTokens;
  siteUrl: string;
  navLinks: NavLinkItem[];
  primaryCta: NavLinkItem;
  hero: {
    kicker: string;
    headlineLine1: string;
    headlineLine2: string;
    subcopy: string;
    primaryBtn: NavLinkItem;
    secondaryBtn: NavLinkItem;
    stickerLabel: string;
    stickerValue: string;
    slides: HeroSlide[];
    features: HeroFeatureItem[];
  };
  highlights: {
    headingLine1: string;
    headingLine2: string;
    subcopy: string;
    ctaLabel: string;
    dishes: HighlightDish[];
    ticketsHeading: string;
    tickets: PriceHighlightTicket[];
  };
  story: {
    heading: string;
    chapters: StoryChapter[];
    stats: StatCounter[];
    stageHint: string;
  };
  showcase: {
    headingLine1: string;
    headingLine2: string;
    subcopy: string;
    items: ShowcaseSlide[];
  };
  reviews: {
    tag: string;
    heading: string;
    subcopy: string;
    verificationNote: string;
    googleRatingDisplay: string;
    googleMapsReviewUrl: string;
    districtListingUrl: string;
    highlights: VenueHighlightItem[];
  };
  location: {
    headingLine1: string;
    headingLine2: string;
    latitude: number;
    longitude: number;
    addressLines: string[];
    phoneDisplay: string;
    phoneHref: string;
    alternatePhoneDisplay: string | null;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    swiggyUrl: string;
    districtBookUrl: string;
    whatsappNumber: string | null;
    email: string | null;
    hoursVarianceNote: string;
    serviceChips: string[];
    weeklyHours: DaySchedule[];
    timezone: string;
  };
  menu: {
    currencySymbol: string;
    collections: MenuCollection[];
    orderCtaLabel: string;
    orderCtaSub: string;
  };
  ambience: {
    headingLine1: string;
    headingLine2: string;
    subcopy: string;
    closingHeading: string;
    closingCopy: string;
    photos: AmbiencePhoto[];
  };
  footer: {
    calloutLine1: string;
    calloutLine2: string;
    exploreLinks: NavLinkItem[];
    verifiedChannels: {
      name: string;
      href: string;
      kind: 'maps' | 'swiggy' | 'district';
    }[];
  };
}
