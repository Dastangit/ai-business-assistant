'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Privacidad from '@/components/paginas/Privacidad';
import t from '@/contenido/privacidad.es';

// /privacidad: el diseño está en components/paginas/Privacidad.jsx y el texto en contenido/privacidad.es.js
export default function PrivacidadPage() {
  return <Privacidad t={t} lang="es" />;
}
