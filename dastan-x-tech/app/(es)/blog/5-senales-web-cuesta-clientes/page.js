'use client';
import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PortadaArticulo from '@/components/PortadaArticulo';
import { REVISIONES } from '@/lib/revisiones';

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: '5 señales de que tu web te está costando clientes',
  author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Fundador', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' } },
  publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' },
  datePublished: '2026-09-23',
  dateModified: REVISIONES['/blog/5-senales-web-cuesta-clientes'],
  description: 'Las 5 señales más comunes que hacen que un visitante se vaya sin reservar ni comprar, y cómo se ven resueltas en nuestra propia web.',
  mainEntityOfPage: 'https://dastanxtech.com/blog/5-senales-web-cuesta-clientes',
  image: 'https://dastanxtech.com/portadas/5-senales-web-cuesta-clientes.png',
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
          Guía práctica · 23 de septiembre de 2026
        </p>
        <h1 className="art-h1">
          5 señales de que tu web te está costando clientes
        </h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Fundador de DASTAN X-TECH · 5 min de lectura
          </p>
        </div>

        <PortadaArticulo slug="5-senales-web-cuesta-clientes" />

        <p className="art-entrada">
          Antes de proponer una Auditoría Completa de Negocio, lo primero que revisamos es la web. Estas cinco señales son las que más se repiten. Son las que encontramos una y otra vez en webs de negocios locales, y todas tienen arreglo.
        </p>

        <h2 className="art-h2">1. No hay un teléfono o WhatsApp clicable en ningún lado</h2>
        <p className="art-p">
          Si la única vía de contacto es un formulario de 6 campos, ya perdiste a quien necesita resolver algo hoy o mañana. Un formulario es fricción alta para una decisión que se toma en segundos. La solución es simple: teléfono y WhatsApp visibles y clicables desde el primer pantallazo, y de nuevo al cierre de la página.
        </p>

        <h2 className="art-h2">2. Bloques de scroll completamente vacíos</h2>
        <p className="art-p">
          Pantallas enteras en blanco entre una sección y otra hacen que el visitante piense que la página terminó o se rompió, y se va antes de llegar a la información real. La página debe avanzar siempre a contenido nuevo, nunca a un hueco vacío.
        </p>

        <h2 className="art-h2">3. Banners repetidos que parecen spam</h2>
        <p className="art-p">
          Un mismo aviso de oferta repetido varias veces seguidas (y a veces cortado en móvil) se lee como spam publicitario y resta profesionalismo justo cuando se forma la primera impresión. Una cabecera limpia, con el nombre del negocio y un acceso directo para contactar, comunica mucho más.
        </p>

        <h2 className="art-h2">4. Sin dirección, horario ni forma de ubicarte</h2>
        <p className="art-p">
          Si tu negocio depende de que alguien llegue físicamente, no mostrar dirección y horario en un lugar fijo (footer o barra de contacto) es un golpe directo a las reservas. Esa información tiene que estar siempre visible y clicable, no escondida ni ausente.
        </p>

        <h2 className="art-h2">5. Los servicios no aparecen listados en ningún punto</h2>
        <p className="art-p">
          Mostrar fotos sin explicar qué tratamientos o productos concretos ofreces deja al visitante sin saber qué puede reservar ni cuál le conviene, así que no decide y se va. Cada servicio necesita su propio espacio, con nombre claro y contexto, antes de llegar al botón de contacto.
        </p>

        <h2 className="art-h2">Cómo revisar tu web en diez minutos</h2>
        <p className="art-p">
          Abre tu web en el móvil, como lo haría un cliente, y hazte cinco preguntas: ¿puedo llamar o escribir por WhatsApp sin bajar?, ¿encuentro la dirección y el horario en menos de diez segundos?, ¿sé qué servicios ofrecen y cuál me conviene?, ¿hay algún tramo de la página en blanco?, ¿se repite algún aviso? Después pídele a alguien que no conozca tu negocio que haga lo mismo y fíjate dónde se atasca: ese es el primer arreglo.
        </p>
        <h2 className="art-h2">También cuenta en Google y en la IA</h2>
        <p className="art-p">
          Estas señales no solo alejan a las personas. Google y los asistentes de IA leen las mismas páginas: si tu teléfono, tu dirección o tus servicios no están escritos en la web, tampoco pueden mostrarlos cuando alguien pregunta por un negocio como el tuyo.
        </p>

        <div className="art-cta">
          <p className="art-cta-texto-corto">
            Así se ve resuelto en la práctica: la web que preparamos para Succulento, un restaurante de Guadalajara, a partir de su Instagram.
          </p>
          <a
            href="https://superb-mandazi-9c722d.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="art-volver"
          >
            Ver la web de ejemplo ↗
          </a>
          <br />
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: 'Vi el post de las 5 señales y quiero saber cómo está mi web' }))}
            type="button"
            className="btn btn-primary"
          >
            Quiero saber cómo está mi web
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" />
    </div>
  );
}
