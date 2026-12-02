'use client';
// Cuerpo de la página como componente cliente: el texto va en el JS de la ruta y no se repite
// en la carga RSC (Semrush: proporción texto/HTML baja). Los metadatos siguen en page.js.
import DisenoWeb from '@/components/paginas/DisenoWeb';
import t from '@/contenido/diseno-web.es';

export default function Pagina() {
  return <DisenoWeb t={t} lang="es" />;
}
