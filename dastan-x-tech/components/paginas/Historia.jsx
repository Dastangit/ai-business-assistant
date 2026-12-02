import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { ruta } from '@/lib/i18n';
import fotoDastan from '@/public/equipo/dastan-tamayo-dastanxtech.webp';
import fotoIsdiel from '@/public/equipo/isdiel-martinez-dastanxtech.webp';

// Nuestra historia (/nuestra-historia, /en/our-story): el diseño vive aquí y el texto en contenido/historia.<lang>.js.
// Mismo formato de lectura que las páginas legales; las fotos y los nombres salen de la portada (t.equipo de inicio)
// Estilos en globals.css (.historia-h2, .historia-p y las .art-* de los artículos)

export default function Historia({ t, equipo, lang }) {
  const fotos = [fotoDastan, fotoIsdiel];
  return (
    <div className="theme-light">
      <SiteHeader tone="light" lang={lang} />
      <main id="contenido">

      <article className="art">
        <p className="label-mono art-mb">{t.etiqueta}</p>
        <h1 className="art-h1">
          {t.titulo}
        </h1>
        {t.secciones.map((seccion, i) => (
          <section key={i}>
            {seccion.titulo && <h2 className="historia-h2">{seccion.titulo}</h2>}
            {seccion.parrafos.map((parrafo, j) => <p key={j} className="historia-p">{parrafo}</p>)}
          </section>
        ))}

        <div className="equipo equipo--par">
          {equipo.map((persona, i) => (
            <figure key={persona.nombre} className="equipo-ficha">
              <Image src={fotos[i]} alt={persona.alt} sizes="(max-width: 640px) 65vw, 360px" quality={90} className="equipo-foto" />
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

        <p className="historia-mt-25">
          <Link href={ruta('auditoriaGratis', lang)} className="btn btn-suave">{t.cta.texto}</Link>
        </p>

        <p className="historia-mt-2">
          <Link href={ruta('inicio', lang)} className="text-link">{t.volver}</Link>
        </p>
      </article>

      </main>
      <SiteFooter tone="light" lang={lang} />
    </div>
  );
}
