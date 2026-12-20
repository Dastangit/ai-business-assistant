// Textos de /precios (español). Si cambias algo aquí, cambia lo mismo en precios.en.js.
// Solo datos: nada de funciones ni JSX (el layout los usa también para los datos estructurados).
// Los precios son marcadores {clave} de lib/precios.js: components/paginas/Precios.jsx los rellena
// en USD («100 USD») y, debajo, en pesos («$2,000»). {ahorroPack} lo calcula el componente.
// Cada servicio enlaza a la página que lo explica: clave de lib/i18n.js y, si hace falta, un ancla.
const t = {
  metadata: {
    title: 'Precios de diseño web, AEO y auditoría | DASTAN X-TECH',
    description: 'Todos nuestros precios cerrados: diseño web desde 100 USD, AEO, auditoría de negocio, chat 24 h, agentes de IA y automatizaciones. En México, en pesos.',
  },
  etiqueta: 'Precios',
  titulo: 'Todos nuestros precios, a la vista',
  subtitulo: 'Precios cerrados en dólares: te los confirmamos por WhatsApp antes de empezar y no suben a mitad del trabajo. Si estás en México, pagas en pesos por transferencia SPEI (el precio en pesos va debajo de cada uno).',
  enMexico: 'En México: {precio}',
  grupos: [
    {
      titulo: 'Web y visibilidad',
      filas: [
        { nombre: 'Diagnóstico SEO gratis', clave: 'auditoriaGratis', precio: 'Gratis', texto: 'Si ya tienes web: tu puntuación SEO de 0 a 100 y las 5 correcciones más urgentes, en un PDF por WhatsApp.' },
        { nombre: 'Arreglo exprés', clave: 'disenoWeb', precio: '{expres}', texto: 'Aplicamos en 48 h las 5 correcciones más urgentes de tu diagnóstico. Si contratas el Diseño web en 30 días, te lo descontamos.' },
        { nombre: 'Diseño web Esencial', clave: 'disenoWeb', precio: '{web}', texto: 'Una página con tu marca real, tus servicios y tu WhatsApp a un toque, en menos de 48 h.' },
        { nombre: 'Diseño web Profesional', clave: 'disenoWeb', precio: '{webProfesional}', texto: 'Hasta 5 páginas, en 5 días hábiles.' },
        { nombre: 'Diseño web Ampliada', clave: 'disenoWeb', precio: 'desde {webAmpliada}', texto: 'De 6 a 12 páginas, con blog o en dos idiomas, de 7 a 10 días hábiles.' },
        { nombre: 'Posicionamiento AEO', clave: 'aeo', precio: '{aeo}', texto: 'Preparamos tu negocio para que ChatGPT y Gemini lo recomienden: ficha de Google, contenido citable y reseñas. De 5 a 7 días.' },
        { nombre: 'Mantenimiento web', clave: 'disenoWeb', precio: '{mantenimiento}/mes', texto: 'Cada mes revisamos tu web en Search Console y PageSpeed, corregimos errores, hacemos pequeños cambios y te mandamos un informe con tus visitas y cómo te encuentran en Google.' },
      ],
    },
    {
      titulo: 'Auditoría de negocio',
      filas: [
        { nombre: 'Auditoría Completa Ligera', clave: 'auditoria', precio: '{auditoria}', texto: 'Para negocios con personal de 1 a 9 personas: tu negocio por fuera y por dentro, con un plan de acción por fases. De 5 a 7 días.' },
        { nombre: 'Auditoría Completa Mediana', clave: 'auditoria', precio: '{auditoriaMediana}', texto: 'Para negocios con personal de 10 a 49 personas, o pequeños pero con varias sedes o varios canales. Unos 10 días.' },
        { nombre: 'Auditoría Completa por áreas', clave: 'auditoria', precio: 'desde {auditoriaAreas}', texto: 'Para negocios con personal de 50 personas o más, o con varias marcas. Unas 3 semanas.' },
        { nombre: 'Membresía de Implementación', clave: 'auditoria', precio: '{membresia}/mes', texto: '6 h por semana aplicando el plan de tu Auditoría Completa, con el chat 24 h y automatizaciones. Requiere haber hecho la Auditoría.' },
      ],
    },
    {
      titulo: 'Los tres juntos',
      filas: [
        { nombre: 'Pack completo', clave: 'servicios', precio: '{pack}', texto: 'Diseño web Esencial, Posicionamiento AEO y Auditoría Completa Ligera: ahorras {ahorroPack}. Si ya contrataste uno, pagas solo la diferencia.' },
      ],
    },
    {
      titulo: 'Automatización e IA',
      filas: [
        { nombre: 'Chat automático 24 h para tu web', clave: 'disenoWeb', precio: '{chatInstalacion} + {chat}/mes', texto: 'Responde dudas a cualquier hora y guarda el nombre y el WhatsApp de quien pregunta. La instalación en tu web se paga una vez; la mensualidad cubre el servicio y los cambios de información.' },
        { nombre: 'Recepcionista virtual por WhatsApp', clave: 'inicio', ancla: 'ed-servicios', precio: '{recepcionista} + {recepcionistaMes}/mes', texto: 'Atiende tu WhatsApp las 24 h en un número secundario del negocio. Meta cobra los mensajes aparte, en la tarjeta de tu negocio.' },
        { nombre: 'Agente de IA a medida', clave: 'servicios', ancla: 'bajo-pedido', precio: 'desde {agente} + desde {agenteMes}/mes', texto: 'En tu web o tu WhatsApp: responde con tus documentos, guarda cada contacto, te avisa cuando hay un interesado y agenda citas en Google Calendar. Lo demás, por presupuesto.' },
        { nombre: 'Automatización con n8n o Make', clave: 'servicios', ancla: 'bajo-pedido', precio: 'desde {automatizacion}', texto: 'Una tarea repetida que se hace sola: recordatorios de citas, avisos o tu formulario conectado a tu CRM. De 3 a 5 días.' },
        { nombre: 'CRM', clave: 'servicios', ancla: 'bajo-pedido', precio: '{crm}', texto: 'Tus contactos y clientes ordenados en un CRM gratuito, en tu cuenta. De 3 a 5 días.' },
        { nombre: 'Prospección de clientes', clave: 'servicios', ancla: 'bajo-pedido', precio: 'desde {prospeccion}', texto: 'Buscamos negocios o personas que encajan con tu cliente ideal y te los entregamos ordenados. De 3 a 5 días.' },
        { nombre: 'Dashboard de facturas', clave: 'servicios', ancla: 'bajo-pedido', precio: '{facturas}', texto: 'Un panel con tus ingresos, gastos, impuestos y mejores clientes a partir de tus facturas en PDF. De 3 a 5 días.' },
      ],
    },
    {
      titulo: 'Redes y contenido',
      filas: [
        { nombre: 'Análisis de marca personal', clave: 'servicios', ancla: 'bajo-pedido', precio: '{marca}', texto: 'Dónde se te escapa la gente, de que te encuentran a que te contratan, y un plan de 30 días. De 3 a 4 días.' },
        { nombre: 'Auditoría de Meta Ads', clave: 'servicios', ancla: 'bajo-pedido', precio: '{metaads}', texto: 'Tus anuncios activos de Facebook e Instagram y las páginas a las que llevan, con correcciones concretas. No gestionamos campañas.' },
        { nombre: 'Edición de video', clave: 'servicios', ancla: 'bajo-pedido', precio: '{video} por reel · 4 por {video4}', texto: 'Tus vídeos para redes, de hasta 60 segundos, con subtítulos y animaciones. En 48 a 72 h.' },
        { nombre: 'Análisis de canal de YouTube', clave: 'servicios', ancla: 'bajo-pedido', precio: '{youtube}', texto: 'Miniaturas, títulos, ganchos y qué vídeos funcionan, con lo que conviene cambiar. De 3 a 4 días.' },
      ],
    },
    {
      titulo: 'Tienda online',
      filas: [
        { nombre: 'Análisis de tienda online', clave: 'servicios', ancla: 'bajo-pedido', precio: '{tienda}', texto: 'Dónde se escapan las ventas, desde que entran a tu tienda hasta el pago. En 5 días.' },
      ],
    },
  ],
  pago: {
    titulo: 'Cómo se paga',
    texto: 'Todo se contrata por WhatsApp: te confirmamos el precio y te enviamos los datos de pago, por SPEI en México o PayPal desde cualquier país. Pagas el 50 % para empezar y el otro 50 % cuando te mostramos el resultado, antes de entregártelo. Las cuotas mensuales no tienen permanencia ni cargos automáticos. Las herramientas de pago que hagan falta (por ejemplo, Make o Apify) van en la cuenta de tu negocio.',
    condicionesAntes: 'Al contratar aceptas nuestras',
    condiciones: 'condiciones de compra',
  },
  cta: {
    whatsapp: 'Pedir un servicio por WhatsApp',
    mensajeWhatsapp: 'Hola, vi la página de precios y quiero contratar un servicio.',
    dudas: '¿No sabes cuál elegir?',
    lex: 'Pregúntale a Lex',
    mensajeLex: 'No sé qué servicio elegir.',
  },
};

export default t;
