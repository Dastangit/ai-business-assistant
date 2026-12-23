import MigasJsonLd from '@/components/MigasJsonLd';
import Pagina from './Pagina';
import t from '@/contenido/precios.es';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

const metadata = {
  title: t.metadata.title,
  description: t.metadata.description,
  alternates: alternates('precios', 'es'),
  openGraph: {
    title: t.metadata.title,
    description: t.metadata.description,
    url: 'https://dastanxtech.com/precios',
    siteName: 'DASTAN X-TECH',
    locale: 'es_MX',
    type: 'website',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

// precios: el diseño está en components/paginas/Precios.jsx, los textos en contenido/precios.es.js y las cifras en lib/precios.js
export default function PreciosPage() {
  return (
    <>
      <MigasJsonLd lang="es" ruta="/precios" titulo="Precios" />
      <Pagina />
    </>
  );
}
