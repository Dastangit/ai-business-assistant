'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Inicio from '@/components/paginas/Inicio';
import t from '@/contenido/inicio.es';

// Portada en español: el diseño está en components/paginas/Inicio.jsx y los textos en contenido/inicio.es.js
export default function Home() {
  return <Inicio t={t} lang="es" />;
}
