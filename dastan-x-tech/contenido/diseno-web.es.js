// Textos de /servicios/diseno-web (español). Si cambias algo aquí, cambia lo mismo en diseno-web.en.js.
// Solo datos: nada de funciones (se pasan de servidor a cliente).
const t = {
  metadata: {
    title: 'Diseño web para negocios y pymes | DASTAN X-TECH',
    description: 'Diseño web para negocios y pymes: tu marca real, tus servicios, tus precios y tu WhatsApp a un toque, lista para Google y para la IA.',
    keywords: ['Diseño web para pymes', 'Diseño web para negocios locales', 'Diseño web profesional', 'Posicionamiento AEO'],
    ogTitle: 'Diseño web para negocios y pymes | DASTAN X-TECH',
    ogDescription: 'Diseño de páginas web para negocios y pymes, optimizadas para SEO local y motores de respuesta AEO.',
  },
  servicioJsonLd: {
    name: 'Diseño web',
    serviceType: 'Diseño y desarrollo web para pymes',
    description: 'Renovamos la página web de negocios y pymes con arquitectura optimizada para SEO local y motores de respuesta de IA (AEO), manteniendo la marca real del cliente.',
    areaServed: ['Colombia', 'México', 'Estados Unidos'],
  },
  hero: {
    etiqueta: 'Servicio · Diseño web',
    titulo: <>Diseño web para negocios, con tu marca y tu <span className="accent-light">WhatsApp</span> a un toque.</>,
    texto: 'Renovamos la web de tu negocio: tus servicios explicados, tus precios claros y tu WhatsApp siempre visible. Con la estructura que Google y los asistentes de IA necesitan para entender qué ofreces.',
    mensajeChat: 'Quiero información sobre Diseño Web para mi negocio',
    boton: 'Consultar proyecto',
    tarjetaTitulo: 'Qué recibes',
    tarjetaItems: ['Diagnóstico de tu web actual', 'Web nueva, rápida y adaptada al móvil', 'Lista para Google y para la IA'],
    verCaso: 'Ver un ejemplo real ↓',
  },
  caso: {
    etiqueta: 'Ejemplo real',
    titulo: <>De su Instagram <span className="accent-light">a su web</span></>,
    intro: 'Succulento es un restaurante de Guadalajara especializado en buffet y banquetes para eventos. A partir de su Instagram (sus fotos, sus servicios y sus datos de contacto) le preparamos esta propuesta de web. Hacemos lo mismo con tu negocio.',
    items: [
      'Con tu marca, tus servicios y tus textos reales: no inventamos nada.',
      'Teléfono y WhatsApp a un toque desde el primer segundo.',
      'Ábrela también en el móvil: es donde la mayoría la va a ver.',
    ],
    boton: 'Ver la web de Succulento ↗',
    url: 'https://superb-mandazi-9c722d.netlify.app/',
    propia: 'Nuestra propia web también es un ejemplo: el diseño que estás viendo es el de dastanxtech.com, hecho por nosotros.',
  },
  ventajas: {
    titulo: <>Más que una <span className="accent-light">web bonita</span></>,
    items: [
      { titulo: 'Preparada para Google y la IA', texto: <>Estructuramos el código y el contenido para que Google y los asistentes de IA entiendan qué ofreces, dónde y a qué precio: la base para que te encuentren y te recomienden. Lo aplicamos primero a nuestra web: <a href="/blog/nuestra-web-diagnostico-seo" className="text-link">de 77 a 92 en nuestro diagnóstico SEO</a>.</> },
      { titulo: 'Y si quieres, un asistente que no deja escapar a nadie', texto: 'Opcional: responde las dudas de tus clientes a cualquier hora y guarda su nombre y su WhatsApp para que los contactes al día siguiente. Pruébalo en esta misma página.' },
      { titulo: 'Y después de publicarla, la cuidamos', texto: 'Con el mantenimiento web revisamos cada mes en Search Console cómo te encuentra Google, corregimos los errores que aparezcan y hacemos los pequeños cambios que necesites. Te mandamos los datos, no promesas.' },
      { titulo: 'Pensada para tu sector', texto: <>Cada sector necesita cosas distintas en su web. Lo explicamos en detalle para <a href="/servicios/diseno-web/clinicas-dentales" className="text-link">clínicas dentales</a>, para <a href="/servicios/diseno-web/psicologos" className="text-link">psicólogos y terapeutas</a> y para <a href="/servicios/diseno-web/abogados" className="text-link">abogados y despachos</a>.</> },
    ],
  },
  caminos: {
    titulo: <>Dos formas de <span className="accent-light">empezar</span></>,
    items: [
      { etiqueta: 'Web nueva', titulo: 'Renovamos tu web o te la creamos desde cero', texto: 'Con tu marca real, tus servicios explicados y tu WhatsApp a un toque. Lista en menos de 48 horas desde que tenemos tu marca y tus contenidos.', boton: 'Quiero una web nueva', mensajeChat: 'Quiero una web nueva para mi negocio', estilo: 'btn btn-suave' },
      { etiqueta: 'Arreglo exprés', titulo: '¿Ya tienes web? Arreglamos lo urgente', texto: 'Aplicamos en 48 horas las 5 correcciones más urgentes de tu diagnóstico SEO. Si después haces la web nueva, te lo descontamos.', boton: 'Quiero el arreglo exprés', mensajeChat: 'Quiero el Arreglo exprés para mi web', estilo: 'btn btn-outline-light' },
    ],
  },
  faqTitulo: 'Preguntas frecuentes',
  faq: [
    { q: '¿Cuánto tarda la entrega de la web nueva?', a: 'En menos de 48 horas desde que nos das tu marca y tus contenidos (logo, textos, servicios y precios).' },
    { q: '¿Cuánto cuesta?', a: '100 USD por una web de una página, lista en menos de 48 horas. Si necesitas más páginas, un blog, dos idiomas o algo que no está incluido (por ejemplo, una tienda online), te damos el precio cerrado antes de empezar, y no sube a mitad del trabajo.' },
    { q: '¿Qué necesitan de mi negocio para empezar?', a: 'Tu marca real: logo, colores, tipografías, textos, precios y reseñas actuales. Nunca inventamos contenido que no sea tuyo.' },
    { q: '¿Qué pasa si ya tengo una web?', a: 'La analizamos primero: te damos un diagnóstico honesto con problemas concretos y observables — cada uno con la razón por la que te cuesta clientes — antes de tocar nada.' },
    { q: '¿Y si no quiero una web nueva?', a: 'Si ya tienes web y solo quieres arreglar lo más urgente, está el Arreglo exprés: por 49 USD aplicamos en 48 horas las 5 correcciones más urgentes de tu diagnóstico SEO. Si en los 30 días siguientes contratas el Diseño web, te lo descontamos.' },
    { q: '¿La web incluye el chat automático 24 h?', a: 'Es opcional: un asistente que responde dudas a cualquier hora y guarda el nombre y el WhatsApp de quien pregunta, para que no se te escape nadie. Cuesta 49 USD de instalación (una sola vez) y 15 USD al mes, sin permanencia, o va incluido en la Membresía de Implementación si encaja con tu negocio. Es el mismo que puedes probar en esta página.' },
    { q: '¿Ofrecen mantenimiento web?', a: 'Sí, por 35 USD al mes, sin permanencia. Cada mes revisamos tu web en Search Console y PageSpeed, corregimos los errores técnicos que aparezcan, hacemos pequeños cambios de textos, precios u horarios y mejoramos el contenido de una página. Te mandamos un informe corto con qué mejoró, qué no y qué toca ajustar. No incluye conseguir enlaces de otras webs ni promete posiciones: el SEO tarda meses y depende también de tu competencia y de la reputación de tu negocio en internet. Para verlo nos añades como usuario en Search Console; no necesitamos tus contraseñas.' },
    { q: '¿Cómo comprueban que la web funciona?', a: 'Antes de entregarla la pasamos por PageSpeed Insights (velocidad en el móvil y en el escritorio), por la prueba de resultados enriquecidos de Google (que lea bien tus servicios, horarios y precios) y por Is It Agent Ready (que los asistentes de IA puedan leerla), y te mandamos los resultados. Después de publicarla, Search Console nos dice si Google ya la tiene en su índice y con qué búsquedas apareces.' },
  ],
  cierre: {
    titulo: '¿Quieres saber qué le falta a tu web?',
    texto: 'Pide el diagnóstico SEO gratis de tu web: tu puntuación de 0 a 100 y las 5 correcciones más urgentes, en un PDF por WhatsApp. ¿No tienes web? Te la creamos, incluso a partir de tu Instagram. Te respondemos lo antes posible.',
    botonDiagnostico: 'Pedir diagnóstico SEO gratis',
    whatsappTexto: 'Hola, vi la página de Diseño Web y quiero mi diagnóstico SEO gratis.',
    whatsappEnlace: 'o escríbenos por WhatsApp →',
  },
};

export default t;
