'use client';
import { useEffect, useRef, useState } from 'react';
import Lex from '@/lib/lex3d';
import { fuenteLex } from '@/lib/fuente-lex';
import s from './LexEsquina.module.css';

// Lex en 3D en la esquina: sustituye al botón del chat. ChatWidget la carga tras el primer gesto del visitante y,
// si el equipo no puede con ella (alFallar), deja el botón de siempre.

// Frases del bocadillo, con los saltos de línea a mano para que quepa junto a Lex.
// Van según lo que ofrece el chat en cada página (prop `diagnostico` de ChatWidget): fuera de 'chat' no se nombra el diagnóstico.
// La segunda de cada lista es la única que sale con movimiento reducido.
const FRASES = {
  es: {
    clic: '¡Haz clic\nen mí!',
    chat: ['¡Hola!\nSoy Lex.', '¿Dudas?\nPregúntame.', '¿Cómo te\nencuentran\nen Google?', '¿Tu web recibe\nvisitas y nadie\nte escribe?', 'Pide tu\ndiagnóstico SEO\ngratis.', '¿Aún no\ntienes web?\nTe ayudo.', '¿La IA habla\nde tu negocio?'],
    final: ['¡Hola!\nSoy Lex.', '¿Dudas?\nPregúntame.', '¿Qué necesita\ntu negocio?\nCuéntame.'],
    ninguno: ['¡Hola!\nSoy Lex.', '¿La IA habla\nde tu negocio?', '¿Te encuentran\nen ChatGPT?', '¿Dudas?\nPregúntame.'],
    web: ['¡Hola!\nSoy Lex.', '¿Aún no\ntienes web?\nTe ayudo.', '¿Cuánto costaría\nla tuya?\nPregúntame.', '¿Dudas?\nPregúntame.'],
  },
  en: {
    clic: 'Click\nme!',
    chat: ['Hi!\nI’m Lex.', 'Questions?\nAsk me.', 'How do people\nfind you\non Google?', 'Getting visits\nbut no\nmessages?', 'Get your\nfree SEO\nreport.', 'No website\nyet? I can\nhelp.', 'Does AI\nmention your\nbusiness?'],
    final: ['Hi!\nI’m Lex.', 'Questions?\nAsk me.', 'What does your\nbusiness need?\nTell me.'],
    ninguno: ['Hi!\nI’m Lex.', 'Does AI\nmention your\nbusiness?', 'Can people\nfind you\non ChatGPT?', 'Questions?\nAsk me.'],
    web: ['Hi!\nI’m Lex.', 'No website\nyet? I can\nhelp.', 'What would\nyours cost?\nAsk me.', 'Questions?\nAsk me.'],
  },
};
const BOTONES = '.btn-primary, .btn-suave, .btn-clave'; // al pasar por ellos, pulgar arriba
const DICHAS = 'lex-frases'; // cuántas frases lleva en esta visita: los enlaces recargan la página y así no vuelve a presentarse

// Hacia dónde mira en cada momento del chat, que queda arriba a su izquierda
const MIRADAS = { atenta: [-0.5, 0.6], escribe: [-0.85, 0.35], piensa: [0.45, 0.85], feliz: [-0.4, 0.5], apenada: [-0.3, -0.7] };
const PROXIMA = 'lex-proxima'; // hora a partir de la que puede volver a hablar, también en la página siguiente
// De una frase a la siguiente, de 15 a 20 s; en móvil, de 25 a 30, porque el bocadillo cae sobre el texto
const pausa = (movil) => (movil ? 25000 : 15000) + Math.random() * 5000;
const VISTA = 'lex-vista'; // ya ha entrado en esta visita: en las páginas siguientes (y al cambiar de idioma) no vuelve a volar

