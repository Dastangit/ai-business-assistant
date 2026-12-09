// Tabla única de rutas por idioma. De aquí salen el selector ES | EN, el aviso de idioma,
// las etiquetas hreflang y el sitemap. Para añadir una página: una clave nueva con sus dos rutas.

export const RUTAS = {
  inicio: { es: '/', en: '/en' },
  servicios: { es: '/servicios', en: '/en/services' },
  precios: { es: '/precios', en: '/en/pricing' },
  disenoWeb: { es: '/servicios/diseno-web', en: '/en/services/web-design' },
  disenoWebDentistas: { es: '/servicios/diseno-web/clinicas-dentales', en: '/en/services/web-design/dentists' },
  disenoWebTerapeutas: { es: '/servicios/diseno-web/psicologos', en: '/en/services/web-design/therapists' },
  disenoWebAbogados: { es: '/servicios/diseno-web/abogados', en: '/en/services/web-design/lawyers' },
  auditoria: { es: '/servicios/auditoria-negocio', en: '/en/services/digital-business-audit' },
  aeo: { es: '/servicios/posicionamiento-aeo', en: '/en/services/aeo' },
  auditoriaGratis: { es: '/auditoria-web-gratis', en: '/en/free-website-audit' },
  blog: { es: '/blog', en: '/en/blog' },
  blogAuditamos: { es: '/blog/auditamos-nuestra-propia-web', en: '/en/blog/we-audited-our-own-website' },
  blog5Senales: { es: '/blog/5-senales-web-cuesta-clientes', en: '/en/blog/5-signs-your-website-is-losing-customers' },
  blogAeo: { es: '/blog/que-es-aeo', en: '/en/blog/what-is-aeo' },
  blogAuditorAeo: { es: '/blog/perfeccionamos-nuestra-web-auditor-aeo', en: '/en/blog/our-website-through-our-aeo-auditor' },
  blogPrecioWeb: { es: '/blog/cuanto-cuesta-una-pagina-web', en: '/en/blog/how-much-does-a-website-cost' },
  blogConsultorAeo: { es: '/blog/que-hace-un-consultor-aeo', en: '/en/blog/what-does-an-aeo-consultant-do' },
  blogDiagnosticoSeo: { es: '/blog/nuestra-web-diagnostico-seo', en: '/en/blog/our-website-seo-report' },
  blogResultadosIa: { es: '/blog/como-aparecer-en-resultados-de-ia', en: '/en/blog/how-to-appear-in-ai-search-results' },
  blogGoogleMaps: { es: '/blog/como-aparecer-en-google-maps', en: '/en/blog/how-to-show-up-on-google-maps' },
  blogChatgpt: { es: '/blog/como-aparecer-en-chatgpt', en: '/en/blog/how-to-show-up-in-chatgpt' },
  historia: { es: '/nuestra-historia', en: '/en/our-story' },
  privacidad: { es: '/privacidad', en: '/en/privacy' },
  condiciones: { es: '/condiciones', en: '/en/terms' },
  vip: { es: '/vip', en: '/en/vip' },
};

// Fuera del sitemap y de los buscadores (propuestas privadas)
export const NO_INDEXABLES = ['vip'];

export const ruta = (clave, lang) => RUTAS[clave][lang];

const limpiar = (pathname) => {
  const sinExtras = String(pathname || '/').split(/[?#]/)[0];
  return sinExtras.length > 1 ? sinExtras.replace(/\/+$/, '') : sinExtras;
};

export function idiomaDeRuta(pathname) {
  const p = limpiar(pathname);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'es';
}

export function claveDeRuta(pathname) {
  const p = limpiar(pathname);
  for (const [clave, r] of Object.entries(RUTAS)) {
    if (r.es === p || r.en === p) return clave;
  }
  return null;
}

// La misma página en el otro idioma (conserva el ancla); si no tiene pareja, la portada del otro idioma
export function rutaEquivalente(pathname) {
  const lang = idiomaDeRuta(pathname);
  const otro = lang === 'es' ? 'en' : 'es';
  const clave = claveDeRuta(pathname);
  if (!clave) return ruta('inicio', otro);
  const ancla = String(pathname).includes('#') ? '#' + String(pathname).split('#')[1] : '';
  return ruta(clave, otro) + ancla;
}

// usePathname no trae el ancla: al pulsar el enlace se le añade la de la URL actual
// (las secciones usan el mismo id en los dos idiomas). Además guarda por dónde iba la lectura,
// para que components/RestaurarScroll.jsx deje la otra versión en el mismo sitio y no al principio
export function conAncla(evento) {
  const { hash } = window.location;
  if (hash) evento.currentTarget.href = evento.currentTarget.href.split('#')[0] + hash;
  guardarScroll(new URL(evento.currentTarget.href, window.location.href).pathname);
}

// Los dos idiomas tienen la misma estructura: el punto de lectura es el último bloque que ya pasó
// bajo la cabecera, más lo que se ha bajado dentro de él. Si no cuadra, se usa la proporción de la página
export const CLAVE_SCROLL = 'scroll-cambio-idioma';
export const ANCLAS_SCROLL = 'main :is(section, article, h1, h2, h3)';
function guardarScroll(destino) {
  try {
    const bloques = [...document.querySelectorAll(ANCLAS_SCROLL)];
    let i = -1;
    bloques.forEach((b, n) => { if (b.getBoundingClientRect().top <= 90) i = n; });
    const dentro = i >= 0 ? 90 - bloques[i].getBoundingClientRect().top : 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    sessionStorage.setItem(CLAVE_SCROLL, JSON.stringify({
      destino, i, dentro, total: bloques.length, proporcion: max > 0 ? window.scrollY / max : 0, hora: Date.now(),
    }));
  } catch { /* sin almacenamiento: la otra versión se abre arriba, como antes */ }
}

// Para metadata.alternates: canonical propio + hreflang (x-default = español)
export function alternates(clave, lang) {
  return {
    canonical: ruta(clave, lang),
    languages: { es: ruta(clave, 'es'), en: ruta(clave, 'en'), 'x-default': ruta(clave, 'es') },
  };
}
