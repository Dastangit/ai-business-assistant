'use client';
import { usePathname } from 'next/navigation';
import ChatWidget from './ChatWidget';
import { claveDeRuta, idiomaDeRuta } from '@/lib/i18n';

// La página /vip (y /en/vip) ya monta su propio <ChatWidget couponApplied={...} /> para
// poder pasarle el estado del cupón VIP. Para no duplicar el widget ahí,
// este wrapper lo omite en el VIP y lo monta en el resto del sitio, en los dos idiomas
// (el idioma y la página salen de la URL con lib/i18n).
// En /admin (panel privado) tampoco se monta: taparía los datos.
// En las páginas de servicio el chat no muestra el botón del diagnóstico: quien llega ahí busca ese servicio.
// Diseño web y Auditoría lo ofrecen con el botón del final de la página; AEO no lo ofrece.
// Todas las páginas donde se monta son claras (la portada también, desde el rediseño editorial):
// el chat va en su versión clara, con el mismo violeta que la página (#7C3AED). El VIP monta el suyo, oscuro.
// Guías del blog sobre aparecer en la IA: quien las lee busca el Posicionamiento AEO, así que Lex se centra en ese servicio
// y no lo desvía al diagnóstico SEO gratis (igual que en la página del servicio).
// La guía «cuánto cuesta una página web» va con el Diseño web ('web').
const TEMA_AEO = new Set(['aeo', 'blogAeo', 'blogConsultorAeo', 'blogChatgpt', 'blogResultadosIa', 'blogAuditorAeo']);

export default function GlobalChatWidget() {
  const pathname = usePathname() || '/';
  const clave = claveDeRuta(pathname);
  if (clave === 'vip' || pathname.startsWith('/admin')) return null;
  let diagnostico = 'chat';
  if (TEMA_AEO.has(clave)) diagnostico = 'ninguno';
  else if (clave === 'blogPrecioWeb') diagnostico = 'web';
  else if (clave === 'disenoWeb' || clave === 'auditoria') diagnostico = 'final';
  return <ChatWidget diagnostico={diagnostico} lang={idiomaDeRuta(pathname)} tono="claro" />;
}
