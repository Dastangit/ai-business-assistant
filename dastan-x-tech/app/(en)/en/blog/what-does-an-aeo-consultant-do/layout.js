import MigasJsonLd from '@/components/MigasJsonLd';
import { alternates } from '@/lib/i18n';

export const metadata = {
  // Under 60 characters. Starts with «AEO Consultant»: Google shows this article for that search (GSC 9-dec-2026:
  // 59 impressions, position 61) and the US first page is «AEO Consultant – [name]» pages.
  title: 'AEO Consultant: What We Do, Real Example | DASTAN X-TECH',
  description: 'What an AEO consultant checks so ChatGPT, Gemini and Perplexity recommend your business, using our own website: level 4 of 5 on Cloudflare’s Is It Agent Ready.',
  alternates: alternates('blogConsultorAeo', 'en'),
};

export default function BlogPostLayout({ children }) {
  return (
    <>
      <MigasJsonLd lang="en" seccion="blog" ruta={metadata.alternates.canonical} titulo={metadata.title} />
      {children}
    </>
  );
}
