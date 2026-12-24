import { Instrument_Serif } from 'next/font/google';

// La cursiva de la portada, para el bocadillo de Lex (components/LexEsquina.jsx), que sale en todas las páginas.
// Va aparte de lib/fuente-editorial.js para no precargarla: se descarga cuando Lex habla por primera vez.
export const fuenteLex = Instrument_Serif({
  weight: '400',
  style: 'italic',
  subsets: ['latin'],
  variable: '--font-lex',
  display: 'swap',
  preload: false,
});
