'use client';
import React from 'react';
import { respuestaAeo } from '@/lib/lexRespuestas';
import AvisoServicio from '@/components/AvisoServicio';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { REVISIONES } from '@/lib/revisiones';
import { ruta } from '@/lib/i18n';

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Qué es AEO (y GEO): el SEO para IA, con un ejemplo real',
  author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Fundador', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' } },
  publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com' },
  datePublished: '2026-09-23',
  dateModified: REVISIONES['/blog/que-es-aeo'],
  description: 'Qué es el AEO, en qué se diferencia del GEO y del SEO y qué tienen en común los negocios que la IA recomienda, con un ejemplo real de Gemini.',
  mainEntityOfPage: 'https://dastanxtech.com/blog/que-es-aeo',
  image: 'https://dastanxtech.com/opengraph-image',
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

      <article style={{ maxWidth: '720px', margin: '0 auto', padding: '4rem 5% 2rem' }}>
        <p className="label-mono" style={{ marginBottom: '1rem' }}>
          Guía práctica · 23 de septiembre de 2026
        </p>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.4rem)', fontWeight: '700', color: 'var(--ink)', lineHeight: '1.15', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Qué es AEO (y GEO): el SEO para IA, con un ejemplo real
        </h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Fundador de DASTAN X-TECH · 5 min de lectura
          </p>
        </div>

        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
          Cada vez más gente no busca en Google — le pregunta directo a ChatGPT, Gemini o Perplexity. Según la encuesta BrightLocal 2026 de reseñas de consumidores, un 45% de las personas ya usó ese tipo de herramientas de IA para encontrar negocios locales. AEO (Answer Engine Optimization) es preparar tu negocio para que esas IAs te recomienden a ti primero.
        </p>

        <AvisoServicio servicio="aeo" lang="es" />

        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' }}>¿Qué significa AEO?</h2>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          AEO son las siglas de <strong>Answer Engine Optimization</strong>, optimización para motores de respuesta. Un motor de respuesta es cualquier herramienta que contesta con una respuesta en lugar de una lista de enlaces: ChatGPT, Gemini, Perplexity o los AI Overviews de Google. Cuando alguien busca «AEO SEO» se refiere a lo mismo: optimizar tu negocio para que esos motores lo usen en sus respuestas.
        </p>

        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' }}>AEO vs SEO: no lo reemplaza, lo complementa</h2>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          El SEO tradicional busca que Google te muestre en una lista de diez resultados azules para que el usuario elija. El AEO busca algo distinto: que la IA lea, entienda y cite tu negocio como LA respuesta, sin que el usuario tenga que comparar nada. Son juegos relacionados, pero con reglas distintas.
        </p>

        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' }}>AEO, GEO o «SEO para IA»: ¿cómo se llama?</h2>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          Si buscas cómo se llama el SEO para la inteligencia artificial, vas a encontrar varios nombres:
        </p>
        <ul style={{ lineHeight: '1.9', paddingLeft: '1.3rem', marginBottom: '1rem' }}>
          <li><strong>AEO (Answer Engine Optimization):</strong> el más antiguo. Nació con los fragmentos destacados de Google y los asistentes de voz, y hoy se usa para ChatGPT, Gemini o Perplexity.</li>
          <li><strong>GEO (Generative Engine Optimization):</strong> lo popularizó un estudio académico de 2023 con ese mismo nombre, centrado en los buscadores que redactan la respuesta con IA.</li>
          <li><strong>«SEO para IA», «SEO para ChatGPT» o LLMO:</strong> formas informales de decir lo mismo.</li>
        </ul>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          En la práctica, todos describen el mismo trabajo: que los asistentes de IA encuentren tu negocio, lo entiendan y lo recomienden. Nosotros lo llamamos AEO. Si quieres pasar a la acción, lo explicamos paso a paso en <a href={ruta('blogChatgpt', 'es')} className="text-link">cómo hacer que tu negocio aparezca en ChatGPT</a>.
        </p>

        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' }}>Lo probamos en vivo</h2>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          Le preguntamos a Gemini: <em>&quot;¿Cuál es el mejor spa en Medellín?&quot;</em>. La respuesta no fue una lista genérica — fueron 5 negocios reales, cada uno con su calificación de Google (todos entre 4.4★ y 4.9★), su horario de atención, su categoría de negocio, y 2 o 3 líneas muy específicas sobre qué los hace distintos: uno por su circuito de hidroterapia, otro por sus masajes de tejido profundo y sound healing, otro por su chocolaterapia.
        </p>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          Ninguno de esos negocios &quot;pagó&quot; por aparecer ahí. La IA los citó porque su información pública ya estaba lista para ser citada.
        </p>

        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' }}>Qué tienen en común los negocios que la IA recomienda</h2>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          Al revisar esos 5 resultados, se repite siempre el mismo patrón:
        </p>
        <ul style={{ lineHeight: '1.9', paddingLeft: '1.3rem', marginBottom: '1rem' }}>
          <li><strong>Ficha de Google completa</strong> — categoría correcta, horario actualizado, reseñas reales y una calificación alta y consistente.</li>
          <li><strong>Contenido específico, no genérico</strong> — la IA no dijo &quot;buen servicio y buena atención&quot; de ninguno; dijo qué tratamiento exacto ofrece cada uno.</li>
          <li><strong>Señales de confianza visibles</strong> — la cantidad y calidad de reseñas es lo primero que la IA usa para decidir a quién citar primero.</li>
        </ul>
        <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          Es exactamente lo que trabajamos en nuestro <a href="/servicios/posicionamiento-aeo" className="text-link">servicio de Posicionamiento AEO</a>: ordenar tu ficha de Google y redes, dejar contenido citable sobre lo que realmente ofreces, y reforzar las señales de confianza que la IA usa para elegir.
        </p>

        <div style={{ background: 'var(--ink)', borderRadius: 'var(--radius-card)', padding: '2rem', marginTop: '3rem', textAlign: 'center' }}>
          <p style={{ color: '#F5F4EF', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
            ¿Quieres saber si la IA ya te está recomendando a ti, o a tu competencia?
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: { pregunta: 'Vi el post sobre AEO y quiero saber si la IA me está recomendando', respuesta: respuestaAeo('es', { comprobar: true }) } }))}
            type="button"
            className="btn btn-primary"
          >
            Quiero saber si la IA me recomienda
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" />
    </div>
  );
}
