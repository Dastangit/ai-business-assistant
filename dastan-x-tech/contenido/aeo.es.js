// Textos de /servicios/posicionamiento-aeo (español). Si cambias algo aquí, cambia lo mismo en aeo.en.js.
// Solo datos: nada de funciones (se pasan de servidor a cliente).
const t = {
  metadata: {
    // Mapa de palabras clave (26-nov-2026): «seo para ia» (ES 480) y «seo para chatgpt» (ES 320) van delante;
    // en España se dice GEO, no AEO. «consultor aeo» sigue en el título porque ya salimos por ella en Search Console.
    title: 'SEO para IA y ChatGPT: consultor GEO y AEO | DASTAN X-TECH',
    description: 'SEO para IA (GEO o AEO): preparamos tu negocio para que ChatGPT, Gemini y Perplexity lo recomienden. Ficha de Google, reseñas y web que la IA puede leer.',
    keywords: ['SEO para IA', 'SEO para ChatGPT', 'GEO', 'Posicionamiento en IA', 'Consultor AEO', 'Posicionamiento AEO', 'Generative Engine Optimization', 'Answer Engine Optimization'],
    ogTitle: 'SEO para IA y ChatGPT (GEO / AEO) | DASTAN X-TECH',
    ogDescription: 'Que ChatGPT, Gemini y Perplexity recomienden tu negocio directamente, no solo Google.',
  },
  servicioJsonLd: {
    name: 'Posicionamiento AEO',
    serviceType: 'SEO para IA: GEO y AEO (posicionamiento en motores de IA)',
    description: 'Optimizamos la estructura, contenido y señales de confianza de tu negocio para que motores de respuesta de IA como ChatGPT, Gemini y Perplexity lo recomienden directamente a sus usuarios.',
    areaServed: ['España', 'Colombia', 'México', 'Estados Unidos'],
  },
  hero: {
    etiqueta: 'Servicio · SEO para IA (GEO / AEO)',
    titulo: <>SEO para IA: que ChatGPT te <span className="accent-light">recomiende</span>, no solo Google.</>,
    texto: 'Cada vez más personas le preguntan directo a un asistente de IA «¿cuál es la mejor opción cerca de mí?» y confían en la respuesta sin visitar ninguna web. Como consultores de SEO para IA, preparamos tu negocio para ser esa respuesta.',
    mensajeChat: 'Quiero información sobre Posicionamiento AEO',
    boton: 'Consultar Posicionamiento AEO',
    tarjetaTitulo: 'Qué hacemos',
    tarjetaItems: ['Ficha de Google ordenada', 'Contenido citable por IA', 'Reseñas y señales de confianza'],
  },
  // Qué es el AEO: para quien quiere entenderlo antes de consultar, con el ejemplo real del blog al final
  queEs: {
    etiqueta: 'Qué es el SEO para IA',
    titulo: <>¿Qué es el <span className="accent-light">SEO para IA</span>?</>,
    parrafos: [
      'La forma en que las personas buscan información, productos y servicios ha cambiado. Las listas de enlaces de siempre están dando paso a motores de respuesta y asistentes de inteligencia artificial como ChatGPT, Gemini, Perplexity o Claude. Si tu web no está preparada para que la IA la entienda, tu negocio corre el riesgo de quedar invisible para millones de personas.',
      'El SEO para IA es el siguiente paso después del SEO tradicional, sin sustituirlo. En España se le suele llamar GEO (Generative Engine Optimization, optimización para motores generativos) y en Latinoamérica y Estados Unidos, AEO (Answer Engine Optimization, optimización para motores de respuesta): es el mismo trabajo. En lugar de optimizar tu web solo para aparecer en los buscadores y conseguir clics, ordena tu información para que los asistentes y agentes de IA la lean, la entiendan y recomienden tu marca cuando alguien les hace una pregunta directa.',
      'El SEO para ChatGPT es la parte más buscada: que, cuando alguien le pide a ChatGPT una recomendación de tu sector, tu negocio salga en la respuesta. ChatGPT no tiene un ranking que se pueda comprar; arma sus respuestas con lo que encuentra en internet sobre ti (tu web, tu ficha de Google, tus reseñas y lo que dicen otros sitios). Lo mismo vale para Gemini, Perplexity, Copilot y Claude, así que el trabajo sirve para todos.',
    ],
    razonesTitulo: 'Por qué importa para tu negocio',
    // Sin prometer resultados, como el resto de la web.
    // Las reservas y compras con agentes de IA no entran en el AEO: se hacen con la Membresía de Implementación
    razones: [
      { titulo: 'Recomendación directa', texto: 'Cuando un cliente potencial le pide a una IA las mejores empresas o servicios de tu sector, el AEO te prepara para ser la respuesta recomendada.' },
      { titulo: 'Adaptación a agentes de IA', texto: 'Ordenamos la estructura de tu web para que los asistentes entiendan con exactitud tu catálogo, tus precios y tus servicios, sin errores ni ambigüedades.' },
      { titulo: 'Reservas y compras desde el chat', etiqueta: 'Con la Membresía', texto: 'Preparamos tu negocio para que los agentes de IA puedan gestionar reservas o compras en nombre de tus clientes, directamente desde el chat. Esto se hace aparte, con la Membresía de Implementación.' },
      { titulo: 'Visibilidad a largo plazo', texto: 'A medida que más búsquedas se hacen preguntándole a una IA, el AEO ayuda a que tu marca siga siendo relevante y siga captando clientes.' },
    ],
    cita: 'En la web del futuro no basta con que te vean las personas: tu negocio tiene que ser comprendido y recomendado por las máquinas.',
    enlaceArticulo: 'Mira un ejemplo real: le preguntamos a Gemini por el mejor spa de Medellín →',
    enlaceConsultor: '¿Qué hace un consultor AEO? Te lo contamos paso a paso →',
  },
  ventajas: {
    titulo: <>Preparados para la <span className="accent-light">era de las respuestas</span></>,
    items: [
      { titulo: 'Consistencia en todas partes', texto: 'Ordenamos y verificamos tu ficha de Google y tus redes para que la información sea clara y coherente — la base que usa la IA para confiar en un negocio.' },
      { titulo: 'Contenido que la IA puede citar', texto: 'Estructuramos servicios, preguntas frecuentes, horarios y precios en un formato que los motores de IA pueden leer y citar directamente al recomendarte.' },
      { titulo: 'Lista para los agentes de IA', texto: <>Pasamos tu web por <a href="https://isitagentready.com" target="_blank" rel="noopener noreferrer" className="text-link">Is It Agent Ready</a>, la prueba gratuita de Cloudflare que puntúa de 0 a 100 si los agentes de IA pueden encontrar y leer tu web, y corregimos lo que le baja la nota: robots.txt, sitemap, versión en texto para la IA y reglas para sus bots.</> },
    ],
  },
  // Informe real: el del auditor con nuestra propia web (public/ejemplo-informe-aeo.html)
  informe: {
    etiqueta: 'Ejemplo real',
    titulo: 'Así es el informe que recibes',
    texto: 'Pasamos nuestra propia web por el auditor AEO. Este es el informe tal cual lo recibe un cliente: la nota, las 8 preguntas que se hace la IA, el antes y el después y la prueba de cada hallazgo.',
    boton: 'Ver un informe real',
    enlaceArticulo: 'Lee cómo pasamos de 94 a 97 →',
  },
  faqTitulo: 'Preguntas frecuentes',
  faq: [
    { q: '¿Qué es exactamente el Posicionamiento AEO?', a: 'Answer Engine Optimization: preparar tu negocio para que asistentes de IA como ChatGPT, Gemini o Perplexity te recomienden directamente cuando alguien pregunta “¿cuál es la mejor opción cerca de mí?”, sin que la persona visite ninguna web.' },
    { q: '¿Por qué contratar un consultor AEO?', a: 'Porque la IA solo recomienda negocios cuya información es clara y coherente en todas partes, y saber qué revisa cada asistente lleva tiempo. Un consultor AEO hace ese trabajo por ti: ordena tu ficha de Google y tus redes, prepara tu web para que la IA la lea y te dice qué falta, sin prometerte resultados que nadie puede garantizar.' },
    { q: '¿Reemplaza al SEO tradicional?', a: 'No, lo complementa. Sigues apareciendo en Google como siempre, y además en las respuestas que dan los motores de IA.' },
    { q: '¿Cuánto tarda en dar resultados?', a: 'Depende de cuánta información pública y consistente tenga tu negocio hoy — por eso empezamos ordenando tu ficha de Google y tus redes antes que nada.' },
    { q: '¿Cuánto cuesta?', a: '150 USD, en un solo pago y sin cuota mensual. Necesita una web en buen estado: si la tuya no lo está, el Pack completo (Diseño web + Auditoría Completa + AEO) cuesta 400 USD. Es un precio cerrado: si necesitas algo que no está incluido, te lo decimos antes de empezar.' },
    // Precios de mercado vistos en las respuestas de ChatGPT el 18-nov-2026 (desde 199 hasta 5.000 USD al mes). Sin nombrar a nadie
    { q: '¿Cómo comprueban que la IA puede leer mi web?', a: 'Con Is It Agent Ready, la prueba gratuita de Cloudflare que mide de 0 a 100 si los agentes de IA pueden encontrar y leer tu web: te enseñamos la nota antes y después del trabajo. También pasamos tu web por la prueba de resultados enriquecidos de Google, para comprobar que tus servicios, horarios y precios se leen bien. No prometemos una nota concreta ni que la IA te nombre en una fecha: comprobamos que tu información está lista para que pueda hacerlo.' },
    { q: '¿Por qué un solo pago y no una cuota mensual?', a: 'Muchas consultoras AEO cobran una cuota mensual: en noviembre de 2026 vimos precios publicados desde unos 200 hasta 5.000 USD al mes. Nosotros dejamos el trabajo de base hecho por un precio cerrado: ficha de Google y redes coherentes, contenido que la IA puede citar y la web lista para sus robots. Si después quieres que sigamos trabajando contigo cada semana, existe la Membresía de Implementación, sin permanencia.' },
    { q: '¿Puedo reclamar mi negocio dentro de ChatGPT?', a: 'Desde noviembre de 2026, OpenAI deja reclamar negocios en ChatGPT con su Business Hub, todavía en beta. Por ahora los negocios locales solo pueden reclamar fichas que ya existen en Estados Unidos, y los negocios en línea pueden pedir que se añadan. Al revisar tu caso te decimos si el tuyo puede hacerlo y cómo.' },
    { q: '¿Es lo mismo el SEO para IA, el GEO y el AEO?', a: 'Sí. «SEO para IA», GEO (Generative Engine Optimization) y AEO (Answer Engine Optimization) son nombres distintos para el mismo trabajo: que los asistentes de IA encuentren tu negocio, lo entiendan y lo recomienden. En España se usa más GEO; en Latinoamérica y Estados Unidos, AEO.' },
    { q: '¿Qué es el SEO para ChatGPT?', a: 'Es preparar tu negocio para que ChatGPT lo nombre cuando alguien le pide una recomendación de tu sector. No se paga para salir: ChatGPT responde con la información pública que encuentra sobre ti, así que se trabaja esa información para que sea clara, coherente y fácil de citar.' },
    { q: '¿Trabajan con negocios de España?', a: 'Sí. El trabajo se hace en remoto, así que da igual dónde esté tu negocio: España, México, Colombia o Estados Unidos. El precio es el mismo; desde fuera de México se paga en USD por PayPal o transferencia.' },
    { q: '¿Funciona para cualquier tipo de negocio?', a: 'Sí, siempre que haya una base sólida por fuera: una web clara y una ficha de Google ordenada. Si todavía no la tienes, empezamos por ahí con el Diseño web o con el Pack completo.' },
  ],
  cierre: {
    titulo: '¿Listo para que la IA recomiende tu negocio?',
    texto: 'Te adelantas a una tendencia que ya está en marcha, en lugar de reaccionar cuando tu competencia ya la domine. Escríbenos y te respondemos lo antes posible.',
    boton: 'Consultar Posicionamiento AEO',
    mensajeChat: 'Quiero información sobre Posicionamiento AEO',
    whatsappTexto: 'Hola, vi la página de Posicionamiento AEO y quiero más información.',
    whatsappEnlace: 'o escríbenos por WhatsApp →',
  },
};

export default t;
