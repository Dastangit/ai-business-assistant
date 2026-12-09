'use client';
import Link from 'next/link';
import { ruta } from '@/lib/i18n';
import { respuestaAeo, respuestaWeb } from '@/lib/lexRespuestas';

// Recuadro corto al principio de una guía con el servicio que busca quien la lee, para que lo vea sin llegar al final.
// servicio: 'aeo' (guías sobre aparecer en la IA) o 'web' (cuánto cuesta una página web).
// El botón abre a Lex con una respuesta fija sobre ese servicio (lib/lexRespuestas.js).
const TEXTOS = {
  aeo: {
    ruta: 'aeo',
    respuesta: respuestaAeo,
    es: {
      titulo: '¿Prefieres que lo hagamos por ti?',
      texto: 'Con el Posicionamiento AEO preparamos tu negocio para que ChatGPT, Gemini y Perplexity lo recomienden. 150 USD, precio cerrado.',
      ver: 'Ver el servicio →',
      preguntar: 'Preguntar a Lex',
      pregunta: '¿Cómo me ayudan a aparecer en la IA?',
    },
    en: {
      titulo: 'Rather have us do it for you?',
      texto: 'With AI Search Optimization (AEO) we get your business ready for ChatGPT, Gemini and Perplexity to recommend it. 150 USD, fixed price.',
      ver: 'See the service →',
      preguntar: 'Ask Lex',
      pregunta: 'How do you help me show up in AI?',
    },
  },
  web: {
    ruta: 'disenoWeb',
    respuesta: respuestaWeb,
    es: {
      titulo: 'Nuestro precio: 100 USD (1,970 MXN)',
      texto: 'Precio cerrado por una web nueva o renovada, con tu marca real y tu WhatsApp a la vista, lista en menos de 48 horas.',
      ver: 'Ver el Diseño web →',
      preguntar: 'Quiero mi web',
      pregunta: 'Quiero una web para mi negocio',
    },
    en: {
      titulo: 'Our price: 100 USD',
      texto: 'A fixed price for a new or redone website, with your real brand and your WhatsApp in sight, ready in under 48 hours.',
      ver: 'See Web Design →',
      preguntar: 'I want my website',
      pregunta: 'I want a website for my business',
    },
  },
};

export default function AvisoServicio({ servicio = 'aeo', lang = 'es' }) {
  const s = TEXTOS[servicio] ?? TEXTOS.aeo;
  const t = s[lang] ?? s.es;
  const abrir = () => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: { pregunta: t.pregunta, respuesta: s.respuesta(lang) } }));
  return (
    <aside className="aviso-aeo" aria-label={t.titulo}>
      <p className="aviso-aeo-titulo">{t.titulo}</p>
      <p className="aviso-aeo-texto">{t.texto}</p>
      <div className="aviso-aeo-acciones">
        <Link href={ruta(s.ruta, lang)} className="text-link">{t.ver}</Link>
        <button type="button" className="btn btn-outline-light" onClick={abrir}>{t.preguntar}</button>
      </div>
    </aside>
  );
}
