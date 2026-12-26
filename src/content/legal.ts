/**
 * ⚠️ TEXTOS LEGALES PROVISIONALES — pendientes de revisión por un profesional jurídico.
 * Los campos entre [corchetes] deben completarse con los datos reales del titular.
 */
import { shippingZones, DUTIES_NOTICE } from "./shipping";

const activeZones = shippingZones.filter((z) => z.active);
const eur = (c: number) => `${(c / 100).toFixed(2).replace(".", ",")} €`;
const zoneCost = (z: (typeof shippingZones)[number]) =>
  z.rate.type === "flat"
    ? `${z.label}: ${eur(z.rate.flatCents)} por pedido${z.rate.freeFromCents !== null ? `, gratis a partir de ${eur(z.rate.freeFromCents)}` : ""}.`
    : `${z.label}: según destino y peso, calculado al finalizar la compra antes de pagar.`;
const notServed = ["ES-islas", "UE", "LATAM", "resto"].filter((id) => !activeZones.some((z) => z.id === id));

export type LegalDoc = { slug: string; title: string; description: string; sections: { h: string; p: string[] }[] };

const TITULAR = "[Nombre/razón social del titular], NIF [NIF], domicilio en [dirección], email [email de contacto]";

export const legalDocs: LegalDoc[] = [
  {
    slug: "aviso-legal",
    title: "Aviso legal",
    description: "Información del titular del sitio web conforme a la LSSI-CE.",
    sections: [
      { h: "Titular", p: [`En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se informa de que el titular de este sitio web es ${TITULAR}.`] },
      { h: "Objeto", p: ["Este sitio presenta el proyecto deportivo y de contenidos ACM Motorsport y ofrece la venta de productos a través de su tienda online."] },
      { h: "Propiedad intelectual", p: ["Los contenidos, marcas y diseños de ACM Motorsport son titularidad de su propietario o se usan con autorización. Las marcas de terceros pertenecen a sus respectivos titulares."] },
      { h: "Responsabilidad", p: ["Las guías y manuales de esta web se publican para ayudar, pero cada coche es un mundo: cualquier reparación la haces bajo tu responsabilidad y, si no lo tienes claro, mejor en un taller. Los enlaces a tiendas y webs de terceros llevan a páginas que no controlamos."] },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    description: "Cómo tratamos tus datos personales (RGPD y LOPDGDD).",
    sections: [
      { h: "Responsable del tratamiento", p: [TITULAR] },
      { h: "Finalidades", p: ["Gestionar pedidos y envíos; responder consultas y solicitudes de patrocinio; enviar novedades a quien se suscriba; medir el uso de la web si se aceptan cookies analíticas."] },
      { h: "Base jurídica", p: ["Ejecución del contrato (pedidos), consentimiento (newsletter, cookies no esenciales, formularios) e interés legítimo cuando proceda."] },
      { h: "Encargados y destinatarios", p: ["Para servirte usamos estos proveedores, que tratan tus datos solo para eso: Vercel (alojamiento de la web), Supabase (base de datos de pedidos), Stripe (pagos), Printful (fabricación y envío de los pedidos), las empresas de transporte que entregan el paquete y el servicio de email con el que te escribimos. Algunos están en Estados Unidos; las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en cláusulas contractuales tipo de la Comisión Europea."] },
      { h: "Conservación", p: ["Datos de pedidos y facturas: 6 años, por obligación fiscal y mercantil. Consultas por email: hasta resolverlas y un año más. Si te suscribes a algo, hasta que te des de baja."] },
      { h: "Derechos", p: ["Puedes ejercer acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a [email]. También puedes reclamar ante la AEPD (aepd.es)."] },
      { h: "Datos de pago", p: ["Los datos de tarjeta los procesa directamente la pasarela de pago. Este sitio no almacena números de tarjeta."] },
    ],
  },
  {
    slug: "cookies",
    title: "Política de cookies",
    description: "Qué cookies usamos y cómo gestionarlas.",
    sections: [
      { h: "Qué son", p: ["Pequeños archivos o tecnologías similares (como el almacenamiento local) que guardan información en tu navegador."] },
      { h: "Técnicas (necesarias)", p: ["Carrito de compra (acm.cart.v1) y preferencias de consentimiento (acm.consent.v1). En el juego Etapa del día: tus mejores tiempos (acm.juego.v1) y, solo si guardas un tiempo en la tabla, tus tres iniciales (acm.juego.nombre) y un número al azar para no repetirte (acm.juego.id); la tabla guarda esas iniciales, ese número y el tiempo. No requieren consentimiento."] },
      { h: "Analíticas (opcionales)", p: ["Google Analytics 4 (Google Ireland Ltd.), solo si las aceptas: cookies _ga y _ga_* para contar visitas de forma agregada, con una duración de hasta 2 años."] },
      { h: "Medición sin cookies", p: ["Usamos Vercel Web Analytics y Speed Insights para contar visitas y medir la velocidad de la web de forma agregada. No usan cookies ni almacenan nada en tu navegador, y no permiten identificarte."] },
      { h: "Marketing (opcionales)", p: ["Meta Pixel (Meta Platforms Ireland Ltd.), solo si aceptas las cookies de marketing: cookies _fbp y _fbc, con una duración de hasta 90 días, para medir qué anuncios de Instagram y Facebook terminan en visitas o compras y para mostrar anuncios a quien ya ha visitado la tienda.", "Si las aceptas y compras, también enviamos a Meta desde nuestro servidor el aviso de compra (importe, productos y tu email y teléfono cifrados con SHA-256), para que la medición no dependa de bloqueadores. Sin tu consentimiento no se envía nada.", "Meta puede tratar estos datos en Estados Unidos, al amparo del Marco de Privacidad de Datos UE-EE. UU."] },
      { h: "Vídeos incrustados", p: ["Los vídeos de YouTube se cargan desde youtube-nocookie.com solo cuando pulsas reproducir."] },
      { h: "Gestión", p: ["Puedes cambiar tu elección en cualquier momento desde «Preferencias de cookies» en el pie de página."] },
    ],
  },
  {
    slug: "condiciones",
    title: "Condiciones de contratación",
    description: "Condiciones generales de venta de la tienda oficial.",
    sections: [
      { h: "Vendedor", p: [TITULAR] },
      { h: "Proceso de compra", p: ["Selección de productos, datos de envío, aceptación de estas condiciones y pago a través de pasarela segura. Recibirás confirmación por email."] },
      { h: "Precios", p: ["Precios en euros con IVA incluido. Los gastos de envío se muestran antes de confirmar el pedido."] },
      { h: "Tipos de producto", p: ["«Vendido por ACM»: stock propio. «Bajo demanda»: se fabrica tras el pago. «Afiliación»: lo vende un tercero bajo sus propias condiciones."] },
      { h: "Desistimiento", p: ["Dispones de 14 días naturales desde la entrega para desistir de la compra. Cómo hacerlo, en la política de devoluciones."] },
      { h: "Garantía", p: ["Garantía legal de conformidad conforme al TRLGDCU."] },
      { h: "Resolución de litigios", p: ["Si tienes cualquier problema, escríbenos primero a hola@acmmotorsport.com y lo arreglamos. Si no quedas conforme, puedes acudir a los servicios de consumo de tu comunidad autónoma. Estas condiciones se rigen por la ley española y, si eres consumidor, te corresponden los juzgados de tu domicilio."] },
    ],
  },
  {
    slug: "envios",
    title: "Política de envíos",
    description: "Plazos, zonas y costes de envío.",
    sections: [
      { h: "Zonas", p: [`Enviamos a: ${activeZones.map((z) => z.label).join(", ")}.`, ...(notServed.includes("ES-islas") ? ["A Canarias, Ceuta y Melilla todavía no enviamos."] : []), ...(notServed.includes("UE") || notServed.includes("LATAM") ? ["De momento no enviamos fuera de España. Estamos preparando envíos a Europa y Latinoamérica."] : [])] },
      { h: "Plazos", p: ["Las prendas se fabrican cuando haces el pedido: la impresión suele tardar de 2 a 5 días laborables y el transporte, de 3 a 6 más. En campañas como Black Friday o Navidad puede alargarse."] },
      { h: "Costes", p: activeZones.map(zoneCost) },
      ...(activeZones.some((z) => z.dutiesNotice) ? [{ h: "Aranceles e impuestos de importación", p: [`${DUTIES_NOTICE} Pasa en envíos fuera de la Unión Europea y a Canarias, Ceuta y Melilla, salvo en Estados Unidos, Reino Unido, Canadá y Australia, donde el pedido se fabrica en el propio país y no pasa aduana.`] }] : []),
      { h: "Seguimiento", p: ["Recibirás el número de seguimiento por email cuando el pedido salga."] },
    ],
  },
  {
    slug: "devoluciones",
    title: "Política de devoluciones",
    description: "Qué pasa si tu prenda llega mal, si no te vale la talla o si cambias de idea.",
    sections: [
      { h: "Cómo funciona", p: ["Nuestras prendas no están en un almacén: se imprimen una a una cuando haces el pedido, en el centro de producción de nuestro socio de fabricación (Printful), y salen de allí directamente a tu casa.", "Para cualquier problema escribe a hola@acmmotorsport.com con tu número de pedido. Lo gestionamos nosotros, no tienes que hablar con nadie más."] },
      { h: "Si llega mal: defecto, error de impresión o daño", p: ["Si la prenda llega con un fallo de impresión, defectuosa, dañada o no es lo que pediste, te mandamos otra igual o te devolvemos el dinero, lo que prefieras, sin coste para ti.", "Escríbenos en los 30 días siguientes a recibirla con una foto donde se vea el problema. No hace falta que nos la devuelvas."] },
      { h: "Si el paquete no llega", p: ["Si el paquete se pierde, avísanos en los 30 días siguientes a la fecha de entrega estimada y te lo volvemos a enviar sin coste.", "Si la dirección que nos diste está incompleta o el paquete no se recoge y vuelve, el nuevo envío corre de tu cuenta."] },
      { h: "Si no te vale la talla", p: ["Antes de comprar, mira la guía de tallas de cada ficha. Si aun así no te queda bien, escríbenos en los 14 días siguientes a recibirla y te decimos cómo cambiarla. El envío de la talla nueva corre de tu cuenta."] },
      { h: "Si cambias de idea (desistimiento)", p: ["Tienes 14 días naturales desde que la recibes para desistir de la compra sin dar explicaciones. Escríbenos (te vale cualquier mensaje claro, o el formulario de desistimiento de abajo) y te daremos la dirección a la que enviarla, que depende del centro donde se fabricó.", "La prenda tiene que volver sin usar y con sus etiquetas. El coste de enviarla de vuelta es tuyo.", "Te devolvemos lo que pagaste, envío estándar incluido, por el mismo medio de pago, en un máximo de 14 días desde que nos avisas. Podemos esperar a recibirla o a que nos mandes el justificante de envío."] },
      { h: "Formulario de desistimiento", p: ["A la atención de ACM Motorsport, hola@acmmotorsport.com: por la presente le comunico que desisto de mi contrato de venta del siguiente producto: [producto], pedido el [fecha] y recibido el [fecha]. Nombre: [nombre]. Dirección: [dirección]. Fecha y firma (solo si se envía en papel)."] },
      { h: "Garantía", p: ["Además, todas las prendas tienen la garantía legal de 3 años por falta de conformidad (Real Decreto Legislativo 1/2007). Si aparece un defecto de fabricación, escríbenos."] },
    ],
  },
  {
    slug: "condiciones-patrocinio",
    title: "Condiciones del patrocinio (borrador)",
    description: "Condiciones para participar en el patrocinio de Objetivo Dakar 2027. Borrador pendiente de revisión legal y fiscal antes de activar pagos reales.",
    sections: [
      { h: "Quién", p: [`El patrocinio lo gestiona ${TITULAR}, como autónomo, para la temporada deportiva 2027 del proyecto Objetivo Dakar (piloto: Andrés Cubero Moreno; vehículo: Mitsubishi Pajero de 1989).`] },
      { h: "Qué es y qué no es", p: ["Participar es contratar un patrocinio: a cambio de tu aportación recibes la contraprestación del paquete que elijas (tu nombre en el muro digital, en la zona colectiva del coche, tu logotipo, etc.).", "No es una donación benéfica. No presentamos las aportaciones como deducibles fiscalmente.", "No prometemos resultados deportivos ni un número concreto de seguidores, visualizaciones o impactos."] },
      { h: "Precio e IVA", p: ["Los importes incluyen el IVA español vigente (21 %). Si lo pides, o si participas como empresa, te enviamos factura por correo con los datos fiscales que nos facilites. El cobro se hace en euros a través de Stripe."] },
      { h: "Paquetes con espacio en el coche", p: ["Los paquetes que incluyen logotipo o un espacio físico se confirman antes del pago: comprobamos disponibilidad, medidas y compatibilidad con otros patrocinadores. No concedemos exclusividad salvo pacto expreso por escrito.", "Nos reservamos rechazar logotipos o nombres ofensivos, ilegales, engañosos o que choquen con patrocinadores existentes; en ese caso te devolvemos el importe."] },
      { h: "Publicación de tu nombre", p: ["Solo publicamos tu nombre o el de tu empresa si nos das permiso expreso. Puedes elegir participar de forma anónima y puedes pedirnos que lo retiremos cuando quieras escribiendo a hola@acmmotorsport.com."] },
      { h: "Si una carrera se cancela, el coche se avería o no completamos la temporada", p: ["Las contraprestaciones digitales (muro, web y redes) se mantienen.", "Las contraprestaciones en el coche se trasladan a la siguiente prueba que podamos disputar. Si no pudiéramos disputar ninguna prueba en la temporada, te ofreceremos trasladarlas a la siguiente temporada o la devolución de la parte proporcional de la contraprestación física pendiente."] },
      { h: "Desistimiento", p: ["Si participas como consumidor, tienes 14 días naturales desde el pago para desistir sin dar explicaciones, escribiendo a hola@acmmotorsport.com. Si en ese plazo ya hemos prestado la contraprestación (por ejemplo, tu nombre ya publicado en el muro) con tu consentimiento, la devolución será proporcional a lo no prestado."] },
      { h: "Reembolsos y disputas", p: ["Los reembolsos se hacen por el mismo medio de pago. Un reembolso o una disputa bancaria retira la aportación del contador público y, en su caso, el nombre del muro."] },
      { h: "Datos personales", p: ["Usamos tus datos para gestionar el patrocinio, la facturación y, si lo aceptas, para enviarte novedades del proyecto. Más información en la política de privacidad."] },
    ],
  },
  {
    slug: "iva-y-precios",
    title: "Información de IVA y precios",
    description: "Cómo se muestran precios e impuestos.",
    sections: [
      { h: "IVA", p: ["Los precios de la web incluyen el IVA español vigente (21 % general) para envíos a España peninsular y Baleares. En la factura se desglosa la base imponible y la cuota.", ...(activeZones.some((z) => z.vat === "exempt") ? ["En envíos a Canarias, Ceuta, Melilla y fuera de la Unión Europea no se cobra IVA español: pagas la base imponible y, al recibir el pedido, los impuestos de importación del destino."] : [])] },
      ...(activeZones.some((z) => z.currency === "USD") ? [{ h: "Moneda", p: ["En Latinoamérica los precios se muestran y se cobran en dólares estadounidenses (USD)."] }] : []),
      { h: "Facturas", p: ["Si necesitas factura completa, escríbenos a hola@acmmotorsport.com con tu número de pedido, nombre o razón social, NIF y dirección, y te la enviamos por email."] },
      { h: "Afiliación", p: ["En productos de afiliación el precio y los impuestos los fija el vendedor externo."] },
    ],
  },
];
