// Respuestas fijas de Lex para los botones de las guías: quien pulsa ahí ya se interesa por un servicio concreto.
// Guías sobre aparecer en la IA (y su caso real): Posicionamiento AEO.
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

// Botones de la guía «cuánto cuesta una página web»: quien la lee quiere una web, así que se le habla del Diseño web
// (precios de PRECIOS y MXN en app/api/chat/route.js)
const WEB = {
  es: 'Nuestro Diseño web cuesta 100 USD (1,970 MXN en México), precio cerrado: renovamos tu web o te la creamos desde cero, con tu marca real, tus servicios explicados y tu WhatsApp siempre visible. Está lista en menos de 48 horas desde que nos das tu marca y tus contenidos. Para empezar, escríbenos por WhatsApp al +16055003653.',
  en: 'Our Web Design is 100 USD, fixed price: we redo your website or build it from scratch, with your real brand, your services explained and your WhatsApp always in sight. It’s ready in under 48 hours from the moment you send us your brand and your content. To get started, message us on WhatsApp at +16055003653.',
};

export function respuestaWeb(lang = 'es') {
  return WEB[lang === 'en' ? 'en' : 'es'];
}
