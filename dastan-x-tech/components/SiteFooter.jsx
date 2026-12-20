'use client';
// Componente cliente a propósito: así su marcado no se repite en la carga RSC de cada página
// (Semrush: proporción texto/HTML baja). No hace nada en el navegador que no hiciera antes.
import Brand from './Brand';
import { ruta } from '@/lib/i18n';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

// Íconos de línea en lugar de emojis
const icons = {
  chat: (
    <svg {...iconProps}>
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.8 8.8 0 0 1-4-.9L3 20l1.1-4.2A8.2 8.2 0 0 1 3 11.5 8.6 8.6 0 0 1 12 3a8.6 8.6 0 0 1 9 8.5Z" />
    </svg>
  ),
  mail: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  ),
  camera: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  ),
  briefcase: (
    <svg {...iconProps}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  ),
  play: (
    <svg {...iconProps}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5Z" />
    </svg>
  ),
};

// LinkedIn: el perfil personal (con publicaciones y conexiones) da más confianza que la página de empresa, aún vacía.
// Para Google, la página de empresa está en el sameAs de la organización (JsonLdSitio).
const contactLinks = [
  { href: 'https://api.whatsapp.com/send?phone=16055003653', label: 'WhatsApp +1 605-500-3653', icon: icons.chat, external: true },
  { href: 'mailto:dastanxtech.services@gmail.com', label: 'dastanxtech.services@gmail.com', icon: icons.mail },
  { href: 'https://www.instagram.com/dastan.xtech/', label: 'Instagram', icon: icons.camera, external: true },
  { href: 'https://www.linkedin.com/in/dastantech', label: 'LinkedIn', icon: icons.briefcase, external: true },
  { href: 'https://www.youtube.com/@Dastanxtech', label: 'YouTube', icon: icons.play, external: true },
];

const TEXTOS = {
  es: {
    lema: 'Consultoría digital de alto nivel para negocios privados y pymes. En remoto, para Colombia, México, Estados Unidos y el resto del mundo.',
    servicios: 'Servicios', historia: 'Nuestra historia', auditoriaGratis: 'Auditoría web gratis', secciones: 'Secciones', privacidad: 'Aviso legal y de privacidad', condiciones: 'Condiciones de compra',
    perfiles: 'Opiniones y perfiles',
  },
  en: {
    lema: 'High-level digital consulting for small businesses. Fully remote, serving the United States, Mexico, Colombia and the rest of the world.',
    servicios: 'Services', historia: 'Our story', auditoriaGratis: 'Free website audit', secciones: 'Sections', privacidad: 'Legal and privacy notice', condiciones: 'Terms of purchase',
    perfiles: 'Reviews and profiles',
  },
};

// Pie compartido con los medios de contacto (id="contacto" para el enlace de la cabecera)
export default function SiteFooter({ tone = 'light', lang = 'es' }) {
  const t = TEXTOS[lang];
  return (
    <footer id="contacto" className={`site-footer site-footer--${tone}`}>
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Brand href={ruta('inicio', lang)} lang={lang} />
          <p>{t.lema}</p>
          {/* En móvil la cabecera solo lleva lo esencial: el blog se alcanza desde aquí */}
          <nav className="site-footer-nav" aria-label={t.secciones}>
            <a href={ruta('servicios', lang)}>{t.servicios}</a>
            <a href={ruta('auditoriaGratis', lang)}>{t.auditoriaGratis}</a>
            <a href={ruta('blog', lang)}>Blog</a>
            <a href={ruta('historia', lang)}>{t.historia}</a>
          </nav>
        </div>
        <ul className="site-footer-links">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.icon}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* Filas con huecos en vez de puntos: al partirse en el móvil, ningún renglón empieza por un «·» suelto */}
      <div className="site-footer-legal">
        <p><span>© 2026 DASTAN X-TECH</span><a href={ruta('privacidad', lang)}>{t.privacidad}</a><a href={ruta('condiciones', lang)}>{t.condiciones}</a></p>
        {/* Perfiles de reseñas. El de TechBehemoths es su enlace de verificación: debe ser follow (sin nofollow) */}
        <p><span>{t.perfiles}:</span>
          <a href="https://clutch.co/profile/dastan-x-tech" target="_blank" rel="noopener">Clutch</a>
          <a href="https://www.trustpilot.com/review/dastanxtech.com" target="_blank" rel="noopener">Trustpilot</a>
          <a href="https://www.goodfirms.co/company/dastan-x-tech" target="_blank" rel="noopener">GoodFirms</a>
          <a href="https://techbehemoths.com/company/dastan-x-tech" target="_blank" rel="noopener" data-techbehemoths-verification>TechBehemoths</a></p>
      </div>
    </footer>
  );
}
