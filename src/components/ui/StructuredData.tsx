'use client';

import { CONFIG } from '@/lib/config';

export function StructuredData() {
  // Use the actual deployed URL for structured data
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://serag-media.vercel.app';

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: CONFIG.brand.name,
    description: CONFIG.brand.description,
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    image: `${siteUrl}/og-image.svg`,
    telephone: CONFIG.contact.phone,
    email: CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: CONFIG.contact.city,
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 30.0444,
      longitude: 31.2357,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      CONFIG.social.facebook,
      CONFIG.social.facebookPersonal,
      CONFIG.social.instagram,
      CONFIG.social.linkedin,
      CONFIG.social.youtube,
    ],
    priceRange: '$$',
    currenciesAccepted: 'EGP',
    paymentAccepted: 'Cash, Credit Card, Bank Transfer, Vodafone Cash, Fawry',
    areaServed: 'EG',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'خدمات التسويق الرقمي',
      itemListElement: CONFIG.services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          provider: {
            '@type': 'LocalBusiness',
            name: CONFIG.brand.name,
          },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
