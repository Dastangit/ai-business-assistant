import MigasJsonLd from '@/components/MigasJsonLd';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

// Own Open Graph: without it, sharing the article showed the home page title and URL
const metadata = {
  // Under 70 characters so it isn't cut off in search results
  title: 'We perfected our website with our AEO auditor | DASTAN X-TECH',
  description: 'We ran dastanxtech.com through our own AEO auditor: what it measures, what it found, what we fixed and how we went from 94 to 97 out of 100.',
  alternates: alternates('blogAuditorAeo', 'en'),
  openGraph: {
    title: 'We perfected our website with our AEO auditor',
    description: 'We ran dastanxtech.com through our own AEO auditor: what it measures, what it found, what we fixed and how we went from 94 to 97 out of 100.',
    url: 'https://dastanxtech.com/en/blog/our-website-through-our-aeo-auditor',
    siteName: 'DASTAN X-TECH',
    locale: 'en_US',
    type: 'article',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

export default function BlogPostLayout({ children }) {
  return (
    <>
      <MigasJsonLd lang="en" seccion="blog" ruta={metadata.alternates.canonical} titulo={metadata.title} />
      {children}
    </>
  );
}
