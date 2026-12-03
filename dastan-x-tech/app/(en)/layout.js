import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import GlobalChatWidget from "@/components/GlobalChatWidget";
import MedirContactos from "@/components/MedirContactos";
import AvisoIdioma from "@/components/AvisoIdioma";
import RestaurarScroll from "@/components/RestaurarScroll";
import { alternates } from "@/lib/i18n";

// Layout raíz de la versión en inglés (/en/…): <html lang="en">. El español tiene el suyo en app/(es)/layout.js
import JsonLdSitio from './JsonLdSitio';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: '#0A090E',
};

export const metadata = {
  metadataBase: new URL('https://dastanxtech.com'),
  title: 'DASTAN X-TECH | Digital & AI Consulting for Small Business',
  description: 'Find out why your business isn’t getting more customers online. Free SEO report, web design, Google and AI search optimization, and AI automation.',
  alternates: alternates('inicio', 'en'),
  openGraph: {
    title: 'DASTAN X-TECH | Digital & AI Consulting for Small Business',
    description: 'Free SEO report for your website: your score from 0 to 100 and the 5 most urgent fixes. Digital business audit, web design and AI search optimization for small businesses.',
    url: 'https://dastanxtech.com/en',
    siteName: 'DASTAN X-TECH',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayoutEn({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "if(/FBAN|FBAV|FB_IAB|Instagram/.test(navigator.userAgent))document.documentElement.classList.add('fb-iab')" }} />
        <JsonLdSitio />
      </head>
      <body>
        <AvisoIdioma />
        <RestaurarScroll />
        {children}
        <GlobalChatWidget />
        <Analytics />
        <MedirContactos />
      </body>
    </html>
  );
}
