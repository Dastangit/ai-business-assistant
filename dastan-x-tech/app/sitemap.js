import { REVISIONES } from '@/lib/revisiones';
import { RUTAS, NO_INDEXABLES } from '@/lib/i18n';

const baseUrl = 'https://dastanxtech.com';
const PRIORIDAD = {
  inicio: ['weekly', 1], servicios: ['monthly', 0.9], precios: ['monthly', 0.9], disenoWeb: ['monthly', 0.8], disenoWebDentistas: ['monthly', 0.7], disenoWebTerapeutas: ['monthly', 0.7], disenoWebAbogados: ['monthly', 0.7], auditoria: ['monthly', 0.8], aeo: ['monthly', 0.8], auditoriaGratis: ['monthly', 0.8],
  blog: ['weekly', 0.6], blogAuditamos: ['monthly', 0.6], blog5Senales: ['monthly', 0.6], blogAeo: ['monthly', 0.6], blogAuditorAeo: ['monthly', 0.6], blogPrecioWeb: ['monthly', 0.6], blogConsultorAeo: ['monthly', 0.6], blogChatgpt: ['monthly', 0.6], blogGoogleMaps: ['monthly', 0.6], blogResultadosIa: ['monthly', 0.6], blogDiagnosticoSeo: ['monthly', 0.6], historia: ['yearly', 0.4], privacidad: ['yearly', 0.2], condiciones: ['yearly', 0.2],
};
const absoluta = (ruta) => `${baseUrl}${ruta === '/' ? '' : ruta}`;

// Cada página aparece en los dos idiomas, y cada entrada declara su pareja (hreflang en el sitemap)
export default function sitemap() {
  const paginas = Object.entries(RUTAS)
    .filter(([clave]) => !NO_INDEXABLES.includes(clave))
    .flatMap(([clave, r]) => ['es', 'en'].map((lang) => ({
      url: absoluta(r[lang]),
      lastModified: new Date(REVISIONES[r[lang]]),
      changeFrequency: PRIORIDAD[clave][0],
      priority: PRIORIDAD[clave][1],
      alternates: { languages: { es: absoluta(r.es), en: absoluta(r.en), 'x-default': absoluta(r.es) } },
    })));
  // Páginas sueltas, solo en español y sin pareja en inglés (sin hreflang):
  // la guía de CRM para WhatsApp (mercado México), el informe AEO real de nuestra web (public/ejemplo-informe-aeo.html)
  // y su diagnóstico SEO real (public/diagnostico-seo-dastanxtech.html)
  return [
    ...paginas,
    { url: `${baseUrl}/blog/crm-para-whatsapp`, lastModified: new Date(REVISIONES['/blog/crm-para-whatsapp']), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/ejemplo-informe-aeo`, lastModified: new Date(REVISIONES['/ejemplo-informe-aeo']), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/diagnostico-seo-dastanxtech`, lastModified: new Date(REVISIONES['/diagnostico-seo-dastanxtech']), changeFrequency: 'yearly', priority: 0.4 },
  ];
}
