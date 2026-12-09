// Condiciones de compra (español). Si cambias algo aquí, cambia lo mismo en condiciones.en.js y su fecha en lib/revisiones.js.
// Deben coincidir con lo que dicen /vip y Lex: pago por WhatsApp (SPEI o PayPal), revisiones, saldo a favor y cuotas sin cargos automáticos.
// Solo datos: nada de funciones.
const t = {
  metadata: {
    title: 'Condiciones de compra | DASTAN X-TECH',
    description: 'Cómo se contratan y se pagan los servicios de DASTAN X-TECH: plazos, revisiones incluidas, cancelaciones, saldo a favor y servicios mensuales sin permanencia.',
  },
  actualizacion: 'Última actualización:',
  titulo: 'Condiciones de compra',
  intro: 'Aquí te contamos cómo trabajamos cuando contratas uno de nuestros servicios, para que sepas qué esperar en cada paso. Si tienes cualquier duda, escríbenos por WhatsApp antes de pagar y lo vemos juntos.',
  secciones: [
    {
      titulo: '¿Quién vende?',
      bloques: [
        { tipo: 'p', contenido: <>DASTAN X-TECH, nombre comercial de <strong>Agustín Tamayo (Dastan)</strong>, con domicilio en Puebla, Puebla, México. Trabajamos en remoto con negocios de cualquier país.</> },
        { tipo: 'ul', contenido: [
          <>WhatsApp: <a href="https://wa.me/16055003653" className="text-link">+1 605 500 3653</a></>,
          <>Correo: <a href="mailto:dastanxtech.services@gmail.com" className="text-link">dastanxtech.services@gmail.com</a></>,
        ] },
      ],
    },
    {
      titulo: 'Cómo se contrata y se paga',
      bloques: [
        { tipo: 'ul', contenido: [
          'Todo se contrata por WhatsApp: antes de cobrarte nada, te confirmamos el servicio, el precio y lo que vamos a necesitar de ti.',
          'Los precios están en dólares (USD). En México puedes pagar en pesos por transferencia SPEI; desde otros países, con PayPal en USD o por transferencia SPEI.',
          'Los datos de pago te los enviamos solo por WhatsApp. Para tu tranquilidad, nunca te pediremos que pagues a una cuenta que no te hayamos enviado nosotros.',
          'Los servicios se pagan en dos partes: el 50 % para empezar y el otro 50 % cuando terminamos y te mostramos el resultado. Al recibir ese segundo pago, te entregamos el trabajo. Las cuotas mensuales se pagan al inicio de cada mes.',
          'Empezamos en cuanto recibimos el primer pago, y te enviamos por WhatsApp un comprobante de cada pago.',
        ] },
      ],
    },
    {
      titulo: 'Plazos de entrega',
      bloques: [
        { tipo: 'ul', contenido: [
          'Arreglo exprés: 48 horas desde que se confirma el pago y tenemos acceso a tu web.',
          'Diseño web: menos de 48 horas desde que tenemos tu marca y tus contenidos.',
          'Posicionamiento AEO y Auditoría Completa de Negocio: te confirmamos el plazo por WhatsApp antes de pagar, según el tamaño de tu negocio.',
          'Servicios bajo pedido: el plazo de entrega que aparece en cada tarjeta.',
        ] },
        { tipo: 'p', contenido: 'Si nos falta algo que depende de ti (accesos, fotos, textos o respuestas), el plazo empieza a contar cuando lo recibimos.' },
      ],
    },
    {
      titulo: 'Revisiones incluidas',
      bloques: [
        { tipo: 'ul', contenido: [
          'Diseño web: 2 rondas de cambios.',
          'Arreglo exprés, Posicionamiento AEO y Auditoría Completa de Negocio: 1 ronda de cambios.',
        ] },
        { tipo: 'p', contenido: 'Una ronda es una lista de cambios que nos envías de una vez. Lo que vaya más allá de lo acordado al contratar (páginas nuevas, otro estilo de diseño, otro servicio) se cotiza aparte.' },
      ],
    },
    {
      titulo: 'Cancelaciones y saldo a favor',
      bloques: [
        { tipo: 'ul', contenido: [
          'Si cancelas antes de que empecemos, lo que pagaste queda como saldo a favor durante 90 días, para que lo uses en cualquiera de nuestros servicios.',
          'Una vez empezado el trabajo, el primer pago cubre lo ya hecho, así que no se devuelve ni pasa a saldo a favor. Si cancelas a mitad, no te cobramos el segundo 50 %.',
          'Si no podemos entregar lo acordado por causa nuestra, te devolvemos el 100 % de lo pagado.',
        ] },
      ],
    },
    {
      titulo: 'Servicios mensuales',
      bloques: [
        { tipo: 'ul', contenido: [
          'Mantenimiento web, Chat automático 24 h, Recepcionista virtual y Membresía de Implementación no tienen permanencia ni cargos automáticos.',
          'Cada mes te enviamos el cobro por WhatsApp. Si un mes prefieres no continuar, simplemente pausamos el servicio. El mes ya pagado no se devuelve.',
          'La Membresía de Implementación requiere haber hecho la Auditoría Completa de Negocio. Incluye 6 horas de trabajo por semana.',
          'En la Recepcionista virtual y en los agentes de IA por WhatsApp, Meta cobra los mensajes aparte, directamente en la tarjeta de tu negocio. Nuestra cuota no los incluye.',
        ] },
      ],
    },
    {
      titulo: 'Lo que no prometemos',
      bloques: [
        { tipo: 'p', contenido: 'Nadie controla Google ni los asistentes de IA: no garantizamos posiciones concretas, recomendaciones de una IA ni cifras de ventas. Sí garantizamos entregar lo acordado, en el plazo acordado.' },
      ],
    },
    {
      titulo: 'Cambios en estas condiciones',
      bloques: [
        { tipo: 'p', contenido: 'Si las cambiamos, actualizaremos esta página y su fecha. A cada compra se le aplican las condiciones vigentes el día en que la pagaste.' },
      ],
    },
  ],
};

export default t;
