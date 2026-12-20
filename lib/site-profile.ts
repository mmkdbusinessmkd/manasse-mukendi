import { services, serviceAnchor } from './public-services';

export const SITE_URL = 'https://www.manasse-mukendi.com';
export const PROFILE_IMAGE = '/images/manasse-mukendi-portrait-2026-11.jpg';
export const PROFILE_IMAGE_URL = `${SITE_URL}${PROFILE_IMAGE}`;
export const PROFILE_IMAGE_ALT = 'Manassé Mukendi, community manager et consultant en marketing digital à Kinshasa';
export const PROFILE_IMAGE_WIDTH = 3443;
export const PROFILE_IMAGE_HEIGHT = 3541;
// The searches people type ("community manager Kinshasa", "marketing digital", "communication digitale")
// appear in the title, the description and the job title that search engines read first.
export const PROFILE_TITLE = 'Community manager et consultant en marketing digital';
export const SITE_TITLE = 'Manassé Mukendi – Community manager et marketing digital à Kinshasa';
export const SITE_DESCRIPTION = 'Community manager et consultant en marketing et communication digitale à Kinshasa : gestion des réseaux sociaux, stratégie, contenus et sites web pour les entreprises, en RDC et à l’international.';
// Update only when the public content changes, not on unrelated dashboard deployments.
export const PUBLIC_CONTENT_UPDATED_AT = '2026-12-19';

// The owner, the page and its representative image share explicit identities.
export const profileStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', '@id': `${SITE_URL}/#manasse-mukendi`,
      name: 'Manassé Mukendi', alternateName: 'Manasse Mukendi', jobTitle: PROFILE_TITLE, url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      image: PROFILE_IMAGE_URL,
      address: { '@type': 'PostalAddress', addressLocality: 'Kinshasa', addressCountry: 'CD' },
      workLocation: { '@type': 'Place', name: 'Kinshasa, République démocratique du Congo' },
      mainEntityOfPage: { '@id': `${SITE_URL}/#webpage` },
      hasOccupation: {
        '@type': 'Occupation', name: 'Community manager',
        occupationLocation: { '@type': 'City', name: 'Kinshasa' },
        skills: 'Community management, marketing digital, communication digitale, gestion des réseaux sociaux, création de contenus',
      },
      knowsAbout: ['Community management', 'Marketing digital', 'Communication digitale', 'Stratégie de communication', 'Gestion des réseaux sociaux', 'Création de contenus', 'Publicité digitale', 'Création de sites web assistée par IA'],
      hasOfferCatalog: { '@id': `${SITE_URL}/#catalogue-services` },
      contactPoint: { '@type': 'ContactPoint', contactType: 'Demandes de projet', url: `${SITE_URL}/#contact`, availableLanguage: ['fr'] },
      sameAs: [
        'https://www.linkedin.com/in/manass%C3%A9-mukendi-75412b295/',
        'https://www.instagram.com/sir_manasse_mukendi/',
        'https://www.facebook.com/manasse.mkd',
      ],
    },
    {
      '@type': 'ImageObject', '@id': `${SITE_URL}/#portrait`,
      url: PROFILE_IMAGE_URL, contentUrl: PROFILE_IMAGE_URL,
      name: PROFILE_IMAGE_ALT,
      encodingFormat: 'image/jpeg',
      width: PROFILE_IMAGE_WIDTH, height: PROFILE_IMAGE_HEIGHT,
      caption: PROFILE_IMAGE_ALT,
      about: { '@id': `${SITE_URL}/#manasse-mukendi` },
      representativeOfPage: true,
    },
    {
      '@type': 'WebSite', '@id': `${SITE_URL}/#website`,
      name: 'Manassé Mukendi', alternateName: 'Manasse Mukendi', url: `${SITE_URL}/`, inLanguage: 'fr',
      publisher: { '@id': `${SITE_URL}/#manasse-mukendi` },
    },
    {
      '@type': 'ProfilePage', '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`, name: SITE_TITLE, description: SITE_DESCRIPTION,
      inLanguage: 'fr', isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#manasse-mukendi` },
      primaryImageOfPage: { '@id': `${SITE_URL}/#portrait` },
    },
    {
      '@type': 'OfferCatalog', '@id': `${SITE_URL}/#catalogue-services`,
      name: 'Marketing, communication digitale et création web',
      itemListElement: services.map(([number]) => ({
        '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/#${serviceAnchor(number)}` },
      })),
    },
    ...services.map(([number, name, description]) => ({
      '@type': 'Service', '@id': `${SITE_URL}/#${serviceAnchor(number)}`,
      url: `${SITE_URL}/#${serviceAnchor(number)}`, name, description,
      serviceType: number === '01' ? 'Gestion des réseaux sociaux (Social Media Management)' : name,
      provider: { '@id': `${SITE_URL}/#manasse-mukendi` },
      areaServed: 'RDC et international',
      audience: { '@type': 'Audience', audienceType: 'Entreprises, institutions et marques personnelles' },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${SITE_URL}/#contact`, availableLanguage: ['fr'] },
    })),
  ],
};
