'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Privacidad from '@/components/paginas/Privacidad';
import t from '@/contenido/condiciones.es';

// /condiciones: mismo diseño que /privacidad (components/paginas/Privacidad.jsx), texto en contenido/condiciones.es.js
export default function CondicionesPage() {
  return <Privacidad t={t} lang="es" clave="condiciones" />;
}
