'use client';
import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PortadaArticulo from '@/components/PortadaArticulo';
import { REVISIONES } from '@/lib/revisiones';
import { ruta } from '@/lib/i18n';

// English version of /blog/auditamos-nuestra-propia-web. If the Spanish article changes, change this one too.
// It's a dated case study: it describes the site as it was on September 22, 2026.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  inLanguage: 'en',
  headline: 'We audited our own website with our Digital Business Audit',
  author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Founder', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com/en' } },
  publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com/en' },
  datePublished: '2026-09-22',
  dateModified: REVISIONES['/en/blog/we-audited-our-own-website'],
  description: 'We applied our own Digital Business Audit to dastanxtech.com. Here’s what we found, what we’ve already fixed and what’s still pending.',
  mainEntityOfPage: 'https://dastanxtech.com/en/blog/we-audited-our-own-website',
  image: 'https://dastanxtech.com/portadas/we-audited-our-own-website.png',
};

const h2 = { fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' };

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
          Internal case study · September 22, 2026
        </p>
        <h1 className="art-h1">
          We audited our own website with our Digital Business Audit
        </h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Founder of DASTAN X-TECH · 4 min read
          </p>
        </div>

        <PortadaArticulo slug="we-audited-our-own-website" />

        <p className="art-entrada">
          We sell a Digital Business Audit that reviews where a business is losing time and customers, with real evidence, not guesswork. It seemed fair to hold ourselves to the same standard before asking anyone else to. This is what we found on <strong>dastanxtech.com</strong>, without dressing anything up.
        </p>

        <h2 className="art-h2">What was already good</h2>
        <ul className="art-lista">
          <li>Complete metadata (title, description, Open Graph, Twitter Card, canonical) on every page.</li>
          <li><code>sitemap.xml</code> and <code>robots.txt</code> set up correctly, HTTPS active, responsive design.</li>
          <li>Google Search Console property verified.</li>
        </ul>

        <h2 className="art-h2">What we found wrong</h2>
        <ul className="art-lista">
          <li>Zero external presence: no mention of the brand in any directory, indexed social network or third-party site.</li>
          <li>No Google Business Profile.</li>
          <li>Not a single review or testimonial published anywhere.</li>
          <li>No FAQs or <code>FAQPage</code> schema on the service pages.</li>
          <li>Stray English text on the home page, breaking consistency with the rest of the site, which was in Spanish.</li>
          <li>Being new, the site didn&apos;t show up in Google&apos;s index yet.</li>
        </ul>

        <h2 className="art-h2">What we&apos;ve already fixed</h2>
        <p className="art-p">
          We added FAQs and <code>FAQPage</code> schema to the three service pages, added site-wide <code>Organization</code> structured data, translated the stray English text, and linked the founder&apos;s LinkedIn profile in the structured data as a first external signal.
        </p>

        <h2 className="art-h2">What&apos;s still pending</h2>
        <p className="art-p">
          Getting our first real customer reviews, adding more directories and external mentions, and keeping on publishing content like this. Google indexing hadn&apos;t arrived yet — that&apos;s expected for a domain only a few weeks old, and we&apos;re monitoring it.
        </p>

        <h2 className="art-h2">What happened next (December 2026 update)</h2>
        <p className="art-p">
          We followed the plan from this audit. We set up profiles on directories such as Clutch, GoodFirms, TechBehemoths, Sortlist and Trustpilot, and Google now indexes our pages. We also ran the review twice more: with our <a href={ruta('blogDiagnosticoSeo', 'en')} className="text-link">SEO report</a> and with <a href={ruta('blogAuditorAeo', 'en')} className="text-link">our AEO auditor</a>, where we went from 94 to 97 out of 100.
        </p>
        <p className="art-p">
          What is still missing is reviews: they will come with our first clients. We share that here like everything else, because an honest audit also shows what is not solved yet.
        </p>
        <p className="art-p">
          If you want to do the same with your website, start with the basics on this list: a complete Google Business Profile, profiles on the directories in your industry and FAQs on your service pages. They are small changes that help Google and AI understand what you do.
        </p>

        <div className="art-cta">
          <p className="art-cta-texto">
            Want to know what we&apos;d find in your business?
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: { diagnostico: true } }))}
            type="button"
            className="btn btn-primary">
            Get my free SEO report
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" lang="en" />
    </div>
  );
}
