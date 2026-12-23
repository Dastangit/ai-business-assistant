// BreadcrumbList para Google y la IA: Inicio › Sección › Página. Solo datos estructurados: no se ve en la página.
// ruta: canonical relativo de la página (el de alternates()). titulo: su title; se quita el sufijo de la marca.
// Sin seccion, dos niveles (Inicio › Página): para las páginas de primer nivel, como /precios.
const BASE = 'https://dastanxtech.com';

const SECCIONES = {
  es: { inicio: ['Inicio', '/'], blog: ['Blog', '/blog'], servicios: ['Servicios', '/servicios'] },
  en: { inicio: ['Home', '/en'], blog: ['Blog', '/en/blog'], servicios: ['Services', '/en/services'] },
};

export default function MigasJsonLd({ lang, seccion, ruta, titulo }) {
  const s = SECCIONES[lang];
  const pagina = [titulo.replace(/\s*\|\s*DASTAN X-TECH$/, ''), ruta];
  const pasos = seccion ? [s.inicio, s[seccion], pagina] : [s.inicio, pagina];
  const json = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: pasos.map(([name, url], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: BASE + url,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}
