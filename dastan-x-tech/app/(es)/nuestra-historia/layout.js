import MigasJsonLd from '@/components/MigasJsonLd';
import t from '@/contenido/historia.es';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

const metadata = {
  title: t.metadata.title,
  description: t.metadata.description,
  alternates: alternates('historia', 'es'),
  openGraph: {
    title: t.metadata.title,
    description: t.metadata.description,
    url: 'https://dastanxtech.com/nuestra-historia',
    siteName: 'DASTAN X-TECH',
    locale: 'es_MX',
    type: 'website',
  },
};
export const generateMetadata = conImagenHeredada(metadata);

export default function HistoriaLayout({ children }) {
  return (
    <>
      <MigasJsonLd lang="es" ruta="/nuestra-historia" titulo="Nuestra historia" />
      {children}
    </>
  );
}
