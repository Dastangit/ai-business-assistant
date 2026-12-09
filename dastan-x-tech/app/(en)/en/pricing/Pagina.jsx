'use client';
// Cuerpo de la página como componente cliente: el texto va en el JS de la ruta y no se repite
// en la carga RSC (Semrush: proporción texto/HTML baja). Los metadatos siguen en page.js.
import Precios from '@/components/paginas/Precios';
import t from '@/contenido/precios.en';

export default function Pagina() {
  return <Precios t={t} lang="en" />;
}
