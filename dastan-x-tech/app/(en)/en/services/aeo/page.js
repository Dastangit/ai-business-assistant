'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Aeo from '@/components/paginas/Aeo';
import t from '@/contenido/aeo.en';

// /en/services/aeo: same layout as /servicios/posicionamiento-aeo (components/paginas/Aeo.jsx), copy in contenido/aeo.en.js
export default function AiSearchOptimizationPage() {
  return <Aeo t={t} lang="en" />;
}
