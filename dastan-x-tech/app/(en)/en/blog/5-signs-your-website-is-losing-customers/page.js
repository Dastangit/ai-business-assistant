'use client';
import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PortadaArticulo from '@/components/PortadaArticulo';
import { REVISIONES } from '@/lib/revisiones';

// English version of /blog/5-senales-web-cuesta-clientes. If the Spanish article changes, change this one too.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  inLanguage: 'en',
  headline: '5 signs your website is losing you customers',
  author: { '@type': 'Person', name: 'Agustín Tamayo', alternateName: 'Dastan Tamayo', jobTitle: 'Founder', worksFor: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com/en' } },
  publisher: { '@type': 'Organization', '@id': 'https://dastanxtech.com/#organization', name: 'DASTAN X-TECH', url: 'https://dastanxtech.com/en' },
  datePublished: '2026-09-23',
  dateModified: REVISIONES['/en/blog/5-signs-your-website-is-losing-customers'],
  description: 'The 5 most common signs that make a visitor leave without booking or buying, and what they look like fixed on our own website.',
  mainEntityOfPage: 'https://dastanxtech.com/en/blog/5-signs-your-website-is-losing-customers',
  image: 'https://dastanxtech.com/portadas/5-signs-your-website-is-losing-customers.png',
};

const h2 = { fontSize: '1.5rem', fontWeight: '600', color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: '2.5rem', marginBottom: '1rem' };
const p = { lineHeight: '1.8', marginBottom: '1rem' };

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
          Practical guide · September 23, 2026
        </p>
        <h1 className="art-h1">
          5 signs your website is losing you customers
        </h1>
        <div className="byline">
          <div className="byline-avatar" aria-hidden="true">AT</div>
          <p className="byline-text">
            <strong>Agustín Tamayo (Dastan)</strong>
            Founder of DASTAN X-TECH · 5 min read
          </p>
        </div>

        <PortadaArticulo slug="5-signs-your-website-is-losing-customers" />

        <p className="art-entrada">
          Before we propose a Digital Business Audit, the first thing we review is the website. These five signs are the ones we see most often. We find them again and again on local business websites, and every one of them can be fixed.
        </p>

        <h2 className="art-h2">1. There&apos;s no clickable phone number or WhatsApp anywhere</h2>
        <p className="art-p">
          If the only way to get in touch is a 6-field form, you&apos;ve already lost anyone who needs something sorted today or tomorrow. A form is a lot of friction for a decision made in seconds. The fix is simple: phone and WhatsApp visible and clickable from the first screen, and again at the end of the page.
        </p>

        <h2 className="art-h2">2. Completely empty scroll sections</h2>
        <p className="art-p">
          Whole blank screens between one section and the next make visitors think the page has ended or is broken, and they leave before reaching the real information. The page should always move on to new content, never to an empty gap.
        </p>

        <h2 className="art-h2">3. Repeated banners that look like spam</h2>
        <p className="art-p">
          The same promo notice repeated several times in a row (and sometimes cut off on mobile) reads like advertising spam and undermines professionalism right when the first impression is being formed. A clean header, with the business name and a direct way to get in touch, says much more.
        </p>

        <h2 className="art-h2">4. No address, opening hours or way to find you</h2>
        <p className="art-p">
          If your business depends on people showing up in person, not showing your address and hours in a fixed place (footer or contact bar) is a direct hit to bookings. That information has to be always visible and clickable, not hidden or missing.
        </p>

        <h2 className="art-h2">5. Services aren&apos;t listed anywhere</h2>
        <p className="art-p">
          Showing photos without explaining which specific treatments or products you offer leaves visitors not knowing what they can book or which one suits them, so they don&apos;t decide and they leave. Each service needs its own space, with a clear name and context, before the contact button.
        </p>

        <h2 className="art-h2">How to check your website in ten minutes</h2>
        <p className="art-p">
          Open your website on your phone, the way a customer would, and ask yourself five questions: can I call or message on WhatsApp without scrolling? Can I find the address and opening hours in under ten seconds? Do I know which services you offer and which one suits me? Is any part of the page blank? Does any banner repeat? Then ask someone who does not know your business to do the same and watch where they get stuck: that is your first fix.
        </p>
        <h2 className="art-h2">It matters on Google and in AI too</h2>
        <p className="art-p">
          These signs do not only drive people away. Google and AI assistants read the same pages: if your phone number, address or services are not written on the website, they cannot show them when someone asks about a business like yours.
        </p>

        <div className="art-cta">
          <p className="art-cta-texto-corto">
            Here&apos;s what it looks like fixed in practice: the website we prepared for Succulento, a restaurant in Guadalajara, Mexico, from their Instagram (it&apos;s in Spanish).
          </p>
          <a
            href="https://superb-mandazi-9c722d.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="art-volver">
            See the example website ↗
          </a>
          <br />
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('abrir-chat', { detail: 'I read the post about the 5 signs and I want to know how my website is doing' }))}
            type="button"
            className="btn btn-primary">
            Check how my website is doing
          </button>
        </div>
      </article>

      </main>
      <SiteFooter tone="light" lang="en" />
    </div>
  );
}
