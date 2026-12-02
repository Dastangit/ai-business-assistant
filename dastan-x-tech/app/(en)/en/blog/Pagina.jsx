'use client';
// Cuerpo de la página como componente cliente: el texto va en el JS de la ruta y no se repite
// en la carga RSC (Semrush: proporción texto/HTML baja). Los metadatos siguen en page.js.
import BlogIndice from '@/components/paginas/BlogIndice';
import t from '@/contenido/blog.en';

export default function Pagina() {
  return <BlogIndice t={t} lang="en" />;
}
