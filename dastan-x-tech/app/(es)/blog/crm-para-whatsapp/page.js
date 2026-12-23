'use client';
import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PortadaArticulo from '@/components/PortadaArticulo';
import { REVISIONES } from '@/lib/revisiones';
import { ruta } from '@/lib/i18n';

// Guía + servicio para «crm para whatsapp» (MX). Las preguntas frecuentes van también en FAQPage.
// Los precios deben coincidir con OTROS y MXN_OTROS de app/api/chat/route.js (automatizacion).
const DESCRIPCION = 'Qué es un CRM para WhatsApp, cuándo basta con la app WhatsApp Business, qué opciones hay para una pyme en México y cómo conectarlo sin perder clientes.';

const FAQ = [
  {
    q: '¿Hay un CRM para WhatsApp gratis?',
    a: 'La app WhatsApp Business es gratuita y trae etiquetas y respuestas rápidas, que hacen de CRM básico. También hay CRM con plan gratuito, como HubSpot, pero que un CRM sea gratis no significa que su conexión con WhatsApp lo sea: compruébalo en la página de precios antes de elegir.',
  },
  {
    q: '¿Puedo seguir usando mi mismo número de WhatsApp?',
    a: 'En muchos casos sí. Meta ofrece la llamada coexistencia, que permite usar la app WhatsApp Business y la plataforma de WhatsApp con el mismo número. No todos los proveedores la admiten, así que pregúntalo antes de contratar y no borres tu cuenta de la app.',
  },
  {
    q: '¿Un CRM para WhatsApp es lo mismo que un chatbot?',
    a: 'No. El CRM guarda quién te escribió, en qué quedaron y qué toca hacer. El chatbot responde mensajes de forma automática. Pueden trabajar juntos, pero puedes tener un CRM sin ningún chatbot.',
  },
  {
    q: '¿Cuánto cuesta un CRM para WhatsApp?',
    a: 'Depende de la herramienta, del número de personas que lo usan y de los mensajes que envíes: la suscripción del CRM y lo que Meta cobra por algunos mensajes de su plataforma van aparte de la instalación. Nuestra instalación de un CRM gratuito conectado al formulario de tu web cuesta 70 USD (1,380 MXN), pago único.',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'CRM para WhatsApp: guía para no perder clientes',
    author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Fundador', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' } },
    publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' },
    datePublished: '2026-12-03',
    dateModified: REVISIONES['/blog/crm-para-whatsapp'],
    description: DESCRIPCION,
    mainEntityOfPage: 'https://dastanxtech.com/blog/crm-para-whatsapp',
    image: 'https://dastanxtech.com/portadas/crm-para-whatsapp.png',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