// Todo lo que pasa fuera de React: la entrada, las frases y los gestos. frases() devuelve las de la página actual
function darVida({ lex, tactil, esquina, lienzo, mente, boton, frases }) {
  const fin = new AbortController();
  const { signal } = fin;
  const texto = mente.querySelector('b');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const movil = matchMedia('(max-width: 1023px)');
  let dichas = 0, proxima = 0, dichaEn = 0, volar = true, vez = 0, encima = false, activa = false, ultimoScroll = 0;
  let turno, vuelve, paso, ideas;
  try {
    dichas = Number(sessionStorage.getItem(DICHAS)) || 0;
    proxima = Number(sessionStorage.getItem(PROXIMA)) || 0;
    volar = sessionStorage.getItem(VISTA) !== '1';
    sessionStorage.setItem(VISTA, '1');
  } catch { /* sin almacenamiento */ }

  // La letra del bocadillo se descarga durante la entrada: si llegaba con la primera frase ya en pantalla, daba un tirón.
  // Con una red muy lenta no se espera más de 2,5 s
  const letra = Promise.race([
    document.fonts.load(`italic 400 21px ${getComputedStyle(esquina).getPropertyValue('--font-lex')}`).catch(() => { /* sale con Georgia */ }),
    new Promise((sigue) => { setTimeout(sigue, 2500); }),
  ]);

  const callar = (como = 'vuelve') => {
    clearTimeout(turno);
    if (mente.dataset.e === 'sale') mente.dataset.e = como;
    else if (mente.dataset.e === 'piensa') mente.dataset.e = '';
  };
  const pensar = (frase, alSalir) => {
    let n = 0;
    texto.replaceChildren(...frase.split(/(\s)/).map((t) => {
      if (!t.trim()) return t;
      const palabra = document.createElement('span');
      palabra.textContent = t;
      palabra.style.setProperty('--n', n++);
      return palabra;
    }));
    mente.dataset.e = 'piensa';
    lex.idea();
    turno = setTimeout(() => { mente.dataset.e = 'sale'; alSalir?.(); }, 280);
  };
  const apuntar = (n, cuando) => {
    dichas = n; proxima = cuando;
    try { sessionStorage.setItem(DICHAS, n); sessionStorage.setItem(PROXIMA, cuando); } catch { /* sin almacenamiento */ }
  };
  const hablar = () => {
    clearTimeout(turno);
    if (!activa) return;
    if (performance.now() - ultimoScroll < 850) { turno = setTimeout(hablar, 900); return; } // cuando pare el scroll
    if (mente.dataset.e === 'sale') { callar(); turno = setTimeout(hablar, 240); return; }
    if (encima) { pensar(frases().clic); return; }
    const una = quieto.matches; // con movimiento reducido, una sola frase por visita
    if (una && dichas) return;
    const falta = proxima - Date.now();
    if (falta > 0) { turno = setTimeout(hablar, falta); return; }
    const lista = frases().lista;
    pensar(una ? lista[1] : lista[dichas % lista.length], () => {
      dichaEn = performance.now();
      apuntar(dichas + 1, Date.now() + pausa(movil.matches));
      turno = setTimeout(() => { callar(); hablar(); }, 4150);
    });
  };

  const polvo = () => {
    for (const [x, y] of [[-58, -10], [-34, -24], [34, -24], [58, -10]]) {
      const p = document.createElement('i');
      p.className = s.polvo;
      p.style.setProperty('--x', `${x}px`);
      p.style.setProperty('--y', `${y}px`);
      esquina.append(p);
      setTimeout(() => p.remove(), 700);
    }
  };
  const salir = () => {
    vez++; activa = false; encima = false;
    clearTimeout(paso); clearTimeout(vuelve); clearInterval(ideas); callar();
    lienzo.dataset.e = '';
    lex.mirada = null;
    lex.hacer('idle');
  };
  // Con el chat abierto se queda al lado, atenta: mira lo que escribes, piensa mientras llega la respuesta y la celebra
  let antes = '', celebrado = false;
  const conversar = (ahora) => {
    const momento = ahora === 'feliz' && celebrado ? 'atenta' : ahora; // los datos enviados se celebran una vez
    if (!antes) { salir(); volar = false; lex.hacer('feliz', 1100); }
    clearInterval(ideas);
    lex.mirada = MIRADAS[momento];
    if (momento === 'piensa') { lex.idea(); ideas = setInterval(() => lex.idea(), 900); }
    if (momento === 'feliz') { celebrado = true; lex.hacer('feliz', 2800); }
    else if (antes === 'piensa' && momento !== 'apenada') lex.hacer('bien', 1800);
    antes = momento;
  };
  const despedir = () => { antes = ''; entrar(); };
  const entrar = () => {
    salir();
    const mia = vez;
    const empezar = () => letra.then(() => { if (mia === vez) { activa = true; hablar(); } });
    if (quieto.matches || !volar) { volar = true; empezar(); return; }
    void lienzo.offsetWidth; // reinicia la animación si vuelve a entrar
    // En pantallas táctiles se asoma desde abajo: cruzar la pantalla volando se veía a tirones
    if (tactil) {
      lienzo.dataset.e = 'asoma';
      lex.hacer('saludo', 2000);
      paso = setTimeout(empezar, 900);
      return;
    }
    lienzo.dataset.e = 'entra';
    lex.caer();
    paso = setTimeout(() => {
      lienzo.dataset.e = 'aterriza';
      polvo();
      lex.hacer('saludo', 2000);
      paso = setTimeout(empezar, 450);
    }, 800);
  };

  const conRaton = (hacer) => (e) => { if (e.pointerType !== 'touch') hacer(e); };
  boton.addEventListener('pointerenter', conRaton(() => { if (antes) return; encima = true; lex.hacer('saludo'); hablar(); }), { signal });
  boton.addEventListener('pointerleave', conRaton(() => { if (antes) return; encima = false; lex.hacer('idle'); hablar(); }), { signal });
  let sobreBoton = null;
  document.addEventListener('pointerover', conRaton((e) => {
    const cta = e.target.closest?.(BOTONES) ?? null;
    if (cta === sobreBoton) return;
    sobreBoton = cta;
    if (activa && !encima) lex.hacer(cta ? 'bien' : 'idle');
  }), { passive: true, signal });
  // Con el scroll se desplaza hacia donde va la página y vuelve al parar. Es CSS: no cuesta un dibujo nuevo.
  // El gesto (caer agarrada al aro o impulsarse) lo hace lex.scroll
  let quietud, rumbo = 0;
  const desplazar = (v) => {
    const nuevo = Math.abs(v) < 0.05 ? rumbo : Math.sign(v);
    clearTimeout(quietud);
    quietud = setTimeout(() => { rumbo = 0; delete lienzo.dataset.scroll; }, 160);
    if (nuevo === rumbo) return;
    rumbo = nuevo;
    lienzo.dataset.scroll = nuevo > 0 ? 'baja' : 'sube';
  };
  let y0 = scrollY, t0 = performance.now();
  addEventListener('scroll', () => {
    const t = performance.now(), v = (scrollY - y0) / Math.max(t - t0, 8);
    y0 = scrollY; t0 = t; ultimoScroll = t;
    if (antes) return;
    if (!quieto.matches) { lex.scroll(v); desplazar(v); }
    if (!activa) return;
    // Si el scroll se lleva la frase antes de poder leerla, no cuenta: la repite al parar
    if (dichaEn && mente.dataset.e === 'sale' && !encima && t - dichaEn < 1500) apuntar(dichas - 1, 0);
    dichaEn = 0;
    callar('humo');
    clearTimeout(vuelve);
    vuelve = setTimeout(hablar, 900);
  }, { passive: true, signal });

  return { despedir, conversar, destruir: () => { salir(); clearTimeout(quietud); fin.abort(); } };
}

