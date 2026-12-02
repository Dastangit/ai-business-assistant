// Logo maestro: monograma DX (D en el color del texto, X en violeta de marca).
// Dibujo fuente en public/logo.svg; variantes en public/marca/. Se pinta con dos máscaras
// (public/marca/dx-mascara-d.svg y dx-mascara-x.svg) en vez de SVG en línea: así el trazado
// no se repite en el HTML de cada página (Semrush: proporción texto/HTML baja). La D usa
// currentColor y la X la variable --brand-mark-x, así sirve sobre fondo oscuro y claro.
export function BrandMark({ className = '', title, size }) {
  const estilo = size ? { height: size, width: Math.round(size * 2.6) } : undefined;
  return (
    <span
      className={`brand-mark ${className}`.trim()}
      style={estilo}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <span className="brand-mark-d" />
      <span className="brand-mark-x" />
    </span>
  );
}

const BRAND_NAME = 'DASTAN X-TECH';

// Un solo nombre en todo el sitio: DASTAN X-TECH
export default function Brand({ href = '/', className = '', lang = 'es' }) {
  const content = (
    <>
      <BrandMark />
      <span>{BRAND_NAME}</span>
    </>
  );
  if (!href) return <span className={`brand ${className}`}>{content}</span>;
  return (
    <a href={href} className={`brand ${className}`} aria-label={lang === 'es' ? `${BRAND_NAME}, ir al inicio` : `${BRAND_NAME}, go to home page`}>
      {content}
    </a>
  );
}
