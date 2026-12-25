import { getActivePhones, getActiveSocials, site } from '@/config/site';
import { SERVICES } from '@/content/services';

export function buildOrganizationJsonLd() {
  const phones = getActivePhones();
  const socials = getActiveSocials().map((s) => s.url);

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'FinancialService'],
    name: site.name,
    url: site.siteUrl,
    logo: `${site.siteUrl}/brand/logo-360.jpg`,
    email: site.email,
    telephone: phones.map((p) => p.e164),
    description:
      'Holding company providing corporate finance, deal brokering, lending connections, auto sales and rentals, and online payment services across the U.S. and internationally.',
    areaServed: [
      ...(site.localServiceArea && site.localServiceArea !== 'TBD_LOCAL_AREA'
        ? [{ '@type': 'Place', name: site.localServiceArea }]
        : []),
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Place', name: 'International' },
    ],
    ...(site.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressRegion: site.address.state,
            postalCode: site.address.zip,
            addressCountry: 'US',
          },
        }
      : {}),
    ...(socials.length > 0 ? { sameAs: socials } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '360 Brokers LLC Financial & Brokerage Services',
      itemListElement: SERVICES.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
          url: `${site.siteUrl}/services/${svc.slug}`,
        },
      })),
    },
  };
}

export function buildServiceJsonLd(opts: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: `${site.siteUrl}/services/${opts.slug}`,
    provider: {
      '@type': 'Organization',
      name: site.name,
      url: site.siteUrl,
    },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Place', name: 'International' },
    ],
  };
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${site.siteUrl}${item.path}`,
    })),
  };
}
