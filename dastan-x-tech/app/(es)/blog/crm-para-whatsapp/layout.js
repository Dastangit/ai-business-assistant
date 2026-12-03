import MigasJsonLd from '@/components/MigasJsonLd';
import { conImagenHeredada } from '@/lib/metadatos';

// Semrush (3-dic-2026), MX: «whatsapp crm» 480 · «crm whatsapp» 480 · «crm para whatsapp» 260 (KD 36). Una sola URL.
// Solo en español y sin pareja en inglés: sin hreflang y fuera de RUTAS.
const metadata = {
  title: 'CRM para WhatsApp: guía para pymes | DASTAN X-TECH',
  description: 'Qué es un CRM para WhatsApp, cuándo basta con la app WhatsApp Business, qué opciones hay para una pyme en México y cómo conectarlo sin perder clientes.',
  alternates: { canonical: '/blog/crm-para-whatsapp' },
  openGraph: {
    title: 'CRM para WhatsApp: guía para pymes | DASTAN X-TECH',
    description: 'Cuándo basta con WhatsApp Business y cuándo conviene un CRM.',
    url: 'https://dastanxtech.com/blog/crm-para-whatsapp',
    siteName: 'DASTAN X-TECH',
    locale: 'es_MX',
    type: 'article',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

export default function BlogPostLayout({ children }) {
  return (
    <>
      <MigasJsonLd lang="es" seccion="blog" ruta={metadata.alternates.canonical} titulo={metadata.title} />
      {children}
    </>
  );
}
