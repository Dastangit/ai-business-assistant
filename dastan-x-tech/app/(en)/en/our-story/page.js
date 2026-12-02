'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Historia from '@/components/paginas/Historia';
import t from '@/contenido/historia.en';
import inicio from '@/contenido/inicio.en';

// /en/our-story: the design lives in components/paginas/Historia.jsx and the copy in contenido/historia.en.js
export default function HistoriaPage() {
  return <Historia t={t} equipo={inicio.equipo} lang="en" />;
}
