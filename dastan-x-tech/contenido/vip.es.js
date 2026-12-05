// Textos de /vip (español). Si cambias algo aquí, cambia lo mismo en vip.en.js.
// Solo datos: nada de funciones. Las cifras van como marcadores {x} y las rellena components/paginas/Vip.jsx;
// los precios viven en ese componente (deben coincidir con PRECIOS de app/api/chat/route.js).
const t = {
  hero: {
    etiqueta: 'Acceso privado · DASTAN X-TECH',
    titulo: <>Presencia digital <br/> <span style={{ color: 'var(--brand)' }}>en tu área local</span></>,
    texto: <>Cada vez más clientes buscan en Google o le preguntan a una IA antes de contratar un servicio. Si tu negocio no tiene una presencia digital de autoridad, <strong style={{ color: 'var(--text)' }}>tu competencia se está quedando con tus clientes.</strong> Esta es nuestra propuesta exclusiva para blindar tu negocio.</>,
    whatsappDiagnostico: 'Hola, recibí la invitación VIP y quiero mi diagnóstico SEO gratis.',
    botonDiagnostico: 'Pedir diagnóstico SEO gratis',
    // Con el enlace personal (/vip?para=Negocio) sustituye a la etiqueta
    para: 'Propuesta privada para {para}',
  },
  plan: <>Plan de <span style={{ color: 'var(--brand)' }}>implementación</span></>,
  cupon: {
    etiqueta: 'Introducir Cupón de descuento',
    placeholder: 'Código',
    nota: 'Solo para usuarios VIP',
    aplicado: '✓ Cupón aplicado',
    conDescuento: 'Precios con descuento VIP incluido.',
  },
  recibes: 'Recibes',
  incluye: 'Incluye',
  // Todos los botones abren WhatsApp con este mensaje ya escrito (el cupón se añade si está aplicado)
  whatsapp: {
    servicio: 'Hola, vi la propuesta VIP y quiero contratar: {servicio} ({precio}).',
    cupon: ' Cupón: {cupon}.',
  },
  ariaPedir: 'Pedir {titulo} ({precio}) por WhatsApp',
  mes: '/mes',
  // Orden de la tabla: de menor a mayor precio (los precios están en Vip.jsx, por id)
  paquetes: [
    {
      id: 'web',
      titulo: 'Diseño web',
      nivel: 'Esencial · 1 página · en menos de 48 h',
      texto: 'Una web profesional que transmite confianza, presenta tus trabajos y respalda precios más altos.',
      boton: 'Quiero mi web nueva',
      incluye: ['Elige entre 8 estilos de diseño, desde líneas limpias y corporativas hasta experiencias inmersivas en 3D con animación al desplazarte', 'Tu identidad de marca aplicada: logotipo, colores, fotografías y precios reales', 'Corrección de los 5 problemas detectados en tu web actual', 'Optimizada para móvil, preparada para Google y lista para publicar'],
    },
    {
      id: 'aeo',
      titulo: 'Posicionamiento AEO',
      nivel: 'Precio único · de 5 a 7 días',
      texto: 'Preparamos tu negocio para que asistentes de IA como ChatGPT y Gemini recomienden tus servicios.',
      boton: 'Quiero aparecer en la IA',
      incluye: ['Ficha de Google ordenada', 'Contenido que la IA puede citar', 'Reseñas y señales de confianza', 'Revisamos y mejoramos tu nota en Is It Agent Ready, la prueba de Cloudflare para agentes de IA', 'Necesita una web en buen estado'],
    },
    {
      id: 'auditoria',
      titulo: 'Auditoría Completa',
      nivel: 'Ligera · para negocios con personal de 1 a 9 personas',
      texto: 'Revisamos tu negocio por fuera y por dentro para ver dónde pierdes tiempo y dinero.',
      boton: 'Quiero mi auditoría',
      incluye: ['Por fuera: web, redes, anuncios, reseñas y competencia', 'Por dentro: procesos y herramientas, con un cuestionario breve o una entrevista de 20-30 minutos', 'Incoherencias costosas entre ambas mitades', 'Horas al mes recuperables y plan de acción por fases'],
    },
  ],
  pack: {
    titulo: 'Pack completo',
    texto: 'Los tres servicios en su nivel de entrada: web Esencial, AEO y Auditoría ligera. ¿Ya contrataste alguno? Te cobramos solo la diferencia. Con niveles mayores, te lo presupuestamos por WhatsApp.',
    ahorro: 'Ahorras {monto} USD',
    ahorroCupon: 'Ahorras {monto} USD con tu cupón',
    boton: 'Quiero el pack completo',
    recomendado: 'Recomendado',
    auditoriaIncluye: ['Mapa de procesos con simbología BPMN', 'Oportunidades de IA y tecnología', 'Estudio de vulnerabilidades', 'Plan de implementación por fases'],
  },
  expres: {
    titulo: 'Arreglo exprés',
    texto: '¿Ya tienes web y quieres algo rápido? Aplicamos en 48 h las 5 correcciones más urgentes de tu diagnóstico. Si contratas el Diseño web en los 30 días siguientes, te descontamos lo que pagaste: pídelo por WhatsApp.',
    boton: 'Quiero el arreglo en 48 h',
  },
  // Pago en pesos: los datos (CLABE y titular) nunca van en la página, se mandan por WhatsApp
  mexico: {
    titulo: '¿Estás en México?',
    texto: 'Paga en pesos mexicanos (MXN) por transferencia SPEI:',
    recepcionista: 'Recepcionista virtual',
    recepcionistaPrecio: '$2,900 + $750/mes',
    chat: 'Chat automático 24 h',
    chatPrecio: '$300/mes',
    mantenimiento: 'Mantenimiento web',
    mantenimientoPrecio: '$690/mes',
    membresiaPrecio: '$3,800/mes',
    automatizacion: 'Automatización',
    automatizacionPrecio: 'desde $1,900',
    resto: 'Los demás niveles y servicios bajo pedido también se pagan en pesos: te damos el importe por WhatsApp.',
    boton: 'Pedir datos de pago por WhatsApp',
    mensaje: 'Hola, vi la propuesta VIP. Estoy en México y quiero pagar en pesos por SPEI.',
  },
  // Niveles de Diseño web y Auditoría (decididos el 4-dic-2026). Los precios están en Vip.jsx (NIVELES), por id.
  // El nivel de entrada (Esencial y Ligera) es el de las tarjetas de arriba y el del Pack completo
  niveles: {
    titulo: <>¿Tu negocio es <span style={{ color: 'var(--brand)' }}>más grande</span>?</>,
    texto: 'Arriba tienes los precios de entrada. Si necesitas una web más grande o tu negocio es más complejo, elige tu nivel. Son precios cerrados: te los confirmamos por WhatsApp antes de empezar y no suben a mitad del trabajo. Los plazos son días hábiles desde que recibimos lo que necesitamos de ti.',
    entrada: 'Entrada',
    grupos: [
      {
        id: 'web',
        titulo: 'Diseño web',
        filas: [
          { id: 'esencial', nombre: 'Esencial', detalle: '1 página · en menos de 48 h' },
          { id: 'profesional', nombre: 'Profesional', detalle: 'Hasta 5 páginas · 5 días' },
          { id: 'ampliada', nombre: 'Ampliada', detalle: 'De 6 a 12 páginas, con blog o en dos idiomas · de 7 a 10 días' },
        ],
      },
      {
        id: 'auditoria',
        titulo: 'Auditoría Completa',
        filas: [
          { id: 'ligera', nombre: 'Ligera', detalle: 'Para negocios con personal de 1 a 9 personas, un local y venta sencilla · de 5 a 7 días' },
          { id: 'completa', nombre: 'Mediana', detalle: 'Para negocios con personal de 10 a 49 personas, o pequeños pero complejos: varias sedes, presupuestos largos o varios canales · unos 10 días' },
          { id: 'areas', nombre: 'Por áreas', detalle: 'Para negocios con personal de 50 personas o más, o con varias marcas · unas 3 semanas' },
        ],
      },
    ],
  },
  desde: 'Desde {precio}',
  // Servicios bajo pedido (pago único salvo el agente de IA). Las cifras {a} y {b} están en Vip.jsx (BAJO_PEDIDO), por id
  bajoPedido: {
    titulo: 'Servicios bajo pedido',
    texto: 'Pago único y alcance cerrado. Las herramientas de pago que hagan falta (por ejemplo, Make o Apify) van en la cuenta de tu negocio. Con la Membresía puedes elegirlos dentro de tus horas.',
    servicios: [
      { id: 'agente', titulo: 'Chatbot o agente de IA a medida', precio: 'Desde {a} USD + desde {b} USD/mes', texto: 'Un asistente para tu web o tu equipo que hace lo que tu negocio necesita. La cuota cubre el consumo de la IA, que va en nuestra cuenta: tú no configuras nada.' },
      { id: 'automatizacion', titulo: 'Automatización con n8n o Make', precio: 'Desde {a} USD', texto: 'Una tarea repetida que se hace sola: un recordatorio de citas, un aviso o conectar tu formulario con tu CRM. De 3 a 5 días.' },
      { id: 'crm', titulo: 'CRM', precio: '{a} USD', texto: 'Tus contactos y clientes ordenados en un CRM gratuito, en tu cuenta, para no perder ninguno. De 3 a 5 días.' },
      { id: 'prospeccion', titulo: 'Prospección de clientes', precio: 'Desde {a} USD', texto: 'Buscamos negocios o personas que encajan con tu cliente ideal y te los entregamos ordenados para que los contactes. De 3 a 5 días.' },
      { id: 'facturas', titulo: 'Dashboard de facturas', precio: '{a} USD', texto: 'Un panel con tus ingresos, gastos, impuestos y mejores clientes a partir de tus facturas en PDF. De 3 a 5 días.' },
      { id: 'marca', titulo: 'Análisis de marca personal', precio: '{a} USD', texto: 'Si te encuentran, te entienden, te creen y te contratan: dónde se te escapa la gente y un plan de 30 días. De 3 a 4 días.' },
      { id: 'metaads', titulo: 'Auditoría de Meta Ads', precio: '{a} USD', texto: 'Revisamos tus anuncios activos de Facebook e Instagram y las páginas a las que llevan, con correcciones concretas. No gestionamos tus campañas. De 3 a 5 días.' },
      { id: 'video', titulo: 'Edición de video', precio: '{a} USD por reel · 4 por {b} USD', texto: 'Tus vídeos para redes, de hasta 60 segundos, con subtítulos y animaciones. De 48 a 72 h.' },
      { id: 'youtube', titulo: 'Análisis de canal de YouTube', precio: '{a} USD', texto: 'Miniaturas, títulos, ganchos y qué vídeos funcionan, con lo que conviene cambiar. De 3 a 4 días.' },
      { id: 'tienda', titulo: 'Análisis de tienda online', precio: '{a} USD', texto: 'Dónde se escapan las ventas, desde que entran a tu tienda hasta el pago. 5 días.' },
    ],
  },
  dudas: '¿No sabes cuál elegir?',
  preguntaLex: 'Pregúntale a Lex',
  mensajeLex: 'No sé qué paquete elegir.',
  pago: 'Al pulsar el botón nos escribes por WhatsApp: resolvemos tus dudas y te mandamos los datos de pago, por transferencia SPEI en México o PayPal desde cualquier país. En cuanto se confirma el pago, empezamos y te enviamos el comprobante.',
  condiciones: { antes: 'Al contratar aceptas nuestras', enlace: 'condiciones de compra' },
  mensuales: 'Servicios mensuales',
  mensualidad: 'Sin permanencia ni cargos automáticos. Cada mes te enviamos el cobro por WhatsApp; si un mes no lo pagas, el servicio se pausa y listo.',
  pedirWhatsapp: 'Pedir por WhatsApp',
  // Se piden por WhatsApp porque se cobran cada mes
  complementos: [
    { titulo: 'Chat automático 24 h en tu web', precio: '15 USD/mes', texto: 'Responde dudas las 24 h y guarda el nombre y el WhatsApp de quien pregunta. Incluido en la Membresía si encaja con tu negocio.', mensaje: 'Hola, vi la propuesta VIP y me interesa el Chat automático 24 h para mi web.' },
    { titulo: 'Mantenimiento web', precio: '35 USD/mes', texto: 'Cada mes revisamos tu web en Search Console y PageSpeed, corregimos errores, hacemos pequeños cambios y te mandamos un informe con qué mejoró y qué toca ajustar.', mensaje: 'Hola, vi la propuesta VIP y me interesa el Mantenimiento web.' },
    { titulo: 'Recepcionista virtual por WhatsApp', precio: '150 USD + 39 USD/mes', texto: 'Atiende tu WhatsApp las 24 h, resuelve dudas y guarda los datos de cada cliente. Se instala en un número secundario del negocio.', mensaje: 'Hola, vi la propuesta VIP y me interesa la Recepcionista virtual por WhatsApp.' },
  ],
  membresia: {
    titulo: 'Membresía de Implementación',
    texto: 'Aplicamos cada mes el plan de acción de tu Auditoría Completa, sin que tengas que coordinar nada.',
    requisito: <>Requiere haber hecho la <strong>Auditoría Completa</strong>: es el plan que aplicamos cada mes.</>,
    incluye: [
      '6 h de trabajo por semana',
      'Chat automático 24 h en tu web incluido, si encaja con tu negocio',
      'Automatizaciones: recordatorios, seguimiento de presupuestos y reseñas',
      'A elegir dentro de tus horas: análisis de YouTube, de marca personal o de tienda online, y dashboard de facturas',
      'Prioridad de respuesta sobre clientes sin membresía',
    ],
    boton: 'Quiero la membresía',
  },
  pie: ['Esta es una propuesta privada. Por favor, no compartas este enlace.', 'Agustín Tamayo (Dastan) e Isdiel Martínez · DASTAN X-TECH'],
};

export default t;
