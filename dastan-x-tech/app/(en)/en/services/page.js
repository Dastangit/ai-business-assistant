import MigasJsonLd from '@/components/MigasJsonLd';
import Pagina from './Pagina';
import t from '@/contenido/servicios.en';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

const metadata = {
  title: t.metadata.title,
  description: t.metadata.description,
  alternates: alternates('servicios', 'en'),
  openGraph: {
    title: t.metadata.ogTitle,
    description: t.metadata.ogDescription,
    url: 'https://dastanxtech.com/en/services',
    siteName: 'DASTAN X-TECH',
    locale: 'en_US',
    type: 'website',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

// /en/services: same layout as /servicios (components/paginas/Servicios.jsx), copy in contenido/servicios.en.js
export default function ServicesPage() {
  return (
    <>
      <MigasJsonLd lang="en" ruta="/en/services" titulo="Services" />
      <Pagina />
    </>
  );
}
