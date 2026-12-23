import MigasJsonLd from '@/components/MigasJsonLd';
import Pagina from './Pagina';
import t from '@/contenido/servicios.es';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

const metadata = {
  title: t.metadata.title,
  description: t.metadata.description,
  alternates: alternates('servicios', 'es'),
  openGraph: {
    title: t.metadata.ogTitle,
    description: t.metadata.ogDescription,
    url: 'https://dastanxtech.com/servicios',
    siteName: 'DASTAN X-TECH',
    locale: 'es_MX',
    type: 'website',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

// /servicios: el diseño está en components/paginas/Servicios.jsx y los textos en contenido/servicios.es.js
export default function ServiciosPage() {
  return (
    <>
      <MigasJsonLd lang="es" ruta="/servicios" titulo="Servicios" />
      <Pagina />
    </>
  );
}
