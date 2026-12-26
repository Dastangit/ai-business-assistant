'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { idiomaDeRuta, rutaEquivalente, claveDeRuta, conAncla } from '@/lib/i18n';

const CLAVE = 'aviso-idioma-cerrado-en'; // cuándo se cerró: vuelve a salir pasados 30 días
const DESCANSO = 30 * 24 * 60 * 60 * 1000;
const TEXTOS = {
  en: { texto: 'This page is also in English.', enlace: 'View in English', cerrar: 'Close' },
  es: { texto: 'Esta página también está en español.', enlace: 'Ver en español', cerrar: 'Cerrar' },
};

// El primero de los idiomas del navegador que tengamos; quien no tiene ninguno (francés, alemán…) recibe inglés
function idiomaPreferido() {
  const lista = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
  return lista.map((l) => l.toLowerCase().slice(0, 2)).find((l) => l === 'es' || l === 'en') || 'en';
}

// Si el navegador está en el otro idioma, un mensaje flotante lo ofrece y señala el selector ES | EN de la cabecera
// (components/SiteHeader.jsx). No mueve el contenido y nunca redirige.
// En /vip no sale: a la propuesta se llega con un enlace ya en el idioma del cliente.
// Tampoco en páginas sin pareja en el otro idioma (/admin, 404).
export default function AvisoIdioma() {
  const pathname = usePathname() || '/';
  const [destino, setDestino] = useState(null);

  useEffect(() => {
    const clave = claveDeRuta(pathname);
    if (!clave || clave === 'vip') return;
    let cerrado = false;
    try { cerrado = Date.now() - Number(localStorage.getItem(CLAVE)) < DESCANSO; } catch { /* almacenamiento bloqueado: se vuelve a mostrar */ }
    if (cerrado) return;
    const prefiere = idiomaPreferido();
    // Se decide en el navegador (idioma y almacenamiento solo existen ahí); antes de montar no se pinta nada
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDestino(prefiere !== idiomaDeRuta(pathname) ? prefiere : null);
  }, [pathname]);

  if (!destino) return null;
  const t = TEXTOS[destino];
  const cerrar = () => {
    try { localStorage.setItem(CLAVE, String(Date.now())); } catch { /* sin almacenamiento: solo se cierra ahora */ }
    setDestino(null);
  };
  return (
    <div className={`aviso-idioma aviso-idioma--${destino}`} lang={destino} role="region" aria-label={t.texto}>
      <span>{t.texto}</span>
      <a href={rutaEquivalente(pathname)} hrefLang={destino} onClick={conAncla}>{t.enlace} →</a>
      <button type="button" onClick={cerrar} aria-label={t.cerrar}>✕</button>
    </div>
  );
}
