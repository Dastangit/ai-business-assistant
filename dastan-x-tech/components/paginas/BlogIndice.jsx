import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { ruta } from '@/lib/i18n';

// Índice del blog (/blog y /en/blog): cada idioma lista sus propios artículos (contenido/blog.<lang>.js)
export default function BlogIndice({ t, lang }) {
  return (
    <div className="theme-light">
      <SiteHeader tone="light" lang={lang}/>
      <main id="contenido">

      <header className="blog-indice-cabecera">
        <h1 className="blog-indice-h1">{t.titulo}</h1>
        <p className="blog-indice-intro">
          {t.subtitulo}
        </p>
      </header>

      <section className="blog-indice-lista">
        {t.posts.map((post) => (
          <a
            key={post.clave || post.href}
            // href: artículos sin pareja en el otro idioma (no están en RUTAS)
            href={post.href || ruta(post.clave, lang)}
            className="blog-indice-entrada"
          >
            <p className="label-mono blog-indice-fecha">{post.date}</p>
            <h2 className="blog-indice-h2">{post.title}</h2>
            <p className="blog-indice-resumen">{post.excerpt}</p>
          </a>
        ))}
      </section>

      </main>
      <SiteFooter tone="light" lang={lang}/>
    </div>
  );
}
