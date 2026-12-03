'use client';
// Datos estructurados de la organización y del sitio (en el <head> de todas las páginas).
// Componente cliente a propósito: así el JSON-LD sale una sola vez en el HTML y no se repite
// en la carga RSC de cada página (Semrush: proporción texto/HTML baja).

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'DASTAN X-TECH',
  url: 'https://dastanxtech.com/en',
  '@id': 'https://dastanxtech.com/#organization',
  logo: 'https://dastanxtech.com/icon.png',
  image: 'https://dastanxtech.com/opengraph-image',
  description: 'High-level digital consulting for small businesses, fully remote. Free SEO report, Digital Business Audit, web design and AI search optimization (AEO) so Google and AI assistants recommend the business.',
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Mexico' },
    { '@type': 'Country', name: 'Colombia' },
    { '@type': 'Country', name: 'Spain' },
  ],
  knowsLanguage: ['en', 'es'],
  knowsAbout: ['Digital Business Audit', 'Web Design', 'AI Search Optimization (AEO)', 'AI Consulting'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Puebla',
    addressRegion: 'Puebla',
    addressCountry: 'MX',
  },
  email: 'dastanxtech.services@gmail.com',
  telephone: '+1-605-500-3653',
  founder: {
    '@type': 'Person',
    '@id': 'https://dastanxtech.com/#fundador',
    name: 'Agustín Tamayo',
    alternateName: 'Dastan Tamayo',
    jobTitle: 'Founder',
    worksFor: { '@id': 'https://dastanxtech.com/#organization' },
    // LinkedIn personal (con actividad); el de la empresa va en el sameAs de la organización
    sameAs: ['https://www.linkedin.com/in/dastantech'],
    // Certificado de Semrush Academy (examen aprobado el 29-nov-2026, caduca el 30-nov-2027; id 9efab89dbb)
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'SEO Essentials with Semrush',
      credentialCategory: 'certificate',
      identifier: '9efab89dbb',
      url: 'https://static.semrush.com/academy/certificates/9efab89dbb/agustin-tamayo_25.pdf',
      recognizedBy: { '@type': 'Organization', name: 'Semrush Academy', url: 'https://www.semrush.com/academy/' },
    },
  },
  sameAs: [
    'https://www.instagram.com/dastan.xtech/',
    'https://www.linkedin.com/company/dastanxtech/',
    'https://www.youtube.com/@Dastanxtech',
    'https://www.trustpilot.com/review/dastanxtech.com',
    'https://clutch.co/profile/dastan-x-tech',
    'https://www.goodfirms.co/company/dastan-x-tech',
    'https://techbehemoths.com/company/dastan-x-tech',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+1-605-500-3653',
    email: 'dastanxtech.services@gmail.com',
    availableLanguage: ['es', 'en'],
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://dastanxtech.com/en#website',
  name: 'DASTAN X-TECH',
  url: 'https://dastanxtech.com/en',
  inLanguage: 'en',
  publisher: { '@id': 'https://dastanxtech.com/#organization' },
};

export default function JsonLdSitio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
    </>
  );
}