export default function BlogPost() {
  return (
    <div className="theme-light">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader tone="light" />
      <main id="contenido">

      <article className="art">
        <p className="label-mono art-mb">Guía práctica · 3 de diciembre de 2026</p>
        <h1 className="art-h1">CRM para WhatsApp: guía para no perder clientes</h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Fundador de DASTAN X-TECH · 4 min de lectura
          </p>
        </div>

        <PortadaArticulo slug="crm-para-whatsapp" />

        <p className="art-entrada">
          Un CRM para WhatsApp es un sistema que <strong>guarda cada conversación junto a la ficha del cliente</strong>: quién escribió, qué pidió, en qué quedaron y cuándo toca volver a hablar. Si en tu negocio se quedan mensajes sin contestar o presupuestos sin seguimiento, eso es lo que viene a resolver.
        </p>

        <h2 className="art-h2">Primero: quizá te basta con WhatsApp Business</h2>
        <p className="art-p">
          La app WhatsApp Business es gratuita y ya incluye etiquetas («Nuevo», «Cotizado», «Pagado»), respuestas rápidas, mensajes de bienvenida y de ausencia, y un catálogo. Si contesta una sola persona y puedes revisar tus chats pendientes cada día, empieza por ahí y no pagues nada más.
        </p>

        <h2 className="art-h2">Señales de que ya necesitas un CRM</h2>
        <ul className="art-lista-mb">
          <li>Varias personas contestan el mismo número y no se sabe quién lleva cada cliente.</li>
          <li>Envías presupuestos y nadie recuerda volver a escribir.</li>
          <li>Los contactos de tu web, tus redes y tu WhatsApp están en sitios distintos.</li>
          <li>No sabes cuántas personas preguntaron este mes ni cuántas compraron.</li>
        </ul>

        <h2 className="art-h2">Las opciones, de menor a mayor</h2>
        <h3 className="art-h3">1. La app y una hoja de cálculo</h3>
        <p className="art-p">
          Etiquetas en WhatsApp y una hoja con nombre, qué pidió, estado y fecha del siguiente mensaje. Cuesta cero y te enseña qué datos usas de verdad antes de pagar una herramienta.
        </p>
        <h3 className="art-h3">2. Un CRM general</h3>
        <p className="art-p">
          Ordena contactos, ventas y tareas, vengan de donde vengan. HubSpot, por ejemplo, tiene un CRM gratuito, pero <a href="https://www.hubspot.com/company-news/hubspot-announces-general-availability-of-whatsapp-integration" className="text-link" target="_blank" rel="noopener noreferrer">su integración oficial con WhatsApp</a> se anunció para los planes Professional o superiores de Marketing Hub y Service Hub. Hay conectores de terceros, cada uno con su precio y sus límites.
        </p>
        <h3 className="art-h3">3. Un CRM construido alrededor de WhatsApp</h3>
        <p className="art-p">
          Herramientas como Kommo o Leadsales parten de la conversación: bandeja compartida entre tu equipo y un embudo donde cada chat avanza de etapa. Son de pago; compara el precio por usuario y qué incluye cada plan. No somos distribuidores de ninguna.
        </p>

        <h2 className="art-h2">Qué preguntar antes de contratar</h2>
        <ul className="art-lista-mb">
          <li><strong>¿Usa la plataforma oficial de WhatsApp?</strong> Los conectores no oficiales pueden acabar en el bloqueo de tu número.</li>
          <li><strong>¿Puedo conservar mi número y seguir usando la app?</strong> Pregunta por la coexistencia.</li>
          <li><strong>¿Qué se paga aparte?</strong> Usuarios, líneas, conectores y los mensajes que Meta cobra, sobre todo los que inicia tu negocio con plantillas.</li>
          <li><strong>¿Puedo llevarme mis contactos?</strong> Comprueba que puedas exportarlos si cambias de herramienta.</li>
        </ul>

        <h2 className="art-h2">Cómo ponerlo en marcha</h2>
        <ol className="art-lista-mb">
          <li>Escribe las etapas por las que pasa un cliente, con tres o cinco basta.</li>
          <li>Decide qué datos vas a guardar y quién responde cada conversación.</li>
          <li>Instala la herramienta en una cuenta a nombre de tu negocio.</li>
          <li>Conecta el formulario de tu web para que los contactos entren solos.</li>
          <li>Pruébalo dos semanas con clientes reales antes de añadir automatizaciones.</li>
        </ol>

        <h2 className="art-h2">Si prefieres que lo instalemos nosotros</h2>
        <p className="art-p">
          Instalamos un CRM gratuito en la cuenta de tu negocio y lo conectamos al formulario de tu web por 70 USD (1,380 MXN en México), pago único y con alcance cerrado, sin mantenimiento. Conectarlo además con tu WhatsApp depende de la herramienta y de tu número: te lo presupuestamos antes de empezar. Más detalles en <a href={ruta('servicios', 'es')} className="text-link">nuestros servicios</a>.
        </p>

        <h2 className="art-h2">Preguntas frecuentes</h2>
        {FAQ.map(({ q, a }) => (
          <div key={q}>
            <h3 className="art-h3">{q}</h3>
            <p className="art-p">{a}</p>
          </div>
        ))}

        <div className="art-cta">
          <p className="art-cta-texto">¿Quieres ordenar los contactos de tu negocio?</p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: 'Quiero información sobre un CRM para mi negocio' }))}
            type="button"
            className="btn btn-primary">
            Consultar por mi CRM
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" />
    </div>
  );
}