// Todo diciembre y hasta el 6 de enero, incluido.
const esNavidad = (f) => f.getMonth() === 11 || (f.getMonth() === 0 && f.getDate() <= 6);

export default function LexEsquina({ abierto, momento, oscuro, lang, diagnostico, texto, botonRef, alPulsar, alListo, alFallar }) {
  const [lista, setLista] = useState(false);
  const esquinaRef = useRef(null);
  const lienzoRef = useRef(null);
  const menteRef = useRef(null);
  const vidaRef = useRef(null);
  const propsRef = useRef({});

  useEffect(() => { propsRef.current = { lang, diagnostico, alListo, alFallar }; });

  useEffect(() => {
    // El lienzo se crea aquí y no en el JSX: al destruir a Lex se suelta su contexto WebGL y ese lienzo ya no sirve
    const lienzo = lienzoRef.current;
    const canvas = document.createElement('canvas');
    lienzo.append(canvas);
    const tactil = matchMedia('(pointer: coarse)').matches;
    const lex = new Lex(canvas, {
      oscuro, tactil,
      gorro: esNavidad(new Date()), // gorro de Navidad en lugar de la estrella
      alListo: () => { setLista(true); propsRef.current.alListo(); },
      alFallar: () => propsRef.current.alFallar(),
    });
    vidaRef.current = darVida({
      lex, lienzo, tactil,
      esquina: esquinaRef.current,
      mente: menteRef.current,
      boton: botonRef.current,
      frases: () => {
        const f = FRASES[propsRef.current.lang] ?? FRASES.es;
        return { clic: f.clic, lista: f[propsRef.current.diagnostico] ?? f.chat };
      },
    });
    return () => { vidaRef.current.destruir(); lex.destruir(); canvas.remove(); };
  }, [oscuro, botonRef]);

  useEffect(() => {
    if (!lista) return;
    if (abierto) vidaRef.current.conversar(momento);
    else vidaRef.current.despedir();
  }, [lista, abierto, momento]);

  return (
    <div ref={esquinaRef} className={`${s.esquina} ${oscuro ? s.oscuro : ''} ${abierto ? s.charla : ''} ${fuenteLex.variable}`} hidden={!lista}>
      <div className={s.sombra}></div>
      <button ref={botonRef} type="button" className={s.boton} onClick={alPulsar} aria-label={texto}></button>
      <div ref={lienzoRef} className={s.lienzo}></div>
      {/* El bocadillo repite lo que ya dice el botón: los lectores de pantalla no lo leen */}
      <div ref={menteRef} className={s.mente} aria-hidden="true">
        <i style={{ '--d': '6px', '--x': '1px', '--y': '-1px', '--r': '0s' }}></i>
        <i style={{ '--d': '10px', '--x': '-7px', '--y': '-13px', '--r': '0.1s' }}></i>
        <i style={{ '--d': '15px', '--x': '-19px', '--y': '-28px', '--r': '0.2s' }}></i>
        <div className={s.globo} onClick={alPulsar}>
          <b></b>
          <svg viewBox="0 0 26 18">
            <rect x="1.9" y="-1" width="14.2" height="4" />
            <path d="M1 1.6 C4 9 12 15 24 17 C19 12 17 6 17 1.6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
