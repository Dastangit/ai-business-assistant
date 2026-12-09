import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BotonChat from '@/components/BotonChat';
import { ruta } from '@/lib/i18n';
import inicioEs from '@/contenido/inicio.es';
import inicioEn from '@/contenido/inicio.en';

// /servicios y /en/services: el diseño vive aquí y los textos en contenido/servicios.<lang>.js
export default function Servicios({ t, lang }) {
  // Precio y viñetas salen de las tarjetas del inicio: una sola fuente para no desincronizarlos
  const delInicio = Object.fromEntries((lang === 'en' ? inicioEn : inicioEs).servicios.tarjetas.map((c) => [c.clave, c]));
  return (
    <div className="theme-light">
      <SiteHeader tone="light" lang={lang} />
      <main id="contenido">

      <header style={{ padding: '6rem 5% 3rem', textAlign: 'center' }}>
        <span className="label-mono">{t.etiqueta}</span>
        <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3rem)', fontWeight: '700', color: 'var(--ink)', margin: '1rem auto', letterSpacing: '-0.025em', lineHeight: '1.1', maxWidth: '900px' }}>
          {t.titulo}
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--ink-2)', maxWidth: '650px', margin: '0 auto' }}>
          {t.subtitulo}
        </p>
      </header>

      <section className="card-grid" style={{ padding: '2rem 5% 1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
        {t.tarjetas.map((s, i) => (
          <a key={s.clave} href={ruta(s.clave, lang)} className="service-card service-card--light">
            <span className="label-mono">{String(i + 1).padStart(2, '0')}</span>
            <h2 className="card-title">{s.title}</h2>
            <span className="card-price">{delInicio[s.clave].price}</span>
            <p className="card-text">{s.tagline}</p>
            <ul className="dot-list card-list">
              {delInicio[s.clave].items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <span className="card-link">{t.verDetalle}</span>
          </a>
        ))}
      </section>

      {/* BAJO PEDIDO: extras en texto pequeño, sin tarjetas ni precios, para no quitar peso a los tres servicios (los precios, en /precios).
          Se piden sueltos o se eligen dentro de la Membresía; deben coincidir con el chat (app/api/chat/route.js) y public/llms.txt.
          El id lo usa /precios para enlazar los servicios que no tienen página propia */}
      <section id="bajo-pedido" className="extras" style={{ padding: '2.5rem 5% 6rem', maxWidth: '1100px', margin: '0 auto' }}>
        <span className="label-mono">{t.extras.etiqueta}</span>
        <h2>{t.extras.titulo}</h2>
        {t.extras.grupos.map((g) => (
          <div key={g.titulo} className="extras-grupo">
            <h3>{g.titulo}</h3>
            <ul className="extras-list">
              {g.items.map((e) => (
                <li key={e.title}><span><strong>{e.title}:</strong> {e.text}</span></li>
              ))}
            </ul>
          </div>
        ))}
        <p className="extras-note">{t.extras.nota} <a href={ruta('precios', lang)} className="text-link">{t.extras.verPrecios}</a></p>
        <BotonChat mensaje={t.extras.mensajeChat} respuesta={t.extras.respuestaChat} className="btn btn-outline-light">{t.extras.boton}</BotonChat>
      </section>

      </main>
      <SiteFooter tone="light" lang={lang} />
    </div>
  );
}
