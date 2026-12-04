'use client';
import { useEffect } from 'react';

// Microconversiones (SEO-001): cuenta los clics en enlaces de WhatsApp y de correo de toda la web,
// con la página donde ocurrieron, en Supabase (eventos_web). Sin cookies ni datos de la persona.
// Si la visita llega con UTM (?utm_source=youtube&utm_campaign=video), cuenta la visita y apunta la
// campaña en sus clics. Se recuerda en sessionStorage: se borra al cerrar la pestaña.
// sendBeacon sigue enviando aunque el clic saque al usuario de la página.
function enviar(evento) {
  const datos = JSON.stringify(evento);
  const blob = new Blob([datos], { type: 'application/json' });
  if (!navigator.sendBeacon?.('/api/eventos', blob)) {
    fetch('/api/eventos', { method: 'POST', body: datos, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
  }
}

// El almacenamiento puede estar bloqueado en el navegador: entonces no hay campaña y el resto sigue igual.
function leerCampana() {
  try { return sessionStorage.getItem('campana') || undefined; } catch { return undefined; }
}

export default function MedirContactos() {
  useEffect(() => {
    const url = new URLSearchParams(window.location.search);
    const fuente = url.get('utm_source');
    if (fuente) {
      const campana = [fuente, url.get('utm_campaign')].filter(Boolean).join(' / ');
      if (campana !== leerCampana()) {
        try { sessionStorage.setItem('campana', campana); } catch {}
        enviar({ tipo: 'visita_utm', pagina: window.location.pathname, campana });
      }
    }
    const alClic = (e) => {
      const enlace = e.target.closest?.('a[href]');
      if (!enlace) return;
      const href = enlace.getAttribute('href');
      const tipo = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'click_whatsapp'
        : href.startsWith('mailto:') ? 'click_email' : null;
      if (!tipo) return;
      enviar({ tipo, pagina: window.location.pathname, campana: leerCampana() });
    };
    document.addEventListener('click', alClic, { capture: true });
    return () => document.removeEventListener('click', alClic, { capture: true });
  }, []);
  return null;
}
