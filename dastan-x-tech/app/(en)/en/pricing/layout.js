import t from '@/contenido/precios.en';
import { enlaceServicio, precioUsd, textoUsd } from '@/components/paginas/Precios';

// Tema claro: la barra del navegador del móvil, en el crema de la página
export const viewport = {
  themeColor: '#F5F4EF',
};

// Catálogo de ofertas para Google y la IA: solo los precios fijos de pago único
// (lo que va «desde», por mes o en dos partes se queda en la página, sin datos estructurados)
const BASE = 'https://dastanxtech.com';
const fijos = t.grupos.flatMap((g) => g.filas).filter((f) => /^\{\w+\}$/.test(f.precio));
const catalogo = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: t.metadata.title.replace(/\s*\|\s*DASTAN X-TECH$/, ''),
  url: 'https://dastanxtech.com/en/pricing',
  itemListElement: fijos.map((f) => ({
    '@type': 'Offer',
    price: precioUsd(f).replace(' USD', ''),
    priceCurrency: 'USD',
    url: BASE + enlaceServicio(f, 'en'),
    itemOffered: { '@type': 'Service', name: f.nombre, description: textoUsd(f), provider: { '@type': 'Organization', name: 'DASTAN X-TECH', url: BASE } },
  })),
};

export default function PricingLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogo) }} />
      {children}
    </>
  );
}
