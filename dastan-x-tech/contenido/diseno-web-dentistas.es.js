// Textos de /servicios/diseno-web/clinicas-dentales (español). Mismo diseño que /servicios/diseno-web (components/paginas/DisenoWeb.jsx).
// Si cambias algo aquí, cambia lo mismo en diseno-web-dentistas.en.js.
// Mapa de palabras clave (26-nov-2026): «diseño web para clínicas dentales» (ES 50); la frase fuerte es la inglesa.
// 9-dic-2026: «México» en title y H1 solo en español, a propósito (experimento; ver xtech-crecimiento/experimentos.md).
// Solo datos: nada de funciones (se pasan de servidor a cliente).
const t = {
  metadata: {
    title: 'Diseño web para clínicas dentales en México | DASTAN X-TECH',
    description: 'Diseño web para clínicas dentales: tus tratamientos explicados, citas por WhatsApp o teléfono a un toque y una web que Google y la IA entienden.',
    keywords: ['Diseño web para clínicas dentales', 'Diseño web para dentistas', 'Página web para clínica dental', 'Web para dentistas', 'Diseño web para pymes'],
    ogTitle: 'Diseño web para clínicas dentales en México | DASTAN X-TECH',
    ogDescription: 'Webs para dentistas y clínicas dentales: tratamientos, equipo y reseñas en una web rápida, con la cita a un toque.',
  },
  servicioJsonLd: {
    name: 'Diseño web para clínicas dentales',
    serviceType: 'Diseño de páginas web para dentistas y clínicas dentales',
    description: 'Diseñamos o renovamos la web de dentistas y clínicas dentales: cada tratamiento explicado, el equipo y las reseñas reales, la cita por WhatsApp o teléfono a un toque y una estructura que Google y los asistentes de IA entienden.',
    areaServed: ['México', 'Colombia', 'España', 'Argentina', 'Estados Unidos'],
  },
  hero: {
    etiqueta: 'Servicio · Diseño web para clínicas dentales',
    titulo: <>Diseño web para clínicas dentales en México, con la <span className="accent-light">cita</span> a un toque.</>,
    texto: 'Los pacientes comparan clínicas dentales en el móvil antes de llamar, y cada uno que no te encuentra o no confirma su cita es un hueco en tu agenda. Hacemos la web de tu clínica con tus tratamientos explicados, tu equipo y tus reseñas, y el WhatsApp o el teléfono a un toque para pedir cita.',
    mensajeChat: 'Quiero información sobre una web para mi clínica dental',
    boton: 'Consultar la web de mi clínica',
    tarjetaTitulo: 'Qué recibes',
    tarjetaItems: ['Diagnóstico de tu web actual', 'Tratamientos, equipo y reseñas en una web rápida', 'Lista para Google, Maps y la IA'],
    verCaso: 'Ver la web de ejemplo ↓',
  },
  caso: {
    etiqueta: 'Ejemplo del sector',
    titulo: <>Así se vería <span className="accent-light">tu clínica</span></>,
    intro: 'Una web de ejemplo pensada para una clínica dental. Elige lo que te guste y la adaptamos con tus colores, tus fotos y tus textos.',
    items: [
      'Con tu marca, tus tratamientos y tus textos reales: no inventamos nada.',
      'Teléfono y WhatsApp a un toque desde el primer segundo.',
      'Ábrela también en el móvil: es donde la mayoría la va a ver.',
    ],
    boton: 'Ver la web de ejemplo ↗',
    // Pendiente: enlace a la web de ejemplo del sector. Mientras esté vacío, la sección no se muestra
    url: '',
    propia: 'Nuestra propia web también es un ejemplo: el diseño que estás viendo es el de dastanxtech.com, hecho por nosotros.',
  },
  ventajas: {
    titulo: <>Qué incluye el diseño web para tu <span className="accent-light">clínica dental</span></>,
    items: [
      { titulo: 'Cada tratamiento, explicado', texto: 'Limpiezas, blanqueamiento, ortodoncia, implantes: cada tratamiento con lo que incluye y, si decides publicarlos, sus precios o precios desde. Es lo que busca el paciente antes de llamar y lo que citan los asistentes de IA cuando alguien les pide un dentista.' },
      { titulo: 'Pedir cita sin complicaciones', texto: 'WhatsApp y teléfono visibles desde el primer segundo en el móvil, con tu horario y tu dirección con mapa. Si ya usas una agenda online, la enlazamos desde todas las páginas.' },
      { titulo: 'Confianza antes de la primera visita', texto: 'Tu equipo y tu clínica con tus propias fotos, y tus reseñas reales. Nunca hacemos pasar fotos de banco de imágenes por tuyas ni inventamos testimonios.' },
      { titulo: 'Preparada para Google y la IA', texto: <>Estructuramos el código y el contenido para que Google y los asistentes de IA entiendan qué tratamientos ofreces, dónde y a qué precio. Lo aplicamos primero a nuestra web: <a href="/blog/nuestra-web-diagnostico-seo" className="text-link">de 77 a 91 en nuestro diagnóstico SEO</a>.</> },
    ],
  },
  // Bloque por país (7-dic-2026): en Google de MX, CO, ES y AR la primera página de «diseño web para clínicas dentales» son agencias pequeñas de nicho
  paises: {
    titulo: <>Diseño web para dentistas en <span className="accent-light">México, Colombia, España y Argentina</span></>,
    intro: 'Trabajamos en remoto con clínicas dentales de toda Latinoamérica y España. La web se adapta al país de tu clínica: el idioma de tus pacientes, tu ciudad y tu forma de dar cita.',
    items: [
      { titulo: 'Clínicas dentales en México', texto: 'Tu web con el WhatsApp a un toque, que es como la mayoría de pacientes pide cita, tu dirección con mapa y los tratamientos que más te consultan, como limpiezas, ortodoncia o implantes.' },
      { titulo: 'Clínicas dentales en Colombia', texto: 'Una web para que el paciente que compara odontólogos en el móvil vea tus tratamientos, tu equipo y tus reseñas, y te escriba por WhatsApp sin buscar el número.' },
      { titulo: 'Clínicas dentales en España', texto: 'Una web clara con cada tratamiento explicado, el teléfono y el WhatsApp visibles y el enlace a tu agenda online si ya la usas, sin formularios que pidan datos médicos.' },
      { titulo: 'Clínicas dentales en Argentina', texto: 'Tu consultorio odontológico con su propia web: tratamientos, horarios, cómo llegar y el WhatsApp a un toque, para que el paciente no dependa solo de Instagram para encontrarte.' },
    ],
  },
  caminos: {
    titulo: <>Tres formas de empezar la web de tu <span className="accent-light">clínica dental</span></>,
    items: [
      { etiqueta: 'Web nueva', titulo: 'Renovamos la web de tu clínica o te la creamos desde cero', texto: 'Con tu marca real, tus tratamientos explicados y la cita a un toque. Lista en menos de 48 horas desde que tenemos tu marca y tus contenidos.', boton: 'Quiero una web nueva', mensajeChat: 'Quiero una web nueva para mi clínica dental', estilo: 'btn btn-suave' },
      { etiqueta: 'Arreglo exprés', titulo: '¿Ya tienes web? Arreglamos lo urgente', texto: 'Aplicamos en 48 horas las 5 correcciones más urgentes de tu diagnóstico SEO. Si después haces la web nueva, te lo descontamos.', boton: 'Quiero el arreglo exprés', mensajeChat: 'Quiero el Arreglo exprés para la web de mi clínica dental', estilo: 'btn btn-outline-light' },
      // Paquete (19-dic-2026): los mismos productos con su precio de siempre (web 100 + automatización desde 70 + mantenimiento 35/mes)
      { etiqueta: 'Agenda llena', titulo: 'Menos huecos en tu agenda', texto: 'Tu web con la cita a un toque y un recordatorio automático por WhatsApp el día antes, para que el paciente confirme o cambie la hora. Cada mes te decimos cuántas citas se pidieron desde la web y cuántas se confirmaron. Desde 170 USD + 35 USD al mes; los mensajes de WhatsApp los cobra Meta aparte, en tu tarjeta.', boton: 'Quiero la agenda llena', mensajeChat: 'Quiero la web con recordatorios de citas por WhatsApp para mi clínica dental', estilo: 'btn btn-outline-light' },
    ],
  },
  faqTitulo: 'Preguntas frecuentes sobre el diseño web para dentistas',
  faq: [
    { q: '¿Cuánto cuesta la web de una clínica dental?', a: '100 USD por una web de una página, igual que nuestro Diseño web. Si necesitas más páginas o algo que no está incluido (una tienda online o un sistema de citas a medida, por ejemplo), te damos el precio cerrado antes de empezar.' },
    { q: '¿Y después de publicarla?', a: 'Si quieres, nos encargamos con el Mantenimiento web, por 35 USD al mes y sin permanencia: cada mes revisamos tu web en Search Console y PageSpeed, corregimos errores, hacemos pequeños cambios (tratamientos, horarios o precios) y te mandamos un informe. Es opcional: la web es tuya y funciona igual sin él.' },
    { q: '¿Cuánto tarda?', a: 'Menos de 48 horas desde que nos das tu marca y tus contenidos: logo, tratamientos, precios si quieres publicarlos, fotos del equipo y reseñas actuales.' },
    { q: '¿Los pacientes pueden pedir cita desde la web?', a: 'Sí. El WhatsApp y el teléfono están a un toque en todas las páginas y, si ya usas una agenda online, la enlazamos para que reserven directamente.' },
    { q: '¿Debo publicar mis precios?', a: 'Tú decides. Los precios o precios desde de los tratamientos más comunes ayudan al paciente a decidirse y le dan a la IA algo concreto que citar. Si prefieres no hacerlo, explicamos cada tratamiento e invitamos a preguntar.' },
    { q: '¿La web recoge datos médicos de los pacientes?', a: 'No. Los pacientes te contactan por WhatsApp o por teléfono y la web no pide ningún dato médico. El chat 24 h, que es opcional, solo guarda el nombre y el WhatsApp de quien pregunta.' },
    { q: '¿Qué pasa si ya tengo una web?', a: 'La analizamos primero: te damos un diagnóstico honesto con problemas concretos y observables — cada uno con la razón por la que te cuesta pacientes — antes de tocar nada.' },
  ],
  cierre: {
    titulo: '¿Quieres saber qué le falta a la web de tu clínica?',
    texto: 'Pide el diagnóstico SEO gratis de tu web: tu puntuación de 0 a 100 y las 5 correcciones más urgentes, en un PDF por WhatsApp. ¿No tienes web? Te la creamos, incluso a partir de tu Instagram. Te respondemos lo antes posible.',
    botonDiagnostico: 'Pedir diagnóstico SEO gratis',
    whatsappTexto: 'Hola, vi la página de Diseño web para clínicas dentales y quiero mi diagnóstico SEO gratis.',
    whatsappEnlace: 'o escríbenos por WhatsApp →',
  },
};

export default t;
