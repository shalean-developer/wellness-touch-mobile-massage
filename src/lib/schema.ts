import { areas } from '../data/areas';
import { faqs } from '../data/faqs';
import { optionLabel, priceList, type PriceGroup, type PriceOption } from '../data/pricing';
import { site } from '../data/site';

/** Verified details only: no address, hours, ratings or registration number are claimed. */
export const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  '@id': `${site.url}/#business`,
  name: site.name,
  slogan: site.tagline,
  description: 'Mobile massage at homes, hotels and workplaces in and around Cape Town.',
  url: `${site.url}/`,
  telephone: `+${site.phoneIntl}`,
  email: site.email,
  image: `${site.url}/og-image.jpg`,
  logo: `${site.url}/logo.png`,
  currenciesAccepted: 'ZAR',
  areaServed: [
    { '@type': 'City', name: 'Cape Town' },
    ...areas.map((a) => ({ '@type': 'Place', name: `${a.name}, Western Cape, South Africa` })),
  ],
  makesOffer: priceList.flatMap((g) =>
    g.options.map((o) => ({
      '@type': 'Offer',
      price: o.price,
      priceCurrency: 'ZAR',
      itemOffered: { '@type': 'Service', name: optionLabel(g, o) },
    })),
  ),
});

/** Tells search engines which name to show for the site. */
export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  alternateName: 'Mobile Wellness',
  url: `${site.url}/`,
  inLanguage: 'en-ZA',
  publisher: { '@id': `${site.url}/#business` },
});

/** Pages after the homepage, in order, ending with the current one. */
export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
    '@type': 'ListItem', position: i + 1, name: t.name, item: `${site.url}${t.path}`,
  })),
});

export const serviceSchema = (name: string, description: string, path: string, group: PriceGroup, options: PriceOption[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${site.url}${path}`,
  provider: { '@id': `${site.url}/#business`, '@type': 'HealthAndBeautyBusiness', name: site.name, url: `${site.url}/` },
  areaServed: areas.map((a) => ({ '@type': 'Place', name: `${a.name}, Western Cape, South Africa` })),
  offers: options.map((o) => ({ '@type': 'Offer', name: optionLabel(group, o), price: o.price, priceCurrency: 'ZAR' })),
});

export const faqSchema = (items = faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
