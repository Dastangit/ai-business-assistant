import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

// Layout raíz propio: la tarjeta digital no lleva el menú, el chat ni el aviso de idioma de la web,
// para que se vea como una tarjeta y no como otra página del sitio. Fuentes del estilo editorial.
const jakarta = Plus_Jakarta_Sans({ variable: '--font-jakarta', subsets: ['latin'] });
const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'], style: ['italic'], weight: ['500'] });

export const viewport = {
  themeColor: '#0A090E',
};

export const metadata = {
  metadataBase: new URL('https://dastanxtech.com'),
  title: 'Agustín Tamayo · Tarjeta digital | DASTAN X-TECH',
  description: 'Webs, SEO, visibilidad en IA, automatizaciones y programación a medida. Guarda mi contacto o escríbeme por WhatsApp.',
  // Fuera de Google: es una tarjeta para compartir, no una página más de la web (tampoco va en el sitemap)
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: '/tarjeta' },
  openGraph: {
    title: 'Agustín Tamayo · DASTAN X-TECH',
    description: 'Mi tarjeta digital: guarda mi contacto o escríbeme por WhatsApp.',
    url: 'https://dastanxtech.com/tarjeta',
    siteName: 'DASTAN X-TECH',
    locale: 'es_MX',
    type: 'profile',
    images: [{ url: '/tarjeta/vista-previa.png', width: 1360, height: 756, alt: 'Tarjeta de Agustín Tamayo, DASTAN X-TECH' }],
  },
};

export default function TarjetaLayout({ children }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${playfair.variable}`}>
      <body style={{ margin: 0 }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
