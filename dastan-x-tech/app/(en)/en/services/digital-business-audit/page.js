'use client';
// Página cliente a propósito: el texto va en el JS de la ruta y no se repite en la carga RSC
// (Semrush: proporción texto/HTML baja). Los metadatos están en layout.js.
import Auditoria from '@/components/paginas/Auditoria';
import t from '@/contenido/auditoria.en';

// /en/services/digital-business-audit: same layout as /servicios/auditoria-negocio (components/paginas/Auditoria.jsx), copy in contenido/auditoria.en.js
export default function DigitalBusinessAuditPage() {
  return <Auditoria t={t} lang="en" />;
}
