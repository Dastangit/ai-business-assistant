'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Aeo from '@/components/paginas/Aeo';
import t from '@/contenido/aeo.es';

// /servicios/posicionamiento-aeo: el diseño está en components/paginas/Aeo.jsx y los textos en contenido/aeo.es.js
export default function PosicionamientoAeoPage() {
  return <Aeo t={t} lang="es" />;
}
