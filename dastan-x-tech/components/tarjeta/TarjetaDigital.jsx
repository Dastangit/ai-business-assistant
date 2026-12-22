'use client';

import { useEffect, useRef, useState } from 'react';
import s from './TarjetaDigital.module.css';

const WHATSAPP = '+1 605 500 3653';
const WA_URL = 'https://wa.me/16055003653?text=Hola%20Agust%C3%ADn%2C%20vi%20tu%20tarjeta';
const CORREO = 'dastanxtech.services@gmail.com';
const WEB_URL = 'https://dastanxtech.com/?t=2'; // t=2: visitas desde la tarjeta digital (t=1 es la impresa)

const SERVICIOS = [
  ['Páginas web', 'Rápidas y pensadas para vender'],
  ['Google y Maps (SEO)', 'Que te encuentren al buscarte'],
  ['ChatGPT y Gemini (IA)', 'Que la IA recomiende tu negocio'],
  ['Automatizaciones', 'WhatsApp, citas y recordatorios'],
  ['Programación a medida', 'Apps, reservas y tiendas online'],
  ['Marketing digital', 'Auditoría, redes y contenido'],
];

const Icono = {
  wa: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.5 4.5 0 0 1-2.2-2.2l.8-1-1-2Z" /></svg>,
  web: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" /></svg>,
  mail: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></svg>,
  girar: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></svg>,
  contacto: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>,
  compartir: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8" /><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5" /></svg>,
};

export default function TarjetaDigital() {
  const [cara, setCara] = useState(0); // grados de reposo: múltiplos de 180
  const [arrastre, setArrastre] = useState(null); // { y, x } en grados mientras se arrastra o se inclina
  const [aviso, setAviso] = useState('');
  const inicio = useRef(null);

  const vueltas = Math.round(cara / 180);
  const reverso = Math.abs(vueltas) % 2 === 1;
  const girar = () => setCara((c) => c + 180);

  function abajo(e) {
    inicio.current = { x: e.clientX, y: e.clientY, movido: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function mover(e) {
    const r = e.currentTarget.getBoundingClientRect();
    if (!inicio.current) {
      // Ratón por encima (sin pulsar): leve inclinación hacia el puntero
      if (e.pointerType !== 'mouse') return;
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      setArrastre({ y: px * 14, x: -py * 10, brillo: [px + 0.5, py + 0.5], suave: true });
      return;
    }
    const dx = e.clientX - inicio.current.x;
    const dy = e.clientY - inicio.current.y;
    if (Math.hypot(dx, dy) > 6) inicio.current.movido = true;
    if (!inicio.current.movido) return;
    setArrastre({ y: (dx / r.width) * 200, x: Math.max(-18, Math.min(18, (-dy / r.height) * 30)), brillo: [0.5 + dx / r.width, 0.3] });
  }

  function arriba() {
    const ini = inicio.current;
    inicio.current = null;
    if (!ini) return;
    if (!ini.movido) {
      girar();
    } else if (arrastre) {
      // Al soltar, se queda en la cara más cercana
      setCara((c) => Math.round((c + arrastre.y) / 180) * 180);
    }
    setArrastre(null);
  }

  async function compartir() {
    const url = 'https://dastanxtech.com/tarjeta';
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Agustín Tamayo · DASTAN X-TECH', text: 'Mi tarjeta digital', url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setAviso('Enlace copiado');
    } catch {
      /* el usuario cerró el menú de compartir */
    }
  }

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(''), 2200);
    return () => clearTimeout(t);
  }, [aviso]);

  const ry = cara + (arrastre?.y || 0);
  const rx = arrastre?.x || 0;
  const [bx, by] = arrastre?.brillo || [0.3, 0.2];

  return (
    <main className={s.pagina}>
      <div className={s.escena}>
        <div
          className={`${s.tarjeta} ${arrastre && !arrastre.suave ? s.arrastrando : ''}`}
          style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg)`, '--bx': `${bx * 100}%`, '--by': `${by * 100}%` }}
          role="button"
          tabIndex={0}
          aria-label={reverso ? 'Tarjeta, reverso: pulsa para ver el frente' : 'Tarjeta, frente: pulsa para ver el reverso'}
          onPointerDown={abajo}
          onPointerMove={mover}
          onPointerUp={arriba}
          onPointerCancel={arriba}
          onPointerLeave={() => !inicio.current && setArrastre(null)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              girar();
            }
          }}
        >
          {/* ---------- Frente ---------- */}
          <section className={`${s.cara} ${s.frente}`} aria-hidden={reverso}>
            <div className={s.glow} />
            <div className={s.marca}>
              <img src="/marca/dx-oscuro.svg" alt="" />
              <span>DASTAN X-TECH</span>
            </div>
            <div className={s.chip} aria-hidden="true">
              <i /><i /><i />
            </div>
            <h1 className={s.nombre}>Agustín Tamayo</h1>
            <p className={s.cargo}>
              <span className={s.ed}>Consultor digital</span>
              <b>Webs, SEO, IA y automatizaciones</b>
            </p>
            <ul className={s.datos}>
              <li>{Icono.wa}{WHATSAPP}</li>
              <li>{Icono.web}dastanxtech.com</li>
              <li>{Icono.mail}{CORREO}</li>
            </ul>
            <div className={s.qrbox}>
              <div className={s.qr}><img src="/tarjeta/qr-whatsapp.svg" alt="QR para escribirme por WhatsApp" /></div>
              <p>Escríbeme<br />por <b>WhatsApp</b></p>
            </div>
            <div className={s.brillo} />
          </section>

          {/* ---------- Reverso ---------- */}
          <section className={`${s.cara} ${s.reverso}`} aria-hidden={!reverso}>
            <div className={s.cabecera}>
              <div>
                <h2 className={s.titulo}>Lo digital de tu negocio,<br /><em>en un solo lugar</em></h2>
                <p className={s.sub}>De la programación a que te encuentren en internet</p>
              </div>
              <div className={s.qrWeb}><img src="/tarjeta/qr-web.svg" alt="QR a dastanxtech.com" /></div>
            </div>
            <div className={s.servicios}>
              {SERVICIOS.map(([t, d]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <div className={s.pie}>
              <p><b>Escanea el QR:</b> ejemplos y precios en dastanxtech.com<br /><span>México · Colombia · EE. UU. · Cuba · 100 % en remoto</span></p>
            </div>
            <div className={s.brillo} />
          </section>
        </div>
      </div>

      <p className={s.pista}>{Icono.girar} Toca o arrastra la tarjeta para girarla</p>

      <nav className={s.acciones} aria-label="Contacto">
        <a className={s.principal} href={WA_URL} target="_blank" rel="noopener">{Icono.wa}Escríbeme por WhatsApp</a>
        <a href="/tarjeta/agustin-tamayo.vcf" download>{Icono.contacto}Guardar contacto</a>
        <button type="button" onClick={compartir}>{Icono.compartir}Compartir</button>
        <a href={WEB_URL}>{Icono.web}Ejemplos y precios</a>
      </nav>
      <p className={s.aviso} role="status">{aviso}</p>
    </main>
  );
}
