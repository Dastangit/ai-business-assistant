// Lex en 3D: el orbe crema de los vídeos con brazos y manos. WebGL puro, sin librerías ni archivo de modelo.
// Lo carga components/LexEsquina.jsx tras el primer gesto del visitante. El prototipo con los botones para probar
// los gestos está fuera del repo (Workspace/X-Tech/Lex-3D/prototipo.html).
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 uRes,uLook,uAnt,uMI,uMD;uniform vec3 uRot,uDet,uAro,uCuerpo,uMano,uOjo,uMej,uDest;uniform vec4 uBI,uBD;
uniform float uT,uBlink,uFeliz,uGuino,uSmile,uSusto,uStretch,uY,uDark,uHat;
// uBI/uBD: ángulo del brazo, largo, giro de la mano, z · uMI/uMD: puño 0-1, pulgar arriba 0-1 · uAro: altura, giro, inclinación
#define K .86 // tamaño del cuerpo respecto al aro y las manos
const vec3 CREMA=vec3(.955,.945,.915),ROJO=vec3(.87,.13,.15),TINTA=vec3(.18,.122,.333);
float gM,gL=.05; // gL: margen para saltarse piezas lejanas
// Giros de la postura: iguales en todo el dibujo, se calculan una vez por píxel (en main) y no en cada paso del rayo
mat2 gZ,gX,gY,gB,gAZ,gAX,gG;vec4 gCI,gCD;vec3 gN,gEX,gEY;float gS;
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float cono(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a,pa=p-a;float l2=dot(ba,ba),rr=r1-r2,a2=l2-rr*rr,il=1./l2,y=dot(pa,ba),z=y-l2;vec3 xv=pa*l2-ba*y;float x2=dot(xv,xv),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;
 if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il-r1;return(sqrt(x2*a2*il)+y*rr)*il-r1;}
