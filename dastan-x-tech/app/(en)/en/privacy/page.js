'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Privacidad from '@/components/paginas/Privacidad';
import t from '@/contenido/privacidad.en';

// /en/privacy: same layout as /privacidad (components/paginas/Privacidad.jsx), text in contenido/privacidad.en.js
export default function PrivacyPage() {
  return <Privacidad t={t} lang="en" />;
}
