import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { ruta } from '@/lib/i18n';
import fotoDastan from '@/public/equipo/dastan-tamayo-dastanxtech.webp';
import fotoIsdiel from '@/public/equipo/isdiel-martinez-dastanxtech.webp';

// Nuestra historia (/nuestra-historia, /en/our-story): el diseño vive aquí y el texto en contenido/historia.<lang>.js.
// Mismo formato de lectura que las páginas legales; las fotos y los nombres salen de la portada (t.equipo de inicio)
const p = { lineHeight: '1.8', marginBottom: '1rem', fontSize: '1.1rem' };
const h2 = { fontSize: '1.4rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', margin: '2.2rem 0 0.8rem' };

export default function Historia({ t, equipo, lang }) {
  const fotos = [fotoDastan, fotoIsdiel];
  return (
    <div className="theme-light">
      <SiteHeader tone="light" lang={lang} />
      <main id="contenido">

      <article style={{ maxWidth: '720px', margin: '0 auto', padding: '4rem 5% 2rem' }}>
        <p className="label-mono" style={{ marginBottom: '1rem' }}>{t.etiqueta}</p>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.4rem)', fontWeight: '700', color: 'var(--ink)', lineHeight: '1.15', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          {t.titulo}
        </h1>
        {t.secciones.map((seccion, i) => (
          <section key={i}>
            {seccion.titulo && <h2 style={h2}>{seccion.titulo}</h2>}
            {seccion.parrafos.map((parrafo, j) => <p key={j} style={p}>{parrafo}</p>)}
          </section>
        ))}

        <div className="equipo equipo--par">
          {equipo.map((persona, i) => (
            <figure key={persona.nombre} className="equipo-ficha">
              <Image src={fotos[i]} alt={persona.alt} placeholder="blur" sizes="(max-width: 640px) 65vw, 360px" quality={90} className="equipo-foto" />
              <figcaption>
                <strong>{persona.nombre}</strong>
                <span>{persona.rol}</span>
                {persona.credencial && (persona.credencialUrl
                    ? <a className="credencial" href={persona.credencialUrl} target="_blank" rel="noopener">{persona.credencial}</a>
                    : <span className="credencial">{persona.credencial}</span>)}
              </figcaption>
            </figure>
          ))}
        </div>

        <p style={{ marginTop: '2.5rem' }}>
          <Link href={ruta('auditoriaGratis', lang)} className="btn btn-suave">{t.cta.texto}</Link>
        </p>

        <p style={{ marginTop: '2rem' }}>
          <Link href={ruta('inicio', lang)} className="text-link">{t.volver}</Link>
        </p>
      </article>

      </main>
      <SiteFooter tone="light" lang={lang} />
    </div>
  );
}
