/** Business details. Change them here and every page, link and data block follows. */
export const site = {
  name: 'Wellness Touch Mobile Massages',
  shortName: 'Wellness Touch',
  tagline: 'Relax • Rebalance • Rejuvenate',
  url: 'https://www.wellnesstouch.co.za',
  phoneDisplay: '075 448 1780',
  /** International format without the plus sign, as wa.me links need it. */
  phoneIntl: '27754481780',
} as const;

export const telHref = `tel:+${site.phoneIntl}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/service-areas/', label: 'Service areas' },
  { href: '/contact/', label: 'Contact' },
] as const;

/**
 * Genuine client reviews only, published with the client's permission.
 * While this list is empty the homepage shows a clearly labelled placeholder.
 */
export const testimonials: { quote: string; name: string; area?: string }[] = [];
