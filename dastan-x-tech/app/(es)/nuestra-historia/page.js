'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Historia from '@/components/paginas/Historia';
import t from '@/contenido/historia.es';
import inicio from '@/contenido/inicio.es';

// /nuestra-historia: el diseño está en components/paginas/Historia.jsx y el texto en contenido/historia.es.js
export default function HistoriaPage() {
  return <Historia t={t} equipo={inicio.equipo} lang="es" />;
}
