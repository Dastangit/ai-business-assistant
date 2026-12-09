import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BotonChat from '@/components/BotonChat';
import { ruta } from '@/lib/i18n';
import { rellenar } from '@/lib/rellenar';
import { PRECIOS, PESOS, pesos } from '@/lib/precios';

// /precios y /en/pricing: todos los servicios con su precio (decidido el 9-dic-2026), sin cupón.
// El diseño vive aquí, los textos en contenido/precios.<lang>.js y las cifras en lib/precios.js
const WHATSAPP = '16055003653';
const AHORRO_PACK = PRECIOS.web + PRECIOS.aeo + PRECIOS.auditoria - PRECIOS.pack;
const USD = { ...Object.fromEntries(Object.entries(PRECIOS).map(([k, v]) => [k, `${v} USD`])), ahorroPack: `${AHORRO_PACK} USD` };
const MXN = { ...PESOS, ahorroPack: pesos(AHORRO_PACK) };

// Enlace de cada servicio a la página que lo explica (clave de lib/i18n.js y ancla opcional)
export const enlaceServicio = (fila, lang) => ruta(fila.clave, lang) + (fila.ancla ? `#${fila.ancla}` : '');
export const precioUsd = (fila) => rellenar(fila.precio, USD);
export const textoUsd = (fila) => rellenar(fila.texto, USD);

export default function Precios({ t, lang }) {
  // Los pesos solo en español (mercado México); en inglés basta la nota del subtítulo
  const conPesos = lang === 'es';
  return (
    <div className="theme-light">
      <SiteHeader tone="light" lang={lang} />
      <main id="contenido">

      <header style={{ padding: '6rem 5% 2.5rem', textAlign: 'center' }}>
        <span className="label-mono">{t.etiqueta}</span>
        <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3rem)', fontWeight: '700', color: 'var(--ink)', margin: '1rem auto', letterSpacing: '-0.025em', lineHeight: '1.1', maxWidth: '900px' }}>
          {t.titulo}
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--ink-2)', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
          {t.subtitulo}
        </p>
      </header>

      {t.grupos.map((g) => (
        <section key={g.titulo} className="precios-grupo">
          <h2>{g.titulo}</h2>
          <ul className="precios-lista">
            {g.filas.map((f) => (
              <li key={f.nombre} className="precios-fila">
                <div>
                  <a href={enlaceServicio(f, lang)} className="precios-nombre">{f.nombre}</a>
                  <p className="precios-texto">{textoUsd(f)}</p>
                </div>
                <div className="precios-precio">
                  {precioUsd(f)}
                  {conPesos && f.precio.includes('{') && (
                    <span className="precios-mxn">{rellenar(t.enMexico, { precio: rellenar(f.precio, MXN) })}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="precios-grupo" style={{ padding: '3rem 5% 6rem' }}>
        <h2>{t.pago.titulo}</h2>
        <p className="precios-texto" style={{ fontSize: '16px', marginTop: '1rem' }}>
          {t.pago.texto} {t.pago.condicionesAntes} <a href={ruta('condiciones', lang)} className="text-link">{t.pago.condiciones}</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 20px', marginTop: '1.75rem' }}>
          <a
            href={`https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(t.cta.mensajeWhatsapp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-suave"
          >
            {t.cta.whatsapp}
          </a>
          <span style={{ color: 'var(--ink-2)', fontSize: '15px' }}>{t.cta.dudas}</span>
          <BotonChat mensaje={t.cta.mensajeLex} className="btn btn-outline-light">{t.cta.lex}</BotonChat>
        </div>
      </section>

      </main>
      <SiteFooter tone="light" lang={lang} />
    </div>
  );
}
