'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import AuditoriaGratis from '@/components/paginas/AuditoriaGratis';
import t from '@/contenido/auditoria-gratis.es';

// El diseño está en components/paginas/AuditoriaGratis.jsx y los textos en contenido/auditoria-gratis.es.js
export default function Page() {
  return <AuditoriaGratis t={t} lang="es" />;
}
