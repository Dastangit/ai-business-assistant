// Home page copy (English). If you change something here, change the same thing in inicio.es.js.
// Data only: no functions (passed from server to client).

const t = {
  nav: {
    principal: 'Main',
    irInicio: 'DASTAN X-TECH, go to home page',
    servicios: 'Services',
    wa: 'Message us on WhatsApp at +1 605-500-3653',
  },
  etiqueta: 'Digital consulting, AI and automation',
  // The headline is split in two: the second part gets the brand violet
  titulo: 'Find out why your business isn’t getting ',
  tituloDestacado: 'more customers online.',
  subtitulo: 'Your score from 0 to 100 and the 5 most urgent fixes for your website.',
  botonDiagnostico: 'Get your free SEO report',
  puntos: ['Every issue comes with proof', 'We never ask for your passwords', '100% remote'],
  // Top line of the editorial home page (mono, above the headline)
  // No brand name: it is already in the site header
  cabecera: ['Digital consulting, AI and automation', 'United States · Mexico · Spain · Colombia · Rest of the world'],
  // Card to the right of the hero: an excerpt of public/ejemplo-diagnostico-seo.html (fictional business, in Spanish) and the real case from the blog
  muestra: {
    aria: 'Sample of the free SEO report',
    bajar: 'See a sample report',
    etiqueta: 'Sample · SEO report',
    nota: 32,
    deCien: 'out of 100',
    negocio: 'Clínica Dental Olmedo',
    aviso: 'Fictional business',
    urgentesTitulo: 'The 5 most urgent issues',
    urgentes: ['Google doesn’t know what the clinic does or where it is', 'Google doesn’t recognize it as a local business', 'On mobile, the page overflows the screen'],
    enlace: 'See the full sample (in Spanish) →',
    real: 'Real case: our own website, from 77 to 92 →',
  },
  quienes: {
    etiqueta: 'Team',
    titulo: 'Who we *are*',
    // Two paragraphs: on mobile, a single one was a 13-line block
    texto: [<>We are <strong>Agustín Tamayo (Dastan)</strong>, founder of DASTAN X-TECH, and <strong>Isdiel Martínez</strong>, digital consultant and strategist.</>, <>We work with small businesses in any industry —clinics, spas, salons, home services, shops, professional firms— that do great work but don&apos;t show it online: the website doesn&apos;t convince, the WhatsApp number is hard to find or answered late, and when someone asks an AI, it recommends the competition. We work 100% remotely with businesses in the United States, Mexico, Colombia, Spain and the rest of the world.</>],
    enlace: 'Our story →',
  },
  // Same order as the photos in components/paginas/Inicio.jsx: Dastan, Isdiel
  equipo: [
    { nombre: 'Agustín Tamayo (Dastan)', rol: 'Founder of DASTAN X-\u2060TECH', credencial: 'SEO Essentials certificate · Semrush Academy', credencialUrl: 'https://static.semrush.com/academy/certificates/9efab89dbb/agustin-tamayo_25.pdf', alt: 'Agustín Tamayo (Dastan), founder of DASTAN X-TECH' },
    { nombre: 'Isdiel Martínez', rol: 'Digital consultant and strategist', alt: 'Isdiel Martínez, digital consultant and strategist at DASTAN X-TECH' },
  ],
  // Prices (fixed) must match PRECIOS in app/api/chat/route.js.
  // items isn't shown on the home page (cards without bullets): the /servicios page uses it
  servicios: {
    etiqueta: 'Services',
    // Doesn't repeat the hero headline (already about losing customers); /servicios keeps its own line
    titulo: 'What we do for your *business*',
    grupoWeb: 'Website and visibility',
    grupoIa: 'Automation and AI',
    cinta: 'Our services',
    cintaDiagnostico: 'Free SEO report',
    cintaMarketing: 'Marketing & Social Media',
    todos: 'See all services →',
    // No page of their own: each row opens the chat with its question. Names follow what people search (Semrush and Google, 28-Nov-2026)
    ia: [
      { title: 'AI WhatsApp Assistant', cta: 'Check pricing', text: 'A virtual receptionist that answers your WhatsApp 24/7, on a secondary business number.', mensaje: 'I want information about the Virtual WhatsApp Receptionist' },
      { title: 'AI chatbot for your website', nombreCinta: 'Chatbot for your website', cta: 'Try it here', text: 'Answers your customers’ questions at any hour, using your business information.', mensaje: 'I want information about the 24/7 Automated Chat for my website' },
      { title: 'AI automation for small businesses', nombreCinta: 'Business process automation', cta: 'Tell us your case', text: 'Appointment reminders, quote follow-ups and review requests that run on their own, built with n8n and Make.', mensaje: 'I want to automate processes in my business' },
      { title: 'CRM for your customers', cta: 'See what’s included', text: 'Your contacts organized in a CRM, linked to your website form, so no customer slips through.', mensaje: 'I want information about a CRM for my business' },
    ],
    tarjetas: [
      {
        clave: 'disenoWeb',
        capturaAlt: 'Web design example: homepage of a spa clinic with a button to book an appointment',
        label: '01 · Web',
        title: 'Web Design',
        text: 'We rebuild your current website with your real brand: your services, your prices and your WhatsApp one tap away.',
        items: ['An honest review of your current website.', 'A new, responsive website, ready to publish.', 'WhatsApp and phone always visible.'],
        link: 'Learn more about Web Design →',
        price: '100 USD',
      },
      {
        clave: 'auditoria',
        capturaAlt: 'Business audit example: report for a fictional dental clinic with its scores and figures',
        label: '02 · Audit',
        title: 'Digital Business Audit',
        nombreCinta: 'Business Audit',
        text: 'We pinpoint exactly where your business is losing time and money, with evidence, not guesswork.',
        items: ['Digital presence score out of 100.', 'Tech maturity score out of 5.', 'Process analysis.', 'A phased action plan.'],
        link: 'Discover the Digital Business Audit →',
        price: '200 USD',
      },
      {
        clave: 'aeo',
        capturaAlt: 'AEO audit report for dastanxtech.com with a score of 97 out of 100',
        label: '03 · AI & AEO',
        title: 'AI Search Optimization (AEO)',
        nombreCinta: 'Google & AI Visibility',
        text: 'Get your business recommended by AI, not just found in Google searches.',
        items: ['Google Business Profile and social media in order.', 'Content AI can quote.', 'Reviews and trust signals.'],
        link: 'Explore AI Search Optimization →',
        price: '150 USD',
      },
    ],
  },
  pruebas: {
    etiqueta: 'Proof',
    titulo: 'We tested it on *our own website* first',
    a: 'went to',
    items: [
      { clave: 'blogDiagnosticoSeo', etiqueta: 'SEO report', antes: 77, despues: 91, texto: 'We ran our website through the same report we send you for free, and fixed what it found.', enlace: 'Read the case →' },
      { clave: 'blogAuditorAeo', etiqueta: 'AEO auditor', antes: 94, despues: 97, texto: 'We measured whether AI understands and can quote our website, and tuned it up to 97 out of 100.', enlace: 'See how we measured it →' },
      { clave: 'blogConsultorAeo', etiqueta: 'Is It Agent Ready · level', antes: 4, despues: 5, texto: 'Cloudflare’s test for AI agents: we moved up to level 5, “Agent-Native”, the highest.', enlace: 'See the result →' },
    ],
  },
  pasos: {
    etiqueta: 'Method',
    titulo: 'How we *work*',
    items: [
      { titulo: 'We start with a free report', texto: 'Before we sell you any service, we review your website and send you your SEO score from 0 to 100 and the 5 most urgent fixes, as a PDF. No website yet? We start by building one.' },
      { titulo: 'We use data to pick the searches worth targeting', texto: 'With Semrush’s tools we see how people search for what you offer and pick the phrases you can really compete for. We build your website, your Google Business Profile and your content around them.' },
      { titulo: 'We make the changes and check them', texto: 'Search Console tells us whether Google already sees your website; PageSpeed, whether it loads fast on mobile and desktop; Is It Agent Ready, whether AI assistants can read it. Nothing is taken for granted until we measure it and show you the proof.' },
      { titulo: 'Every month, we show you what changed', texto: 'With website maintenance or the Monthly Implementation Plan, we review your data every month and tell you what improved, what didn’t and what to adjust next. No promises of top rankings: just data.' },
    ],
    herramientas: 'Tools we use: Google Search Console · PageSpeed Insights · Semrush · Is It Agent Ready',
  },
  // Questions people type into Google (autocomplete and Semrush, 28-Nov-2026). Answers also go out as FAQPage:
  // plain text. Prices must match PRECIOS and OTROS in app/api/chat/route.js
  faq: {
    etiqueta: 'FAQ',
    titulo: 'What people *ask us* most',
    items: [
      { p: 'What does the free SEO report include?', r: 'Your score from 0 to 100 and the 5 most urgent fixes for your website, as a PDF, each with its evidence. We never ask for passwords: we work from what anyone can see online.', enlace: { clave: 'auditoriaGratis', texto: 'More about the free report →' } },
      { p: 'How much does a small business website cost?', r: 'Our Web Design costs 100 USD, one-time: we rebuild your website with your real brand, your services and your WhatsApp one tap away.', enlace: { clave: 'blogPrecioWeb', texto: 'How much does a website cost in 2026? →' } },
      { p: 'Do you offer website maintenance?', r: 'Yes, for 35 USD a month with no lock-in: every month we check your website in Search Console and PageSpeed, fix errors, make small changes and send you a report on what improved and what to adjust next. We don’t promise rankings: we give you the data.', enlace: { clave: 'disenoWeb', texto: 'More about Web Design →' } },
      { p: 'How much does an AI chatbot cost?', r: 'The AI WhatsApp Assistant costs 150 USD to set up and 39 USD a month; the 24/7 Automated Chat for your website, 49 USD to set up and 15 USD a month. No lock-in: if you skip a month, the service pauses.' },
      { p: 'What can a small business automate?', r: 'Whatever repeats every day: appointment reminders, quote follow-ups, review requests, or moving contacts from your website into a CRM. A one-off automation costs from 70 USD, one-time, and is set up in your own accounts.' },
      { p: 'How do I get my business to show up in ChatGPT?', r: 'AI recommends businesses it understands and trusts: a clear website it can quote, a complete Google Business Profile and reviews. That is what we call AI Search Optimization (AEO).', enlace: { clave: 'blogChatgpt', texto: 'How to show up in ChatGPT →' } },
      { p: 'Do you work with businesses outside the United States?', r: 'Yes. We work 100% remotely with businesses in the United States, Mexico, Colombia, Spain and the rest of the world. Outside Mexico you pay by PayPal in USD or bank transfer.' },
    ],
  },
  cierre: {
    etiqueta: 'Start free',
    titulo: "Let's talk about *your business*",
    texto: 'Leave us your name, your website and your WhatsApp, and we will send you, for free, your SEO score from 0 to 100 and the 5 most urgent fixes, as a PDF. We reply as soon as possible.',
    boton: 'Send me my free report',
  },
};

export default t;
