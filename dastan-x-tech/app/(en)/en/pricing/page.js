import MigasJsonLd from '@/components/MigasJsonLd';
import Pagina from './Pagina';
import t from '@/contenido/precios.en';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

const metadata = {
  title: t.metadata.title,
  description: t.metadata.description,
  alternates: alternates('precios', 'en'),
  openGraph: {
    title: t.metadata.title,
    description: t.metadata.description,
    url: 'https://dastanxtech.com/en/pricing',
    siteName: 'DASTAN X-TECH',
    locale: 'en_US',
    type: 'website',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

// en/pricing: el diseño está en components/paginas/Precios.jsx, los textos en contenido/precios.en.js y las cifras en lib/precios.js
export default function PreciosPage() {
  return (
    <>
      <MigasJsonLd lang="en" ruta="/en/pricing" titulo="Pricing" />
      <Pagina />
    </>
  );
}
