import { areas } from '../data/areas';
import { faqs } from '../data/faqs';
import { optionLabel, priceList } from '../data/pricing';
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
  image: `${site.url}/og-image.jpg`,
  logo: `${site.url}/logo.png`,
  currenciesAccepted: 'ZAR',
  areaServed: areas.map((a) => ({ '@type': 'Place', name: `${a.name}, Western Cape, South Africa` })),
  makesOffer: priceList.flatMap((g) =>
    g.options.map((o) => ({
      '@type': 'Offer',
      price: o.price,
      priceCurrency: 'ZAR',
      itemOffered: { '@type': 'Service', name: optionLabel(g, o) },
    })),
  ),
});

export const breadcrumbSchema = (label: string, url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name: label, item: url },
  ],
});

export const faqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