void u(inout float d,float e,float m){if(e<d){d=e;gM=m;}}
void gorro(inout float d,vec3 p,float s){
 p/=s;vec3 pt=vec3(-.5+uAnt.x*.8,.4+uAnt.y*.6,0.);
 float g=smin(cono(p,vec3(0.,.02,0.),vec3(-.12,.42,0.),.36,.18),cono(p,vec3(-.12,.42,0.),pt,.18,.06),.1);
 u(d,g*s,3.);vec3 q=p;q.y*=1.5;u(d,(length(vec2(length(q.xz)-.36,q.y))-.11)*.66*s,4.);u(d,(length(p-pt)-.12)*s,4.);
}
// mano sencilla de tres dedos y pulgar. x = hacia los dedos, y = hacia el pulgar · puño: 0 abierta, .5 relajada (dedos juntos), 1 cerrada
float mano(vec3 q,float puno,float pul,float lado){
 q/=1.22;q.y*=lado<0.?-1.:1.;float ab=abs(lado),ab1=1.-smoothstep(0.,.5,puno),ci=smoothstep(.5,1.,puno);
 float l=mix(mix(.185,.215,ab1),.115,ci),z=ci*.03,k=mix(.075,.03,ab1);
 float d=ell(q-vec3(.07,0.,0.),vec3(.115,.095,.08));
 d=smin(d,cap(q,vec3(.09,.04,z),vec3(l-.015,mix(.032,.115,ab1),z),.043),k);
 d=smin(d,cap(q,vec3(.09,0.,z),vec3(l+.012,0.,z),.046),k);
 d=smin(d,cap(q,vec3(.09,-.04,z),vec3(l-.02,mix(-.032,-.11,ab1),z),.042),k);
 return 1.22*smin(d,cap(q,vec3(.04,.05*ab,.03),mix(vec3(mix(.115,.10,ab1),mix(.105,.165,ab1)*ab,.045),vec3(.065,.215,.03),pul),.038),.035);
}
// brazo recto, de una pieza: del costado a la mano
vec4 codo(vec4 b){return vec4(cos(b.x)*b.y,sin(b.x)*b.y,cos(b.x+b.z),sin(b.x+b.z));}
void brazo(inout float d,vec3 p,vec4 b,vec4 c,vec2 m){
 vec3 s=vec3(.61*K,-.01,.04),w=s+vec3(c.xy,b.w);
 u(d,cono(p,s,w,.08,.06),6.);
 float co=c.z,se=c.w;vec3 q=p-w;float lim=length(q-vec3(co,se,0.)*.11)-.33;
 if(lim>gL){u(d,lim,6.);return;}
 q=vec3(q.x*co+q.y*se,-q.x*se+q.y*co,q.z);
 u(d,mano(q,m.x,m.y,smoothstep(-1.1,-.4,b.x+b.z)*2.-1.),6.);
}
vec3 entra(vec3 p){p.y-=uY;p.xy=gZ*p.xy;p.y/=uStretch;p.xz*=gS;return p;}
vec3 gira(vec3 p){p.xz=gX*p.xz;p.yz=gY*p.yz;return p;}
float map(vec3 p){
 p=entra(p);float d=1e3;gM=1.;vec3 h=gira(p)/K;
 u(d,(length(h)-.62)*K,1.);
 vec3 a=p;a.xz=gB*a.xz;
 brazo(d,a,uBD,gCD,uMD);brazo(d,vec3(-a.x,a.yz),uBI,gCI,uMI);
 // anillo: va suelto y llega tarde a cada movimiento
 vec3 o=p-vec3(0.,uAro.x,0.);o.xy=gAZ*o.xy;o.yz=gAX*o.yz;
 u(d,length(vec2(length(o.xz)-.87,o.y))-.019,5.);
 // en diciembre y hasta el 6 de enero, gorro de Navidad; el resto del año, broche: destello de cuatro puntas pegado a la superficie, gira en su plano
 if(uHat<.5){vec3 g=h-gN*.665;float lb=(length(g)-.2)*K;if(lb>gL)u(d,lb,2.);else{
 g=vec3(dot(g,gEX),dot(g,gEY),dot(g,gN)*1.3);g.xy=gG*g.xy;g=abs(g);
 u(d,min(cono(g,vec3(0.),vec3(0.,.17,0.),.062,.012),cono(g,vec3(0.),vec3(.17,0.,0.),.062,.012))*.8*K,2.);}}
 // el gorro gira alrededor del centro de la cabeza: así el borde se apoya igual por los dos lados
 else{vec3 k=h;k.xy=mat2(.980067,-.198669,.198669,.980067)*k.xy;k.y-=.565;float lg=(length(k-vec3(-.1,.22,0.))-.52)*K;if(lg>gL)u(d,lg,3.);else gorro(d,k*K,.8*K);}
 return d*.92;
}
vec3 cara(vec3 q,vec3 col,float luz){
 vec2 f=q.xy-uLook*vec2(.06,.06);float aa=2.7/uRes.y,sx=sign(f.x);
 vec2 o=vec2(abs(f.x)-.175,f.y-.075);
 float ch=length((o-vec2(.115,-.135))/vec2(1.25,1.))-.052;
 col=mix(col,uMej*luz,smoothstep(.022,-.022,ch)*.62);
 float cierra=max(uFeliz,sx<0.?uGuino:0.),ab=max(1.-uBlink,.1);
 vec2 c=vec2(o.x,o.y/ab/(1.+uSusto*.22));c.y-=clamp(c.y,-.068,.068);
 float ojo=(length(c)-.058)*mix(.35,1.,ab);
 vec2 k=o+vec2(0.,.035);float arco=max(abs(length(k)-.075)-.021,-k.y-.004);
 float d=mix(ojo,arco,step(.5,cierra));
 vec2 m=f-vec2(0.,-.075);float r=mix(.034,.07,uSmile);
 float boca=max(abs(length(m)-r)-.0135,m.y+.25*r),oo=length((m+vec2(0.,.045))/vec2(.85,1.))-.04*uSusto;
 d=min(d,uSusto>.4?oo:boca);
 col=mix(col,uOjo,smoothstep(aa,-aa,d));
 float br=length(o-vec2(-.016*sx,.045))-.019; // brillo del ojo
 return mix(col,uOjo.g>.5?uDet:vec3(1.),smoothstep(aa,-aa,br)*(1.-step(.5,cierra))*(1.-step(.3,uBlink)));
}
void main(){
 gZ=R(uRot.z);gX=R(uRot.x);gY=R(uRot.y);gB=R(uRot.x*.35);gAZ=R(uAro.y);gAX=R(uAro.z);gG=R(uT*.9);gS=sqrt(uStretch);gCI=codo(uBI);gCD=codo(uBD);
 gN=normalize(vec3(.52,.62,.62));gEX=normalize(cross(vec3(0.,1.,0.),gN));gEY=cross(gN,gEX);
 vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;
 vec3 ro=vec3(0.,0.,7.),rd=normalize(vec3(uv*1.27,-7.));
 float t=5.6,md=1e3,mm=1.,d;bool hit=false;
 for(int i=0;i<64;i++){d=map(ro+rd*t);if(d<.002){hit=true;break;}if(d<md){md=d;mm=gM;}t+=d;if(t>8.3)break;}
 float px=2.54/uRes.y,gr=mix(.022,.012,uDark);
 vec3 borde=mix(TINTA,vec3(.78,.70,.92),uDark);
 if(!hit){bool an=abs(mm-5.)<.5;float a=an?1.-smoothstep(0.,px*1.3,md):1.-smoothstep(gr-px*.7,gr+px*.7,md);if(a<=0.){gl_FragColor=vec4(0.);return;}gl_FragColor=vec4((an?uDet:borde)*a,a);return;}
 vec3 p=ro+rd*t;float m=gM; // la pieza del último paso
 // Cuatro muestras para la normal y una para la sombra de contacto. En un bucle, con map escrito una sola vez:
 // el programa es mucho más corto y la página no se congela mientras se prepara
 vec3 n=vec3(0.);float ao=1.;
 for(int i=0;i<5;i++){
  vec3 e=i==0?vec3(1.,-1.,-1.):i==1?vec3(-1.,-1.,1.):i==2?vec3(-1.,1.,-1.):vec3(1.);
  if(i==4){n=normalize(n);gL=.13;e=n*40.;}
  float v=map(p+e*.003);
  if(i<4)n+=e*v;else ao=clamp(.35+.65*v/.11,0.,1.);
 }
 vec3 L=normalize(vec3(-.5,.85,.8));
 float dif=clamp(dot(n,L)*.5+.5,0.,1.),nv=clamp(dot(n,-rd),0.,1.);
 float banda=mix(dif,smoothstep(.34,.62,dif),.5);
 bool aro=abs(m-5.)<.5,cre=m<1.5||abs(m-4.)<.5||m>5.5;
 vec3 base=m<1.5?uCuerpo:m>5.5?uMano:cre?CREMA:abs(m-3.)<.5?ROJO:aro?uDet:uDest;
 vec3 som=cre?vec3(.76,.70,.87):vec3(.62,.54,.80);
 vec3 lz=mix(som,vec3(1.04),banda)*mix(vec3(.78,.73,.88),vec3(1.),ao);
 vec3 col=base*lz;
 vec3 q=gira(entra(p))/K;
 bool orbe=m<1.5&&abs(length(q)-.62)<.006;
 if(orbe&&q.z>0.)col=cara(q,col,lz.x);
 col+=pow(max(dot(reflect(rd,n),L),0.),cre?42.:24.)*(cre?.5:.35);
 col+=uDet*pow(1.-nv,2.5)*.16;
 if(!aro)col=mix(borde,col,smoothstep(mix(.05,.0,uDark),mix(.26,.12,uDark),nv));
 gl_FragColor=vec4(col,1.);
}`;
// Poses de un brazo (el izquierdo es su espejo): ángulo · largo · giro de la mano · z · puño · pulgar
const POSE = {
  reposo: [-1.33, .33, 0, .08, .5, 0],
  saludo: [.98, .36, .2, .12, 0, 0],
  pulgar: [.30, .27, -.30, .30, 1, 1],
  arriba: [1.05, .42, .1, .06, 0, 0],
  abajo: [-1.45, .47, 0, .02, .5, 0],
  brazada: [-.15, .44, 0, .06, 0, 0],
};
const ARO = { r: .87, cintura: -.08, hombro: [.525, -.01] };
// Crema y violeta. aro (también el destello): [sobre claro, sobre oscuro]
const COLOR = { cuerpo: '#F4F1E9', ojo: '#1F2228', mejilla: '#E07A5F', aro: ['#7C3AED', '#A855F7'] };
const U = ['uRes','uLook','uAnt','uRot','uDet','uAro','uCuerpo','uMano','uOjo','uMej','uDest','uBI','uBD','uMI','uMD','uT','uBlink','uFeliz','uGuino','uSmile','uSusto','uStretch','uY','uDark','uHat'];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

export default class Lex {
  // alListo: ya puede dibujarse · alFallar: sin WebGL, sin tarjeta gráfica o demasiado lenta (queda el botón de siempre)
  constructor(canvas, { oscuro = false, gorro = false, tactil = false, alListo, alFallar } = {}) {
    Object.assign(this, { c: canvas, oscuro, gorro, tactil, alFallar, modo: 'idle', mirada: null, hasta: 0, dir: 0, dirFin: 0, dirIni: 0, leve: 0, leveFin: 0, agarra: 0, scrollHasta: 0, vel: 0, coste: 0, T: 0, foto: false, m: {}, visible: true, nitidez: tactil ? 3 : 2, minima: tactil ? 2 : 1.5, lentos: 0, medidos: 0, muyLentos: 0, vivaHasta: 0 });
    this.quieto = matchMedia('(prefers-reduced-motion: reduce)');
    this.raton = { x: null, y: null };
    this.fin = new AbortController();
    const { signal } = this.fin;
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { this.raton.x = e.clientX; this.raton.y = e.clientY; } }, { passive: true, signal });
    document.documentElement.addEventListener('pointerleave', () => { this.raton.x = this.raton.y = null; }, { signal });
    canvas.addEventListener('webglcontextlost', () => this.fallar(), { signal });
    const gl = this.gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) { this.fallar(); return; }
    // Compila en segundo plano si el navegador puede: así no se congela la página en móviles
    const paralelo = gl.getExtension('KHR_parallel_shader_compile');
    const p = gl.createProgram();
    for (const [tipo, codigo] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const o = gl.createShader(tipo); gl.shaderSource(o, codigo); gl.compileShader(o); gl.attachShader(p, o);
    }
    gl.linkProgram(p);
    const bucle = (t) => { this.raf = requestAnimationFrame(bucle); this.pintar(t); };
    // El primer dibujo es el más caro (la tarjeta gráfica termina de preparar el programa): se hace antes de enseñarla,
    // para que no coincida con la entrada. El segundo dice cuánto tarda este equipo y ajusta la nitidez
    let vuelta = 0;
    const calentar = () => {
      const antes = performance.now(); this.previo = antes - 40; this.pintado = null; this.pintar(antes);
      if (this.fin.signal.aborted) return;
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); // espera a que termine de dibujar
      if (!vuelta++) { this.raf = requestAnimationFrame(calentar); return; }
      const ms = performance.now() - antes;
      const nitida = this.nitidez;
      if (ms > 9) this.nitidez = Math.max(this.minima, nitida * Math.sqrt(9 / ms));
      this.coste = ms * (this.nitidez / nitida) ** 2; // lo que tardará cada dibujo, en ms
      this.previo = performance.now(); this.pintado = null;
      this.io.observe(canvas);
      this.raf = requestAnimationFrame(bucle);
      alListo?.();
    };
    const preparar = () => {
      if (paralelo && !gl.isContextLost() && !gl.getProgramParameter(p, paralelo.COMPLETION_STATUS_KHR)) { this.raf = requestAnimationFrame(preparar); return; }
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.fallar(); return; }
      gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      this.u = {}; U.forEach((n) => { this.u[n] = gl.getUniformLocation(p, n); });
      this.previo = performance.now(); this.parpadeo = this.previo + 1800;
      this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.pintado = null; });
      this.raf = requestAnimationFrame(calentar);
    };
    this.raf = requestAnimationFrame(preparar);
  }
  fallar() { if (this.fin.signal.aborted) return; this.destruir(); this.alFallar?.(); }
  destruir() {
    this.fin.abort(); cancelAnimationFrame(this.raf); this.io?.disconnect();
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  // Si el equipo no llega a unos 25 fotogramas por segundo, baja la nitidez (nunca tanto que se vea borrosa) y,
  // si ni así llega a 18, se queda como una foto nítida que solo cambia con los gestos.
  // El límite deja fuera los 30 fps del modo de ahorro de batería, que no son lentitud
  vigilar(ms) {
    if (ms > 250) return; // pestaña en segundo plano o un tirón suelto de la página
    this.medidos++; if (ms > 40) this.lentos++; if (ms > 55) this.muyLentos++;
    if (this.medidos < 30) return;
    const lenta = this.lentos > 18, muyLenta = this.muyLentos > 18; this.medidos = this.lentos = this.muyLentos = 0;
    if (lenta && this.nitidez > this.minima) this.nitidez = this.minima;
    else if (muyLenta) this.foto = true;
  }
  // 'saludo' | 'bien' (pulgar y guiño) | 'feliz' (brazos arriba) | 'idle'; ms = 0 lo mantiene
  hacer(modo, ms = 0) { const t = performance.now(); this.modo = modo; this.hasta = ms ? t + ms : 0; this.vivaHasta = t + 700; }
  // La estrella da un salto: se le acaba de ocurrir algo
  idea() { if (this.m.ay && !this.quieto.matches) this.m.ay.v += 1.6; }
  // La entrada volando: cae y se agarra al aro
  caer() { this.dir = 1; this.dirIni = performance.now(); this.agarra = this.dirIni + 190; this.dirFin = this.dirIni + 480; }
  // Scroll de la página (v en px/ms, > 0 si baja). Al bajar cae: el aro se le escapa por arriba, lo agarra y se cuelga de él.
  // Al subir se impulsa con los brazos y mira hacia arriba. Acaba casi a la vez que el scroll, y si es muy lento solo
  // mira hacia donde va. El desplazamiento lo pone LexEsquina con CSS.
  // En pantallas táctiles el gesto se dibuja con cuentagotas (ver pintar), para no quitarle fluidez a la página
  scroll(v) {
    const t = performance.now();
    // Media de los últimos avisos: un salto suelto en un scroll lento no la hace caer
    v = this.vel = ((t < this.scrollHasta ? this.vel : 0) + v) / 2;
    const d = Math.sign(v), va = Math.abs(v);
    this.vivaHasta = t + 700; this.scrollHasta = t + 140;
    if (va > .15 || (va > .02 && d === this.dir)) {
      // Con la rueda el scroll va a golpes: si aún no ha soltado el aro, sigue agarrada en vez de empezar de nuevo
      if (d !== this.dir) { this.dir = d; this.dirIni = t; this.agarra = this.m.aroY?.x > .4 ? 0 : t + 190; }
      this.dirFin = Math.max(this.dirFin, t + 180); this.leve = 0;
    } else if (!this.dir) { this.leve = Math.max(-1, Math.min(1, v / .3)) * .5; this.leveFin = t + (this.tactil ? 280 : 120); }
  }
  // Muelle hacia obj. Si el fotograma tardó mucho se avanza en pasos cortos: sigue estable y a su velocidad real
  mu(k, obj, dt, r = 120, a = 14) {
    const m = this.m[k] ??= { x: obj, v: 0 }, n = Math.ceil(dt / .017), h = dt / n;
    for (let i = 0; i < n; i++) { m.v += ((obj - m.x) * r - m.v * a) * h; m.x += m.v * h; }
    return m.x;
  }
  pintar(ahora) {
    if (!this.visible || document.hidden) { this.previo = ahora; return; }
    // Táctil y con la página en marcha: dibuja el arranque del gesto usando como mucho una cuarta parte del tiempo de la
    // tarjeta gráfica y luego mantiene la postura; el temblor de la caída lo pone el CSS
    const frugal = this.tactil && ahora < this.scrollHasta;
    if (frugal && (!this.dir || ahora - this.dirIni > 650)) { this.previo = ahora; return; }
    if (this.hasta && ahora > this.hasta) this.hacer('idle');
    if (ahora > this.leveFin) this.leve = 0;
    // En reposo, 30 fps: gasta la mitad. Con un gesto (y mientras vuelve de él), hasta 60-90
    const viva = this.modo !== 'idle' || this.dir || this.leve || ahora < this.vivaHasta;
    if (ahora - this.previo < (frugal ? Math.max(30, this.coste * 4) : viva ? 10 : 30)) return;
    if (this.dir && ahora > this.dirFin) this.dir = 0;
    const c = this.c, ancho = c.clientWidth || (innerWidth <= 760 ? 106 : 146); // oculta mide 0: su tamaño en LexEsquina.module.css
    const parado = this.quieto.matches || this.foto, clave = [this.oscuro, this.gorro, this.modo, this.mirada, this.dir, ancho].join();
    if (parado && this.pintado === clave) return;
    if (parado) this.m = {};
    else if (!frugal && (this.modo !== 'idle' || this.dir)) this.vigilar(ahora - this.previo);
    if (this.fin.signal.aborted) return;
    const dt = Math.min((ahora - this.previo) / 1000, .1); this.previo = ahora;
    if (!parado) this.T += dt; // tiempo propio: tras una pausa sigue donde estaba, sin saltos
    const T = parado ? 0 : this.T;
    const cae = this.dir > 0, sube = this.dir < 0;
    const r = c.getBoundingClientRect(), dpr = Math.min(Math.max(devicePixelRatio || 1, 1.6), this.nitidez);
    const w = Math.round(ancho * dpr), h = w;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    // Mira al frente, a la persona; solo sigue el cursor si está cerca (de 60 a 180 px del borde se va soltando)
    const g = this.mu('g', this.leve, dt, 420, 36); // scroll leve, de -1 (sube) a 1 (baja)
    let lx = Math.sin(T * .5) * .04, ly = Math.sin(T * .37) * .03;
    if (this.mirada) { lx += this.mirada[0]; ly += this.mirada[1]; } // [x, y] de -1 a 1: con el chat abierto atiende a la conversación
    else if (this.raton.x !== null) {
      const x = this.raton.x - r.left - r.width / 2, y = r.top + r.height / 2 - this.raton.y, l = Math.hypot(x, y), R = r.width / 2 + 60;
      const k = Math.min(Math.max((R + 120 - l) / 120, 0), 1), cerca = k * k * (3 - 2 * k), f = cerca / Math.max(l, R);
      lx = lx * (1 - cerca) + x * f; ly = ly * (1 - cerca) + y * f;
    }
    // Mira hacia donde va: abajo al caer, arriba al subir
    if (cae || sube) { lx *= .25; ly = cae ? -1.15 : 1.15; }
    ly -= g * .9;
    lx = this.mu('lx', lx, dt, 90, 15); ly = this.mu('ly', ly, dt, 130, 17);
    let bl = 0; const b = ahora - this.parpadeo;
    if (b > 0 && !parado) { bl = Math.sin(Math.min(b / 170, 1) * Math.PI); if (b > 170) this.parpadeo = ahora + 2000 + Math.random() * 3500; }
    const M = this.modo, p = nombre => [...POSE[nombre]];
    let izq = p(M === 'feliz' ? 'arriba' : 'reposo'), der = p({ feliz: 'arriba', bien: 'pulgar', saludo: 'saludo' }[M] ?? 'reposo');
    if (M === 'saludo') { const k = Math.sin(T * 11); der[0] += k * .2; der[2] += k * .22; }
    if (M === 'feliz') { const k = Math.sin(T * 13); izq[0] += k * .14; der[0] -= k * .14; }
    if (M === 'bien') der[0] += Math.sin(T * 6) * .05;
    if (M === 'idle') { izq[0] += Math.sin(T * 1.7) * .05; der[0] += Math.sin(T * 1.7 + .6) * .05; }
    izq[0] += Math.abs(g) * .55; der[0] += Math.abs(g) * .55;
    // Al subir da una brazada: abre los brazos y los empuja hacia abajo
    const brazada = sube && !parado && ahora - this.dirIni < 130;
    if (brazada) { izq = p('brazada'); der = p('brazada'); }
    else if (sube) { izq = p('abajo'); der = p('abajo'); izq[0] += Math.sin(T * 15) * .03; der[0] += Math.sin(T * 15 + 1) * .03; }
    // El aro: en la cintura; al caer se le escapa por arriba, ella lo agarra y tira de él
    const suelto = cae && !parado && ahora < this.agarra, viento = Math.sin(T * 14);
    const aY = this.mu('aroY', cae ? (suelto ? .83 : .74 + Math.sin(T * 19) * .025) : ARO.cintura + (sube ? -.05 : Math.sin(T * 1.7 - .8) * .02) + g * .16, dt, cae ? 260 : 130, cae ? 20 : 11);
    const aG = this.mu('aroG', cae ? viento * .1 : -.17 + Math.sin(T * 1.1) * .04 - lx * .06, dt, 140, 10);
    const aI = this.mu('aroI', cae ? -.2 : sube ? .2 : .32 + Math.sin(T * .9) * .03, dt, 110, 11);
    if (cae) [izq, der] = [-1, 1].map(l => {
      const x = ARO.r * Math.cos(aG) - ARO.hombro[0], y = aY + l * ARO.r * Math.sin(aG) - ARO.hombro[1], L = Math.hypot(x, y);
      return [Math.atan2(y, x), Math.max(.3, Math.min(L - .085, .74)), 0, -.04, suelto ? 0 : 1, 0];
    });
    const rig = cae && !suelto ? 420 : 240, fre = cae && !suelto ? 34 : 22;
    const I = izq.map((v, i) => this.mu('i' + i, v, dt, rig, fre)), D = der.map((v, i) => this.mu('d' + i, v, dt, rig, fre));
    const y = Math.sin(T * 1.7) * .04 + (M === 'feliz' ? Math.abs(Math.sin(T * 6)) * .1 : 0) + (cae ? -.16 : brazada ? -.05 : sube ? .1 : 0) - g * .06;
    const inclina = cae ? viento * .04 : sube ? 0 : M === 'saludo' ? -.13 : M === 'bien' ? .08 : Math.sin(T * .8) * .03;
    const gl = this.gl, n = this.u;
    gl.viewport(0, 0, w, h); gl.uniform2f(n.uRes, w, h); gl.uniform1f(n.uT, T); gl.uniform2f(n.uLook, lx, ly);
    gl.uniform3f(n.uAro, aY, aG, aI);
    gl.uniform3f(n.uRot, -lx * .5, -ly * .36, this.mu('ro', inclina - lx * .04, dt)); const detalle = rgb(COLOR.aro[this.oscuro ? 1 : 0]);
    gl.uniform3fv(n.uDet, detalle); gl.uniform3fv(n.uDest, detalle); gl.uniform3fv(n.uCuerpo, rgb(COLOR.cuerpo)); gl.uniform3fv(n.uMano, rgb(COLOR.cuerpo)); gl.uniform3fv(n.uOjo, rgb(COLOR.ojo)); gl.uniform3fv(n.uMej, rgb(COLOR.mejilla));
    gl.uniform4f(n.uBI, I[0], I[1], I[2], I[3]); gl.uniform2f(n.uMI, I[4], I[5]);
    gl.uniform4f(n.uBD, D[0], D[1], D[2], D[3]); gl.uniform2f(n.uMD, D[4], D[5]);
    gl.uniform2f(n.uAnt, this.mu('ax', -lx * .1 + (M === 'saludo' ? Math.sin(T * 10) * .03 : 0), dt, 110, 5), this.mu('ay', cae ? .25 : sube ? -.2 : 0, dt, 110, 5));
    gl.uniform1f(n.uBlink, bl); gl.uniform1f(n.uFeliz, M === 'feliz' && !this.dir ? 1 : 0); gl.uniform1f(n.uGuino, M === 'bien' && !this.dir ? 1 : 0);
    gl.uniform1f(n.uSmile, this.mu('so', M === 'idle' && !sube ? 0 : 1, dt)); gl.uniform1f(n.uSusto, this.mu('su', cae ? 1 : 0, dt, 200, 24)); gl.uniform1f(n.uStretch, this.mu('st', cae ? 1.07 : sube ? 1.05 : 1, dt, 200, 10)); gl.uniform1f(n.uY, this.mu('y', y, dt, 260, 22));
    gl.uniform1f(n.uDark, this.oscuro ? 1 : 0); gl.uniform1f(n.uHat, this.gorro ? 1 : 0);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.pintado = clave;
  }
}
