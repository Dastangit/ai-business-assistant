import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import GlobalChatWidget from "@/components/GlobalChatWidget";
import MedirContactos from "@/components/MedirContactos";
import AvisoIdioma from "@/components/AvisoIdioma";
import RestaurarScroll from "@/components/RestaurarScroll";
import { alternates } from "@/lib/i18n";

// Layout raíz de la versión en inglés (/en/…): <html lang="en">. El español tiene el suyo en app/(es)/layout.js
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: '#0A090E',
};

export const metadata = {
  metadataBase: new URL('https://dastanxtech.com'),
  title: 'DASTAN X-TECH | Digital Consulting for Small Businesses',
  description: 'We show you, with evidence, why your business is losing customers online. Free SEO report, web design and AI search optimization for Google and AI.',
  alternates: alternates('inicio', 'en'),
  openGraph: {
    title: 'DASTAN X-TECH | Digital Consulting for Small Businesses',
    description: 'Free SEO report for your website: your score from 0 to 100 and the 5 most urgent fixes. Digital business audit, web design and AI search optimization for small businesses.',
    url: 'https://dastanxtech.com/en',
    siteName: 'DASTAN X-TECH',
    locale: 'en_US',
    type: 'website',
  },
};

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
    name: 'Agustín Tamayo',
    alternateName: 'Dastan Tamayo',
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
    'https://www.linkedin.com/in/dastantech',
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

export default function RootLayoutEn({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "if(/FBAN|FBAV|FB_IAB|Instagram/.test(navigator.userAgent))document.documentElement.classList.add('fb-iab')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <AvisoIdioma />
        <RestaurarScroll />
        {children}
        <GlobalChatWidget />
        <Analytics />
        <MedirContactos />
      </body>
    </html>
  );
}
