'use client';
import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PortadaArticulo from '@/components/PortadaArticulo';
import { REVISIONES } from '@/lib/revisiones';
import { ruta } from '@/lib/i18n';

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Auditamos nuestra propia web con nuestra Auditoría Completa de Negocio',
  author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Fundador', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' } },
  publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' },
  datePublished: '2026-09-22',
  dateModified: REVISIONES['/blog/auditamos-nuestra-propia-web'],
  description: 'Le aplicamos nuestra propia Auditoría Completa de Negocio a dastanxtech.com. Esto fue lo que encontramos, lo que ya corregimos y lo que sigue pendiente.',
  mainEntityOfPage: 'https://dastanxtech.com/blog/auditamos-nuestra-propia-web',
  image: 'https://dastanxtech.com/portadas/auditamos-nuestra-propia-web.png',
};

export default function BlogPost() {
  return (
    <div className="theme-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* CABECERA CON ENLACES */}
      <SiteHeader tone="light" />
      <main id="contenido">

      <article className="art">
        <p className="label-mono art-mb">
          Caso de estudio interno · 22 de septiembre de 2026
        </p>
        <h1 className="art-h1">
          Auditamos nuestra propia web con nuestra Auditoría Completa de Negocio
        </h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Fundador de DASTAN X-TECH · 4 min de lectura
          </p>
        </div>

        <PortadaArticulo slug="auditamos-nuestra-propia-web" />

        <p className="art-entrada">
          Vendemos una Auditoría Completa de Negocio que revisa dónde un negocio pierde tiempo y clientes, con evidencia real, no suposiciones. Nos pareció justo aplicarnos el mismo estándar antes de pedírselo a nadie más. Esto es lo que encontramos en <strong>dastanxtech.com</strong>, sin adornar nada.
        </p>

        <h2 className="art-h2">Lo que ya estaba bien</h2>
        <ul className="art-lista">
          <li>Metadata completa (title, descripción, Open Graph, Twitter Card, canonical) en todas las páginas.</li>
          <li><code>sitemap.xml</code> y <code>robots.txt</code> configurados correctamente, HTTPS activo, diseño responsive.</li>
          <li>Propiedad de Google Search Console verificada.</li>
        </ul>

        <h2 className="art-h2">Lo que encontramos mal</h2>
        <ul className="art-lista">
          <li>Cero presencia externa: ninguna mención de la marca en ningún directorio, red social indexada o sitio de terceros.</li>
          <li>Sin Perfil de Negocio de Google.</li>
          <li>Sin una sola reseña o testimonio publicado en ningún lado.</li>
          <li>Sin preguntas frecuentes ni schema <code>FAQPage</code> en las páginas de servicio.</li>
          <li>Textos en inglés sueltos en el home, rompiendo la coherencia del resto del sitio en español.</li>
          <li>El sitio, siendo nuevo, todavía no aparecía indexado en Google.</li>
        </ul>

        <h2 className="art-h2">Lo que ya corregimos</h2>
        <p className="art-p">
          Agregamos FAQ y schema <code>FAQPage</code> en las tres páginas de servicio, sumamos datos estructurados <code>Organization</code> a nivel de todo el sitio, tradujimos los textos en inglés que quedaban sueltos, y enlazamos el perfil de LinkedIn del fundador en los datos estructurados como primera señal externa.
        </p>

        <h2 className="art-h2">Lo que sigue pendiente</h2>
        <p className="art-p">
          Conseguir las primeras reseñas reales de clientes, sumar más directorios y menciones externas, y seguir publicando contenido como este. La indexación en Google todavía no llegó — es esperable en un dominio de pocas semanas, y la estamos monitoreando.
        </p>

        <h2 className="art-h2">Qué pasó después (actualización de diciembre de 2026)</h2>
        <p className="art-p">
          Seguimos el plan de esta auditoría. Abrimos perfiles en directorios como Clutch, GoodFirms, TechBehemoths, Sortlist y Trustpilot, y Google ya indexa nuestras páginas. También repetimos la revisión dos veces más: con nuestro <a href={ruta('blogDiagnosticoSeo', 'es')} className="text-link">diagnóstico SEO</a> y con <a href={ruta('blogAuditorAeo', 'es')} className="text-link">nuestro auditor AEO</a>, donde pasamos de 94 a 97 sobre 100.
        </p>
        <p className="art-p">
          Lo que sigue faltando son las reseñas: llegarán con los primeros clientes. Lo contamos aquí igual que lo demás, porque una auditoría honesta también enseña lo que todavía no está resuelto.
        </p>
        <p className="art-p">
          Si quieres hacer lo mismo con tu web, empieza por lo básico de esta lista: una ficha de Google completa, perfiles en los directorios de tu sector y preguntas frecuentes en las páginas de servicio. Son cambios pequeños que ayudan a que Google y la IA entiendan qué haces.
        </p>

        <div className="art-cta">
          <p className="art-cta-texto">
            ¿Quieres saber qué encontraríamos en tu negocio?
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: { diagnostico: true } }))}
            type="button"
            className="btn btn-primary"
          >
            Pedir diagnóstico SEO gratis
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" />
    </div>
  );
}
