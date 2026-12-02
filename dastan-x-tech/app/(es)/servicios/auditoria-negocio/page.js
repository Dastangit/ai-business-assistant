'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Auditoria from '@/components/paginas/Auditoria';
import t from '@/contenido/auditoria.es';

// /servicios/auditoria-negocio: el diseño está en components/paginas/Auditoria.jsx y los textos en contenido/auditoria.es.js
export default function AuditoriaNegocioPage() {
  return <Auditoria t={t} lang="es" />;
}
