'use client';
import React from 'react';
import { respuestaAeo } from '@/lib/lexRespuestas';
import AvisoServicio from '@/components/AvisoServicio';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { REVISIONES } from '@/lib/revisiones';
import { ruta } from '@/lib/i18n';

// English version of /blog/que-hace-un-consultor-aeo. If the Spanish article changes, change this one too.
// Is It Agent Ready (isitagentready.com/dastanxtech.com): Oct 29 level 4; Nov 19 level 5 «Agent-Native».
// The scanner then tightened level 5 (real auth.md agent registration + A2A Agent Card with a real A2A
// service). Dec 15: level 4 «Agent-Integrated». Decided not to implement level 5 for now.
// Old Nov 19 breakdown: Content 100, Bot Access Control 100, Discoverability 3/4,
// APIs/Auth/MCP/Skills 3/8 (API catalog, MCP Server Card and Agent Skills; not auth.md or OAuth).
// On October 29 it was level 4 «Agent-Integrated», 40 points, with APIs/MCP at 0/8.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  inLanguage: 'en',
  headline: 'AEO consultant: what we do, with a real example',
  author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Founder', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com/en' } },
  publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com/en' },
  datePublished: '2026-10-29',
  dateModified: REVISIONES['/en/blog/what-does-an-aeo-consultant-do'],
  description: 'What an AEO consultant checks so ChatGPT, Gemini and Perplexity recommend your business, using our own website: level 4 of 5 on Cloudflare’s Is It Agent Ready.',
  mainEntityOfPage: 'https://dastanxtech.com/en/blog/what-does-an-aeo-consultant-do',
  image: 'https://dastanxtech.com/opengraph-image',
};

const h2 = { fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' };
const lista = { lineHeight: '1.9', paddingLeft: '1.3rem', marginBottom: '1rem' };

export default function BlogPost() {
  return (
    <div className="theme-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* CABECERA CON ENLACES */}
      <SiteHeader tone="light" lang="en" />
      <main id="contenido">

      <article className="art">
        <p className="label-mono art-mb">
          Practical guide · October 29, 2026
        </p>
        <h1 className="art-h1">
          AEO consultant: what we do, with a real example
        </h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Founder of DASTAN X-TECH · 5 min read
          </p>
        </div>

        <p className="art-entrada">
          An AEO consultant gets your business ready so AI assistants —ChatGPT, Gemini, Perplexity or Claude— understand it, trust it and recommend it when someone asks about a service like yours. It’s the work we do at DASTAN X-TECH. Here it is step by step, with our own website as the example.
        </p>

        <AvisoServicio servicio="aeo" lang="en" />

        <h2 className="art-h2">AEO and SEO in one sentence</h2>
        <p className="art-p">
          SEO aims to get you into Google’s list of results. AEO (Answer Engine Optimization) aims to make you <strong>the answer</strong> when someone asks an AI “what’s the best option near me?”. One doesn’t replace the other: AEO builds on a website that already works well on Google. For the concept with an example, see <a href={ruta('blogAeo', 'en')} className="text-link">what is AEO</a>.
        </p>

        <h2 className="art-h2">What an AEO consultant checks, step by step</h2>
        <ol className="art-lista-mb">
          <li><strong>That AI can get in.</strong> Your robots.txt doesn’t lock out the bots from ChatGPT, Claude, Perplexity or Google, and it says how they may use your content.</li>
          <li><strong>That it can read you.</strong> Google runs a website’s JavaScript; most AI assistants don’t. If your content only appears after the JavaScript loads, to them the page is empty.</li>
          <li><strong>That it understands what you are.</strong> Structured data that tells machines, in a format they read, what business you are, what you sell and where you work.</li>
          <li><strong>That it can quote you.</strong> Services, prices, hours and FAQs written as clear answers that AI can repeat word for word when it recommends you.</li>
          <li><strong>That it trusts you.</strong> A tidy Google Business Profile, social profiles with the same details as your website, a legal notice and real reviews. AI recommends what it can confirm in several places.</li>
          <li><strong>That your website is ready for AI agents.</strong> We measure it with <a href="https://isitagentready.com" target="_blank" rel="noopener noreferrer" className="text-link">Is It Agent Ready</a>, Cloudflare’s free test, and fix whatever lowers the score.</li>
        </ol>

        <h2 className="art-h2">Our case: dastanxtech.com</h2>
        <p className="art-p">
          Before doing it for any client, we did it for our own website. On our AEO auditor, which answers the 8 questions AI asks before recommending a business, we went from 94 to 97 out of 100; the story is in <a href={ruta('blogAuditorAeo', 'en')} className="text-link">we perfected our website with our AEO auditor</a>.
        </p>
        <p className="art-p">
          On Is It Agent Ready, the website is now at <strong>level 4 of 5, “Agent-Integrated”</strong>. This is what it already meets:
        </p>
        <ul className="art-lista-mb">
          <li><strong>Content.</strong> Any page can be requested in Markdown, the text format AI agents prefer.</li>
          <li><strong>Bot Access Control.</strong> The robots.txt lets AI bots in and says how they may use the content (Content-Signal).</li>
          <li><strong>Discoverability.</strong> robots.txt, sitemap and headers that tell agents where the website’s description lives.</li>
          <li><strong>APIs, MCP and skills.</strong> A public, read-only MCP server with our services, prices and pages; its discovery card; a “skill” that tells agents how to answer questions about us; and an API catalog.</li>
        </ul>
        <p className="art-p">
          On November 19 it reached level 5. Then Is It Agent Ready tightened that level: it now asks for agent registration with OAuth and auth.md, and an A2A card pointing to an agent other agents can talk to. We left it out on purpose: that registration is for websites where an agent logs into a private account —booking, buying, seeing a customer’s data—, and ours only offers public information. We’d rather stay at level 4 and say so than build a registration nobody needs just to raise the score.
        </p>
        <p className="art-p">
          <a href="https://isitagentready.com/dastanxtech.com" target="_blank" rel="noopener noreferrer" className="text-link">See the dastanxtech.com result on Is It Agent Ready →</a>
        </p>

        <h2 className="art-h2">What an AEO consultant shouldn’t promise you</h2>
        <ul className="art-lista-mb">
          <li>That ChatGPT will recommend you no matter what, or a specific score: nobody controls what an AI answers.</li>
          <li>Results without real reviews: those aren’t fixed with code but with happy clients.</li>
          <li>Miracles on a broken website: if yours isn’t in good shape, fixing it comes first.</li>
        </ul>

        <h2 className="art-h2">How much it costs</h2>
        <p className="art-p">
          If you want to <a href={ruta('aeo', 'en')} className="text-link">hire an AEO consultant</a>, our AI Search Optimization (AEO) costs <strong>150 USD</strong>, a fixed price. It needs a website in good shape: if yours isn’t, or you don’t have one, the first step is <a href={ruta('disenoWeb', 'en')} className="text-link">Web Design</a>, for <strong>100 USD</strong>. And if you want everything together, the All-in-One Package (Web Design + Digital Business Audit + AEO) costs 400 USD.
        </p>

        <div className="art-cta-claro">
          <p className="art-cta-claro-texto">
            Want AI to recommend your business?
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: { pregunta: "I'd like information about AI Search Optimization (AEO)", respuesta: respuestaAeo('en') } }))}
            type="button"
            className="btn btn-suave">
            Ask about AI Search Optimization
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" lang="en" />
    </div>
  );
}
