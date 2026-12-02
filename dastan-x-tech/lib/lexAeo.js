// Respuestas fijas de Lex para los botones de las guías sobre aparecer en la IA (y su caso real).
// Quien pulsa ahí ya se interesa por el Posicionamiento AEO: se le contesta directo sobre ese servicio,
// sin pasar por la IA y sin desviarlo al diagnóstico SEO gratis. El precio debe coincidir con PRECIOS de app/api/chat/route.js.
const SERVICIO = {
  es: 'Eso es justo lo que hacemos en el Posicionamiento AEO (SEO para IA): ordenamos tu ficha de Google y tus redes para que digan lo mismo, preparamos tu web para que ChatGPT, Gemini y Perplexity puedan leerla y citarla, y reforzamos tus reseñas. Cuesta 150 USD, precio cerrado. Para ver tu caso o contratarlo, escríbenos por WhatsApp al +16055003653.',
  en: "That's exactly what our AI Search Optimization (AEO) does: we align your Google Business Profile and your social profiles so they say the same thing, prepare your website so ChatGPT, Gemini and Perplexity can read and cite it, and strengthen your reviews. It's 150 USD, fixed price. To look at your case or get started, message us on WhatsApp at +16055003653.",
};
const COMPROBAR = {
  es: 'Puedes comprobarlo ahora mismo: pregúntale a ChatGPT o a Gemini «¿qué [tu tipo de negocio] me recomiendas en [tu ciudad]?». Si no sales, o salen datos viejos, ',
  en: 'You can check right now: ask ChatGPT or Gemini "which [your type of business] do you recommend in [your city]?". If you don\'t show up, or the details are outdated, ',
};

// comprobar: la respuesta empieza explicando cómo ver si la IA ya te recomienda (botones del tipo «¿me recomienda la IA?»)
export function respuestaAeo(lang = 'es', { comprobar = false } = {}) {
  const l = lang === 'en' ? 'en' : 'es';
  if (!comprobar) return SERVICIO[l];
  const s = SERVICIO[l];
  return COMPROBAR[l] + s.charAt(0).toLowerCase() + s.slice(1);
}
