// /en/vip copy (English). If you change something here, change the same thing in vip.es.js.
// Data only: no functions. Numbers are {x} placeholders filled in by components/paginas/Vip.jsx;
// prices live in that component (they must match PRECIOS in app/api/chat/route.js).
const t = {
  hero: {
    etiqueta: 'Private access · DASTAN X-TECH',
    titulo: <>Digital presence <br/> <span style={{ color: 'var(--brand)' }}>in your local area</span></>,
    texto: <>More and more customers search on Google or ask an AI before hiring a service. If your business doesn&apos;t have an authoritative digital presence, <strong style={{ color: 'var(--text)' }}>your competitors are taking your customers.</strong> This is our exclusive proposal to protect your business.</>,
    whatsappDiagnostico: "Hi, I got the VIP invitation and I'd like my free SEO report.",
    botonDiagnostico: 'Get my free SEO report',
    // With the personal link (/en/vip?para=Business) it replaces the label
    para: 'Private proposal for {para}',
  },
  plan: <>Implementation <span style={{ color: 'var(--brand)' }}>plan</span></>,
  cupon: {
    etiqueta: 'Enter discount code',
    placeholder: 'Code',
    nota: 'VIP users only',
    aplicado: '✓ Coupon applied',
    conDescuento: 'VIP discount applied to Web Design, AEO, Audit and the All-in-One Package, at their entry level.',
  },
  recibes: 'You get',
  incluye: 'Includes',
  // Every button opens WhatsApp with this message already written (the coupon is added if applied)
  whatsapp: {
    servicio: "Hi, I saw the VIP proposal and I'd like to order: {servicio} ({precio}).",
    cupon: ' Coupon: {cupon}.',
  },
  ariaPedir: 'Order {titulo} ({precio}) on WhatsApp',
  mes: '/month',
  // Table order: lowest to highest price (prices are in Vip.jsx, by id)
  paquetes: [
    {
      id: 'web',
      titulo: 'Web Design',
      nivel: 'Essential · 1 page · in under 48 hours',
      texto: 'A professional website that builds trust, showcases your work and supports higher prices.',
      boton: 'Design my website',
      incluye: ['Choose from 8 design styles, from clean corporate layouts to immersive 3D scrolling experiences', 'Your brand identity applied: logo, colors, photos and real prices', 'The 5 issues found on your current website, fixed', 'Mobile-optimized, ready for Google and ready to publish'],
    },
    {
      id: 'aeo',
      titulo: 'AI Search Optimization (AEO)',
      nivel: 'One price · 5 to 7 days',
      texto: 'We prepare your business so AI assistants like ChatGPT and Gemini recommend your services.',
      boton: 'Show up in AI',
      incluye: ['Google Business Profile in order', 'Content AI can quote', 'Reviews and trust signals', 'We review and improve your score on Is It Agent Ready, Cloudflare’s AI agent readiness test', 'Requires a website in good shape'],
    },
    {
      id: 'auditoria',
      titulo: 'Digital Business Audit',
      nivel: 'Light · for businesses with a team of 1 to 9 people',
      texto: 'We review your business inside and out to see where you’re losing time and money.',
      boton: 'Audit my business',
      incluye: ['Outside: website, social media, ads, reviews and competitors', 'Inside: processes and tools, with a short questionnaire or a 20-30 minute interview', 'Costly inconsistencies between both halves', 'Recoverable hours per month and a phased action plan'],
    },
  ],
  pack: {
    titulo: 'All-in-One Package',
    texto: 'All three services at their entry level: Essential website, AEO and Light Audit. Already bought one? You only pay the difference. For higher levels, we quote you on WhatsApp.',
    ahorro: 'You save {monto} USD',
    ahorroCupon: 'You save {monto} USD with your coupon',
    boton: 'Get the All-in-One Package',
    recomendado: 'Recommended',
    auditoriaIncluye: ['Process map in BPMN notation', 'AI and technology opportunities', 'Vulnerability assessment', 'Phased implementation plan'],
  },
  expres: {
    titulo: '48-Hour Fix',
    texto: 'Already have a website and want something quick? Within 48 hours we apply the 5 most urgent fixes from your report. If you order Web Design within the next 30 days, we deduct what you paid: just ask on WhatsApp.',
    boton: 'Fix my website in 48 hours',
  },
  // Paying in pesos: bank details are never on the page, they are sent on WhatsApp
  mexico: {
    titulo: 'In Mexico?',
    texto: 'Pay in Mexican pesos (MXN) by SPEI bank transfer:',
    recepcionista: 'Virtual Receptionist',
    recepcionistaPrecio: '{recepcionista} + {recepcionistaMes}/month',
    chat: '24/7 automated chat',
    chatPrecio: '{chatInstalacion} + {chat}/month',
    mantenimiento: 'Website maintenance',
    mantenimientoPrecio: '{mantenimiento}/month',
    membresiaPrecio: '{membresia}/month',
    automatizacion: 'Automation',
    automatizacionPrecio: 'from {automatizacion}',
    // Higher levels and on-demand services in pesos: Vip.jsx fills the {placeholders} from lib/precios.js
    masTitulo: 'Higher levels and on-demand services',
    mas: [
      ['Professional Web Design', '{webProfesional}'],
      ['Extended Web Design', 'from {webAmpliada}'],
      ['Mid-size Audit', '{auditoriaMediana}'],
      ['Audit by department', 'from {auditoriaAreas}'],
      ['AI agent', 'from {agente} + from {agenteMes}/month'],
      ['CRM', '{crm}'],
      ['Lead prospecting', 'from {prospeccion}'],
      ['Invoice dashboard', '{facturas}'],
      ['Online store review', '{tienda}'],
      ['Meta Ads audit', '{metaads}'],
      ['Personal brand', '{marca}'],
      ['YouTube channel', '{youtube}'],
      ['Video editing', '{video} per reel · 4 for {video4}'],
    ],
    resto: 'We only send the account details on WhatsApp.',
    boton: 'Ask for payment details on WhatsApp',
    mensaje: "Hi, I saw the VIP proposal. I'm in Mexico and I'd like to pay in pesos by SPEI.",
  },
  // Web Design and Audit levels. Prices are in Vip.jsx (NIVELES), by id.
  // The entry level (Essential and Light) is the one on the cards above and the one in the All-in-One Package
  niveles: {
    titulo: <>Is your business <span style={{ color: 'var(--brand)' }}>bigger</span>?</>,
    texto: 'Above are the entry prices. If you need a bigger website or your business is more complex, choose your level. These are fixed prices: we confirm them on WhatsApp before we start and they don’t go up halfway through. Timelines are business days from when we receive what we need from you.',
    entrada: 'Entry',
    grupos: [
      {
        id: 'web',
        titulo: 'Web Design',
        filas: [
          { id: 'esencial', nombre: 'Essential', detalle: '1 page · in under 48 hours' },
          { id: 'profesional', nombre: 'Professional', detalle: 'Up to 5 pages · 5 days' },
          { id: 'ampliada', nombre: 'Extended', detalle: '6 to 12 pages, with a blog or in two languages · 7 to 10 days' },
        ],
      },
      {
        id: 'auditoria',
        titulo: 'Digital Business Audit',
        filas: [
          { id: 'ligera', nombre: 'Light', detalle: 'For businesses with a team of 1 to 9 people, one location and simple sales · 5 to 7 days' },
          { id: 'completa', nombre: 'Mid-size', detalle: 'For businesses with a team of 10 to 49 people, or small but complex ones: several locations, long quotes or several channels · about 10 days' },
          { id: 'areas', nombre: 'By department', detalle: 'For businesses with a team of 50 people or more, or with several brands · about 3 weeks' },
        ],
      },
    ],
  },
  desde: 'From {precio}',
  // On-demand services (one-time payment except the AI agent). Figures {a} and {b} are in Vip.jsx (BAJO_PEDIDO), by id
  bajoPedido: {
    titulo: 'On-demand services',
    texto: 'Fixed price, no surprises. Any paid tools needed (for example, Make or Apify) go on your business account. With the Monthly Implementation Plan you can choose them within your hours.',
    servicios: [
      { id: 'agente', titulo: 'Custom AI agent', precio: 'From {a} USD + from {b} USD/month', texto: 'On your website or your WhatsApp, it answers from your documents and handles 3 tasks: it saves each contact to a sheet or CRM, alerts you when a customer is interested and books appointments in your Google Calendar. Taking payments, connecting your own systems or adding channels is quoted separately. The fee covers the AI, which runs on our account; on WhatsApp, Meta bills the messages separately to your business card.', entrega: 'Delivery depends on the scope', boton: 'Build my AI agent' },
      { id: 'automatizacion', titulo: 'Automation with n8n or Make', precio: 'From {a} USD', texto: 'A repetitive task that runs on its own: an appointment reminder, an alert or connecting your form to your CRM.', entrega: 'Delivery in 3 to 5 days', boton: 'Automate a task' },
      { id: 'crm', titulo: 'CRM', precio: '{a} USD', texto: 'Your contacts and customers organized in a free CRM, on your account, so none slip through.', entrega: 'Delivery in 3 to 5 days', boton: 'Organize my CRM' },
      { id: 'prospeccion', titulo: 'Lead prospecting', precio: 'From {a} USD', texto: 'We find businesses or people who match your ideal customer and hand them to you organized and ready to contact.', entrega: 'Delivery in 3 to 5 days', boton: 'Find new leads' },
      { id: 'facturas', titulo: 'Invoice dashboard', precio: '{a} USD', texto: 'A dashboard with your income, expenses, taxes and best customers, built from your PDF invoices.', entrega: 'Delivery in 3 to 5 days', boton: 'See my invoices in a dashboard' },
      { id: 'marca', titulo: 'Personal brand analysis', precio: '{a} USD', texto: 'Whether people find you, understand you, trust you and hire you: where you lose them and a 30-day plan.', entrega: 'Delivery in 3 to 4 days', boton: 'Analyze my personal brand' },
      { id: 'metaads', titulo: 'Meta Ads audit', precio: '{a} USD', texto: 'We review your active Facebook and Instagram ads and the pages they lead to, with specific fixes. We don’t manage your campaigns.', entrega: 'Delivery in 3 to 5 days', boton: 'Audit my Meta Ads' },
      { id: 'video', titulo: 'Video editing', precio: '{a} USD per reel · 4 for {b} USD', texto: 'Your social media videos, up to 60 seconds, with subtitles and animations.', entrega: 'Delivery in 48 to 72 hours', boton: 'Edit my reels' },
      { id: 'youtube', titulo: 'YouTube channel analysis', precio: '{a} USD', texto: 'Thumbnails, titles, hooks and which videos work, with what to change.', entrega: 'Delivery in 3 to 4 days', boton: 'Analyze my YouTube channel' },
      { id: 'tienda', titulo: 'Online store analysis', precio: '{a} USD', texto: 'Where sales slip away, from the moment people enter your store to checkout.', entrega: 'Delivery in 5 days', boton: 'Analyze my online store' },
    ],
  },
  dudas: 'Not sure which one to choose?',
  preguntaLex: 'Ask Lex',
  mensajeLex: "I'm not sure which package to choose.",
  pago: 'Each button opens a WhatsApp chat with us: we answer your questions and send you the payment details, by PayPal from any country or SPEI bank transfer in Mexico. You pay 50% to get started; when we finish, we show you the result, you pay the other 50% and we hand it over. We send you a receipt for each payment.',
  condiciones: { antes: 'By ordering you accept our', enlace: 'terms of purchase' },
  mensuales: 'Monthly services',
  mensualidad: 'No lock-in and no automatic charges. Each month we send you the invoice on WhatsApp; if you’d rather not continue one month, we simply pause the service.',
  // Ordered on WhatsApp because they are billed monthly
  complementos: [
    { titulo: '24/7 automated chat on your website', precio: '{chatInstalacion} USD + {chat} USD/month', texto: 'Answers questions 24/7 and saves the name and WhatsApp of whoever asks. Included in the Monthly Implementation Plan if it fits your business.', mensaje: "Hi, I saw the VIP proposal and I'm interested in the 24/7 automated chat for my website.", boton: 'Turn on the 24/7 chat' },
    { titulo: 'Website maintenance', precio: '{mantenimiento} USD/month', texto: 'Every month we check your website in Search Console and PageSpeed, fix errors, make small changes and send you a report on what improved and what to adjust next.', mensaje: "Hi, I saw the VIP proposal and I'm interested in website maintenance.", boton: 'Keep my website up to date' },
    { titulo: 'Virtual WhatsApp Receptionist', precio: '{recepcionista} USD + {recepcionistaMes} USD/month', texto: 'Answers your WhatsApp 24/7, handles questions and saves each customer’s details. Installed on a secondary business number. Meta bills WhatsApp messages separately to your business card.', mensaje: "Hi, I saw the VIP proposal and I'm interested in the Virtual WhatsApp Receptionist.", boton: 'Turn on the receptionist' },
  ],
  membresia: {
    titulo: 'Monthly Implementation Plan',
    texto: 'Every month we carry out the action plan from your Digital Business Audit, with nothing for you to coordinate.',
    requisito: <>Requires a completed <strong>Digital Business Audit</strong>: it is the plan we carry out each month.</>,
    incluye: [
      '6 hours of work per week',
      '24/7 automated chat on your website included, if it fits your business',
      'Automations: reminders, quote follow-ups and reviews',
      'Choose within your hours: YouTube, personal brand or online store analysis, and an invoice dashboard',
      'Priority response over clients without a plan',
    ],
    boton: 'Start the plan',
  },
  pie: ['This is a private proposal. Please do not share this link.', 'Agustín Tamayo (Dastan) and Isdiel Martínez · DASTAN X-TECH'],
};

export default t;
