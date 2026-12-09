// Fuente única de precios (en USD, sin cupón). La usan /precios, /vip y Lex (app/api/chat/route.js).
// Si cambias un precio aquí, revisa también public/llms.txt y el kit 360 (marca/servicios.json),
// que no pueden importar este archivo.

// México paga en pesos por SPEI: USD × 19,7, redondeado a la decena (decidido el 9-dic-2026; el DOF marcaba 19,74 el 7-dic)
export const TIPO_CAMBIO = 19.7;
export const mxn = (usd) => Math.round((usd * TIPO_CAMBIO) / 10) * 10;
export const pesos = (usd) => `$${mxn(usd).toLocaleString('en-US')}`;

export const PRECIOS = {
  // Diseño web por niveles (Esencial es el de entrada y el del Pack)
  web: 100,
  webProfesional: 150,
  webAmpliada: 200, // «desde»
  aeo: 150,
  // Auditoría Completa por niveles (Ligera es la de entrada y la del Pack)
  auditoria: 200,
  auditoriaMediana: 380,
  auditoriaAreas: 700, // «desde»
  pack: 400,
  expres: 49,
  // Mensuales (sin permanencia)
  chatInstalacion: 49, // instalación del chat (aprobado el 9-dic-2026: ~3 h de trabajo)
  chat: 15,
  mantenimiento: 35,
  recepcionista: 150,
  recepcionistaMes: 39,
  membresia: 200,
  // Bajo pedido (pago único salvo la cuota del agente)
  agente: 190, // «desde»
  agenteMes: 25, // «desde»
  automatizacion: 70, // «desde»
  crm: 70,
  prospeccion: 90, // «desde»
  facturas: 80,
  marca: 50,
  metaads: 60,
  video: 15,
  video4: 50,
  youtube: 50,
  tienda: 80,
};

// Solo en /vip (propuestas personales), y solo en el nivel de entrada de los tres servicios y el Pack.
// Quita 25 USD a cada servicio y deja el Pack 50 USD por debajo de los tres con cupón
export const CUPON = { web: 75, aeo: 125, auditoria: 175, pack: 325 };

// Los mismos precios en pesos ya escritos ($2,000), para rellenar los marcadores {clave} de los textos
export const PESOS = Object.fromEntries(Object.entries(PRECIOS).map(([k, v]) => [k, pesos(v)]));
export const PESOS_CUPON = Object.fromEntries(Object.entries(CUPON).map(([k, v]) => [k, pesos(v)]));
