'use client';
// Cuerpo de la página como componente cliente: el texto va en el JS de la ruta y no se repite
// en la carga RSC (Semrush: proporción texto/HTML baja). Los metadatos siguen en page.js.
import Servicios from '@/components/paginas/Servicios';
import t from '@/contenido/servicios.es';

export default function Pagina() {
  return <Servicios t={t} lang="es" />;
}
