/** Business details. Change them here and every page, link and data block follows. */
export const site = {
  name: 'Mobile Wellness Touch',
  shortName: 'Mobile Wellness Touch',
  tagline: 'Relax • Rebalance • Rejuvenate',
  url: 'https://www.mobilewellnesstouch.co.za',
  phoneDisplay: '075 448 1780',
  email: 'info@mobilewellnesstouch.co.za',
  /** true: the form emails enquiries through send-enquiry.php (needs the Resend key on the server). false: it uses WhatsApp only. */
  formSendsEmail: false as boolean,
  /** true: the contact page also saves each request in the private database, through save-booking.php. */
  savesBookings: true as boolean,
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
 * While this list is empty the homepage leaves the reviews section out.
 */
export const testimonials: { quote: string; name: string; area?: string }[] = [];
