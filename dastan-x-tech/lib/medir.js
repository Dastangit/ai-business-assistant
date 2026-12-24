// Envío de eventos propios a /api/eventos (tabla eventos_web), desde el navegador. Sin cookies ni datos de la persona.
// sendBeacon sigue enviando aunque el clic saque al usuario de la página.
export function enviar(evento) {
  const datos = JSON.stringify(evento);
  const blob = new Blob([datos], { type: 'application/json' });
  if (!navigator.sendBeacon?.('/api/eventos', blob)) {
    fetch('/api/eventos', { method: 'POST', body: datos, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
  }
}

// El almacenamiento puede estar bloqueado en el navegador: entonces no hay campaña y el resto sigue igual.
export function leerCampana() {
  try { return sessionStorage.getItem('campana') || undefined; } catch { return undefined; }
}

// Cuenta una vez por visita que alguien abrió el chat desde el botón flotante. Los botones de las páginas que
// también abren el chat no cuentan: así se ve cuánto atrae el botón por sí solo.
export function contarAperturaChat() {
  try {
    if (sessionStorage.getItem('chat-abierto')) return;
    sessionStorage.setItem('chat-abierto', '1');
  } catch { /* sin almacenamiento, cuenta cada apertura */ }
  enviar({ tipo: 'abrir_chat', pagina: window.location.pathname, campana: leerCampana() });
}
