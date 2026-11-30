import { getActivePhones, getActiveSocials, site } from '@/config/site';

export const IICRC_CERTIFIED_AREAS = [
  'Water Damage Restoration',
  'Fire & Smoke Damage Restoration',
  'Trauma & Crime Scene',
  'Odor Control',
  'Applied Microbial Remediation',
  'Commercial Drying',
  'Applied Structural Drying',
  'Carpet Cleaning',
] as const;

export function buildOrganizationJsonLd() {
  const phones = getActivePhones();
  const socials = getActiveSocials().map((s) => s.url);

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: site.name,
    url: site.siteUrl,
    logo: `${site.siteUrl}/brand/logo-360.jpg`,
    email: site.email,
    telephone: phones.map((p) => p.e164),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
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
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: 'IICRC Certified in Good Standing',
      description: `Certified areas: ${IICRC_CERTIFIED_AREAS.join(', ')}`,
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
