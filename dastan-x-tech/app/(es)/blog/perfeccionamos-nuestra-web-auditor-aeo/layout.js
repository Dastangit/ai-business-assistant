import MigasJsonLd from '@/components/MigasJsonLd';
import { alternates } from '@/lib/i18n';
import { conImagenHeredada } from '@/lib/metadatos';

// Open Graph propio: sin él, al compartir el artículo salían el título y la URL de la portada
const metadata = {
  // Menos de 70 caracteres para que no se corte en los resultados de búsqueda
  title: 'Perfeccionamos nuestra web con el auditor AEO | DASTAN X-TECH',
  description: 'Pasamos dastanxtech.com por nuestro propio auditor AEO: qué mide, qué encontró, qué corregimos y cómo pasamos de 94 a 97 sobre 100.',
  alternates: alternates('blogAuditorAeo', 'es'),
  openGraph: {
    title: 'Perfeccionamos nuestra web con el auditor AEO',
    description: 'Pasamos dastanxtech.com por nuestro propio auditor AEO: qué mide, qué encontró, qué corregimos y cómo pasamos de 94 a 97 sobre 100.',
    url: 'https://dastanxtech.com/blog/perfeccionamos-nuestra-web-auditor-aeo',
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
