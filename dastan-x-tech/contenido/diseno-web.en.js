// /en/services/web-design copy (English). If you change something here, change the same thing in diseno-web.es.js.
// Data only: no functions (passed from server to client).
const t = {
  metadata: {
    // Keyword map (26-nov-2026): «small business website design services» (US 1,600, KD 22, CPC 12 USD) leads.
    title: 'Small Business Website Design Services | DASTAN X-TECH',
    description: 'Small business website design services at a fixed price: your real brand, services, prices and WhatsApp one tap away, ready for Google and AI.',
    keywords: ['Small business website design services', 'Small business website design', 'Web design for small businesses', 'Web design for local businesses', 'Professional web design', 'AI search optimization'],
    ogTitle: 'Small Business Website Design Services | DASTAN X-TECH',
    ogDescription: 'Website design for small businesses, optimized for local SEO and AI answer engines (AEO).',
  },
  servicioJsonLd: {
    name: 'Small Business Website Design',
    serviceType: 'Website design services for small businesses',
    description: 'We rebuild small business websites with an architecture optimized for local SEO and AI answer engines (AEO), keeping the client’s real brand.',
    areaServed: ['United States', 'Mexico', 'Colombia'],
  },
  hero: {
    etiqueta: 'Service · Small Business Website Design',
    titulo: <>Small business website design, with your brand and your <span className="accent-light">WhatsApp</span> one tap away.</>,
    texto: 'Our small business website design services rebuild your website: your services explained, your prices clear and your WhatsApp always visible. With the structure Google and AI assistants need to understand what you offer.',
    mensajeChat: "I'd like information about Web Design for my business",
    boton: 'Discuss your project',
    tarjetaTitulo: 'What you get',
    tarjetaItems: ['A review of your current website', 'A new, fast, mobile-friendly website', 'Ready for Google and AI'],
    verCaso: 'See a real example ↓',
  },
  caso: {
    etiqueta: 'Real example',
    titulo: <>From their Instagram <span className="accent-light">to their website</span></>,
    intro: 'Succulento is a restaurant in Guadalajara, Mexico, specializing in buffets and catering for events. Using their Instagram (their photos, services and contact details), we prepared this website proposal for them. We can do the same for your business. (The example is in Spanish; your website can be in English, Spanish or both.)',
    items: [
      'With your brand, your services and your real copy: we never make anything up.',
      'Phone and WhatsApp one tap away from the very first second.',
      'Open it on your phone too: that’s where most people will see it.',
    ],
    boton: 'See Succulento’s website ↗',
    url: 'https://superb-mandazi-9c722d.netlify.app/',
    propia: 'Our own website is an example too: the design you’re looking at is dastanxtech.com, built by us.',
  },
  ventajas: {
    titulo: <>More than a <span className="accent-light">pretty website</span></>,
    items: [
      { titulo: 'Ready for Google and AI', texto: <>We structure the code and content so Google and AI assistants understand what you offer, where and at what price: the foundation for being found and recommended. We did it to our own website first: <a href="/en/blog/our-website-seo-report" className="text-link">from 77 to 91 on our SEO report</a>.</> },
      { titulo: 'And if you want, an assistant that never lets anyone slip away', texto: 'Optional: it answers your customers’ questions at any time and saves their name and WhatsApp so you can contact them the next day. Try it right here on this page.' },
      { titulo: 'And after launch, we look after it', texto: 'With website maintenance we check Search Console every month to see how Google finds you, fix any errors that appear and make the small changes you need. We send you the data, not promises.' },
      { titulo: 'Built around your sector', texto: <>Every sector needs different things from its website. We explain it in detail for <a href="/en/services/web-design/dentists" className="text-link">dentists and dental clinics</a>, for <a href="/en/services/web-design/therapists" className="text-link">therapists and counselors</a> and for <a href="/en/services/web-design/lawyers" className="text-link">lawyers and law firms</a>.</> },
    ],
  },
  caminos: {
    titulo: <>Two ways to <span className="accent-light">get started</span></>,
    items: [
      { etiqueta: 'New website', titulo: 'We rebuild your website or create one from scratch', texto: 'With your real brand, your services explained and your WhatsApp one tap away. Ready in under 48 hours once we have your brand and your content.', boton: 'I want a new website', mensajeChat: 'I want a new website for my business', estilo: 'btn btn-suave' },
      { etiqueta: '48-Hour Fix', titulo: 'Already have a website? We fix what’s urgent', texto: 'Within 48 hours we apply the 5 most urgent fixes from your SEO report. If you get the new website afterwards, we deduct it.', boton: 'I want the 48-Hour Fix', mensajeChat: 'I want the 48-Hour Fix for my website', estilo: 'btn btn-outline-light' },
    ],
  },
  faqTitulo: 'Frequently asked questions',
  faq: [
    { q: 'What do your small business website design services include?', a: 'A review of your current website, a new fast and mobile-friendly website with your real brand, your services and prices explained, your phone and WhatsApp one tap away, and the code structure Google and AI assistants need to understand your business. Fixed price, ready in under 48 hours once we have your content.' },
    { q: 'How long does the new website take?', a: 'Under 48 hours from when you give us your brand and your content (logo, copy, services and prices).' },
    { q: 'How much does it cost?', a: '100 USD for a one-page website, ready in under 48 hours. If you need more pages, a blog, two languages or something that isn’t included (an online store, for example), we give you a fixed price before we start, and it doesn’t go up halfway through.' },
    { q: 'What do you need from my business to get started?', a: 'Your real brand: logo, colors, fonts, copy, prices and current reviews. We never make up content that isn’t yours.' },
    { q: 'What if I already have a website?', a: 'We analyze it first: we give you an honest review with concrete, observable problems — each with the reason it costs you customers — before touching anything.' },
    { q: 'What if I don’t want a new website?', a: 'If you already have a website and only want to fix the most urgent issues, there’s the 48-Hour Fix: for 49 USD we apply the 5 most urgent fixes from your SEO report within 48 hours. If you order Web Design within the next 30 days, we deduct it.' },
    { q: 'Can my website be in English?', a: 'Yes. We work remotely with small businesses in the United States and Latin America, and your website can be in English, Spanish or both.' },
    { q: 'Does the website include the 24/7 automated chat?', a: 'It’s optional: an assistant that answers questions at any time and saves the name and WhatsApp of whoever asks, so no one slips away. It costs a one-time 49 USD set-up plus 15 USD a month with no lock-in, or it’s included in the Monthly Implementation Plan if it fits your business. It’s the same one you can try on this page.' },
    { q: 'Do you offer website maintenance?', a: 'Yes, for 35 USD a month with no lock-in. Every month we check your website in Search Console and PageSpeed, fix any technical errors that appear, make small changes to copy, prices or opening hours and improve the content of one page. We send you a short report on what improved, what didn’t and what to adjust next. It doesn’t include building links from other websites or promise rankings: SEO takes months and also depends on your competitors and your business’s reputation online. To see the data you add us as a user in Search Console; we don’t need your passwords.' },
    { q: 'How do you check that the website works?', a: 'Before handing it over we run it through PageSpeed Insights (speed on mobile and desktop), Google’s Rich Results Test (so Google reads your services, hours and prices correctly) and Is It Agent Ready (so AI assistants can read it), and we send you the results. After launch, Search Console tells us whether Google has indexed it and which searches you show up for.' },
  ],
  cierre: {
    titulo: 'Want to know what your website is missing?',
    texto: 'Get a free SEO report on your website: your score from 0 to 100 and the 5 most urgent fixes, as a PDF on WhatsApp. No website yet? We create one for you, even from your Instagram. We reply as soon as possible.',
    botonDiagnostico: 'Get my free SEO report',
    whatsappTexto: "Hi, I saw the Web Design page and I'd like my free SEO report.",
    whatsappEnlace: 'or message us on WhatsApp →',
  },
};

export default t;
