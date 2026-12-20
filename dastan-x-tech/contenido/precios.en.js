// Texts for /en/pricing (English). If you change something here, change the same in precios.es.js.
// Data only: no functions or JSX (the layout also uses them for the structured data).
// Prices are {key} placeholders from lib/precios.js, filled by components/paginas/Precios.jsx.
const t = {
  metadata: {
    title: 'Pricing: web design, AEO and business audit | DASTAN X-TECH',
    description: 'All our fixed prices: web design from 100 USD, AEO, business audit, 24/7 chat, AI agents and automations. Agreed on WhatsApp before we start.',
  },
  etiqueta: 'Pricing',
  titulo: 'All our prices, upfront',
  subtitulo: 'Fixed prices in US dollars: we confirm them on WhatsApp before we start and they don’t go up halfway through. In Mexico, you can pay in pesos by SPEI bank transfer.',
  enMexico: 'In Mexico: {precio}',
  grupos: [
    {
      titulo: 'Website and visibility',
      filas: [
        { nombre: 'Free SEO Report', clave: 'auditoriaGratis', precio: 'Free', texto: 'If you already have a website: your SEO score from 0 to 100 and the 5 most urgent fixes, in a PDF on WhatsApp.' },
        { nombre: '48-Hour Fix', clave: 'disenoWeb', precio: '{expres}', texto: 'We apply the 5 most urgent fixes from your report within 48 hours. If you order Web Design within 30 days, we deduct it.' },
        { nombre: 'Essential Web Design', clave: 'disenoWeb', precio: '{web}', texto: 'One page with your real brand, your services and your WhatsApp one tap away, in under 48 hours.' },
        { nombre: 'Professional Web Design', clave: 'disenoWeb', precio: '{webProfesional}', texto: 'Up to 5 pages, in 5 business days.' },
        { nombre: 'Extended Web Design', clave: 'disenoWeb', precio: 'from {webAmpliada}', texto: '6 to 12 pages, with a blog or in two languages, in 7 to 10 business days.' },
        { nombre: 'AI Search Optimization (AEO)', clave: 'aeo', precio: '{aeo}', texto: 'We get your business ready for ChatGPT and Gemini to recommend it: Google profile, quotable content and reviews. 5 to 7 days.' },
        { nombre: 'Website maintenance', clave: 'disenoWeb', precio: '{mantenimiento}/month', texto: 'Every month we check your website in Search Console and PageSpeed, fix errors, make small changes and send you a report with your visits and how people find you on Google.' },
      ],
    },
    {
      titulo: 'Business audit',
      filas: [
        { nombre: 'Light Digital Business Audit', clave: 'auditoria', precio: '{auditoria}', texto: 'For businesses with a staff of 1 to 9 people: your business inside and out, with a phased action plan. 5 to 7 days.' },
        { nombre: 'Mid-size Digital Business Audit', clave: 'auditoria', precio: '{auditoriaMediana}', texto: 'For businesses with a staff of 10 to 49 people, or small ones with several locations or channels. About 10 days.' },
        { nombre: 'Digital Business Audit by department', clave: 'auditoria', precio: 'from {auditoriaAreas}', texto: 'For businesses with a staff of 50 people or more, or with several brands. About 3 weeks.' },
        { nombre: 'Monthly Implementation Plan', clave: 'auditoria', precio: '{membresia}/month', texto: '6 hours a week applying your Audit’s plan, with the 24/7 chat and automations. Requires the Digital Business Audit.' },
      ],
    },
    {
      titulo: 'All three together',
      filas: [
        { nombre: 'All-in-One Package', clave: 'servicios', precio: '{pack}', texto: 'Essential Web Design, AEO and Light Audit: you save {ahorroPack}. Already bought one? You only pay the difference.' },
      ],
    },
    {
      titulo: 'Automation and AI',
      filas: [
        { nombre: '24/7 automated chat for your website', clave: 'disenoWeb', precio: '{chatInstalacion} + {chat}/month', texto: 'Answers questions any time and saves the name and WhatsApp of whoever asks. Set-up on your website is a one-time fee; the monthly fee covers the service and information changes.' },
        { nombre: 'Virtual WhatsApp Receptionist', clave: 'inicio', ancla: 'ed-servicios', precio: '{recepcionista} + {recepcionistaMes}/month', texto: 'Answers your WhatsApp 24/7 on a secondary business number. Meta bills the messages separately to your business card.' },
        { nombre: 'Custom AI agent', clave: 'servicios', ancla: 'bajo-pedido', precio: 'from {agente} + from {agenteMes}/month', texto: 'On your website or WhatsApp: answers from your documents, saves each contact, alerts you about interested customers and books appointments in Google Calendar. Anything else is quoted.' },
        { nombre: 'Automation with n8n or Make', clave: 'servicios', ancla: 'bajo-pedido', precio: 'from {automatizacion}', texto: 'A repetitive task that runs on its own: appointment reminders, alerts or your form connected to your CRM. 3 to 5 days.' },
        { nombre: 'CRM', clave: 'servicios', ancla: 'bajo-pedido', precio: '{crm}', texto: 'Your contacts and customers organized in a free CRM, on your account. 3 to 5 days.' },
        { nombre: 'Lead prospecting', clave: 'servicios', ancla: 'bajo-pedido', precio: 'from {prospeccion}', texto: 'We find businesses or people that match your ideal customer and hand them over organized. 3 to 5 days.' },
        { nombre: 'Invoice dashboard', clave: 'servicios', ancla: 'bajo-pedido', precio: '{facturas}', texto: 'A dashboard with your income, expenses, taxes and best customers, built from your PDF invoices. 3 to 5 days.' },
      ],
    },
    {
      titulo: 'Social media and content',
      filas: [
        { nombre: 'Personal brand analysis', clave: 'servicios', ancla: 'bajo-pedido', precio: '{marca}', texto: 'Where people drop off, from finding you to hiring you, and a 30-day plan. 3 to 4 days.' },
        { nombre: 'Meta Ads audit', clave: 'servicios', ancla: 'bajo-pedido', precio: '{metaads}', texto: 'Your active Facebook and Instagram ads and the pages they lead to, with concrete fixes. We don’t manage campaigns.' },
        { nombre: 'Video editing', clave: 'servicios', ancla: 'bajo-pedido', precio: '{video} per reel · 4 for {video4}', texto: 'Your social media videos, up to 60 seconds, with captions and animations. In 48 to 72 hours.' },
        { nombre: 'YouTube channel analysis', clave: 'servicios', ancla: 'bajo-pedido', precio: '{youtube}', texto: 'Thumbnails, titles, hooks and which videos work, with what to change. 3 to 4 days.' },
      ],
    },
    {
      titulo: 'Online store',
      filas: [
        { nombre: 'Online store analysis', clave: 'servicios', ancla: 'bajo-pedido', precio: '{tienda}', texto: 'Where sales slip away, from the moment people land on your store to checkout. In 5 days.' },
      ],
    },
  ],
  pago: {
    titulo: 'How payment works',
    texto: 'Everything is ordered on WhatsApp: we confirm the price and send you the payment details, by PayPal from any country or SPEI in Mexico. You pay 50 % to start and the other 50 % when we show you the result, before we hand it over. Monthly fees have no lock-in and no automatic charges. Any paid tools needed (for example, Make or Apify) go on your business account.',
    condicionesAntes: 'By ordering you accept our',
    condiciones: 'terms of purchase',
  },
  cta: {
    whatsapp: 'Order a service on WhatsApp',
    mensajeWhatsapp: "Hi, I saw your pricing page and I'd like to order a service.",
    dudas: 'Not sure which one to choose?',
    lex: 'Ask Lex',
    mensajeLex: "I'm not sure which service to choose.",
  },
};

export default t;
