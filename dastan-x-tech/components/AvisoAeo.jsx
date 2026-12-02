'use client';
import Link from 'next/link';
import { ruta } from '@/lib/i18n';
import { respuestaAeo } from '@/lib/lexAeo';

// Recuadro corto al principio de las guías sobre aparecer en la IA: quien busca esto ya se interesa por el servicio,
// así que lo ve sin tener que llegar al final. El botón abre a Lex con una respuesta fija sobre el Posicionamiento AEO.
const TEXTOS = {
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
};

export default function AvisoAeo({ lang = 'es' }) {
  const t = TEXTOS[lang] ?? TEXTOS.es;
  const abrir = () => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: { pregunta: t.pregunta, respuesta: respuestaAeo(lang) } }));
  return (
    <aside className="aviso-aeo" aria-label={t.titulo}>
      <p className="aviso-aeo-titulo">{t.titulo}</p>
      <p className="aviso-aeo-texto">{t.texto}</p>
      <div className="aviso-aeo-acciones">
        <Link href={ruta('aeo', lang)} className="text-link">{t.ver}</Link>
        <button type="button" className="btn btn-outline-light" onClick={abrir}>{t.preguntar}</button>
      </div>
    </aside>
  );
}
