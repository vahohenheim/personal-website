import { type OfferTexts } from "@/lib/models/offer";

// Spanish mirror of offer.fr.ts, the reference: same entries, same order. Prices are not
// written here: they come from lib/constants/offer.ts.

export const offer: OfferTexts = {
  title: "Oferta",
  breadcrumb: "oferta",
  lead: "Ingeniero web sénior, especialista en plataformas headless y en Next.js. Auditoría, liderazgo técnico, desarrollo, creación de sitios y puesta en producción, en remoto y en asíncrono.",
  meta: { status: "freelance", remote: "100 % en remoto", vat: "precios sin IVA" },
  actions: { contact: "Ponerse en contacto", resume: "Ver el CV" },
  toc: {
    label: "índice",
    summary: "índice · {count} secciones",
    navLabel: "Índice de la oferta",
  },
  anchor: "Enlace a la sección {title}",
  sections: {
    positioning: { label: "perfil", title: "Perfil" },
    services: { label: "servicios", title: "Los servicios" },
    rates: { label: "tarifas", title: "Tarifas" },
    method: { label: "método", title: "Forma de trabajar" },
    contact: { label: "contacto", title: "Ponerse en contacto" },
  },
  positioning: {
    text: "Soy ingeniero web sénior, especialista en plataformas headless y en Next.js. En ocho años, de los cuales un año y medio como lead técnico front-end en una plataforma de e-commerce headless, he trabajado desde el renderizado hasta la puesta en producción. También abarco el back-end y la infraestructura, como prolongación de la web.",
    card: [
      { key: "especialidad", value: "plataformas headless · Next.js" },
      { key: "ámbito", value: "front · back · infra web" },
      { key: "experiencia", value: "8 años, de ellos 1 año ½ como lead técnico front-end" },
      {
        key: "stack",
        value:
          "Next.js App Router · Magento · Contentful · Algolia · Vercel · Cloudflare · OpenTelemetry",
      },
      { key: "modalidad", value: "100 % en remoto, en asíncrono" },
    ],
  },
  services: {
    audit: {
      code: "auditoría",
      billing: "precio cerrado",
      title: "Auditoría de rendimiento y arquitectura",
      summary: "Core Web Vitals, caché y CDN, renderizado, observabilidad",
      text: "Un diagnóstico de su plataforma: Core Web Vitals, caché y CDN, estrategia de renderizado, observabilidad.",
      deliverables: ["Informe de auditoría", "Hoja de ruta priorizada"],
      prices: { express: "exprés · 2 d", full: "completa · 5 d" },
    },
    lead: {
      code: "lead",
      billing: "por día",
      title: "Liderazgo técnico a tiempo parcial",
      summary: "1 a 3 d por semana: encuadre, revisión de código, arquitectura",
      text: "Un lead técnico en su equipo, de 1 a 3 días por semana.",
      deliverables: [
        "Encuadre de los temas técnicos",
        "Revisión de código",
        "Decisiones de arquitectura",
        "Enlace con producto y diseño",
      ],
      detail: { label: "ritmo", value: "1 a 3 d por semana" },
      prices: { day: "tarifa" },
    },
    build: {
      code: "build",
      billing: "precio cerrado",
      title: "Desarrollo headless a precio cerrado",
      summary: "Front Next.js, CMS o e-commerce, API y BFF Node",
      text: "Un alcance definido juntos, entregado a precio cerrado.",
      deliverables: ["Front Next.js", "Integración de CMS o e-commerce", "API y BFF Node"],
      detail: { label: "duración", value: "según el alcance" },
      prices: { quote: "precio" },
    },
    creation: {
      code: "creación",
      billing: "precio fijo",
      title: "Creación de un sitio o una aplicación a medida",
      summary: "Landing page, sitio corporativo, tienda o aplicación, a precio fijo",
      text: "Un sitio o una aplicación diseñados para usted, sobre una base técnica probada: Next.js, contenidos que usted mismo puede modificar, publicación en Vercel. Un alcance por escrito y un precio fijo; una tienda headless o una aplicación más amplia se cotiza con presupuesto.",
      deliverables: [
        "Diseño a medida, sin plantilla comprada",
        "Contenidos modificables sin desarrollador",
        "Rendimiento y SEO básicos",
        "Dos rondas de comentarios incluidas",
        "Textos e imágenes aportados por usted",
      ],
      prices: {
        landing: "landing page · 1 página",
        site: "sitio corporativo · 5 páginas",
        page: "página adicional",
        shop: "tienda en línea · Shopify",
        app: "aplicación web · 1 recorrido",
        care: "mantenimiento · alojamiento, actualizaciones, 1 h",
      },
    },
    launch: {
      code: "producción",
      billing: "precio cerrado",
      title: "Puesta en producción web",
      summary: "CI/CD, Vercel, Cloudflare, OpenTelemetry",
      text: "La cadena de entrega y la observabilidad de su plataforma, puestas en marcha.",
      deliverables: [
        "CI/CD",
        "Despliegue en Vercel",
        "Cloudflare",
        "Observabilidad con OpenTelemetry",
      ],
      detail: { label: "duración", value: "según el alcance" },
      prices: { range: "precio" },
    },
    retainer: {
      code: "run",
      billing: "mensual",
      title: "Cuota mensual de asesoría y mantenimiento",
      summary: "Días reservados cada mes",
      text: "Días reservados cada mes para la asesoría y el mantenimiento de su plataforma.",
      deliverables: ["Días reservados cada mes", "Asesoría", "Mantenimiento"],
      detail: { label: "formato", value: "días reservados cada mes" },
      prices: { month: "precio" },
    },
  },
  rates: {
    columns: { plan: "fórmula", rate: "tarifa", billing: "facturación" },
    days: {
      reference: { label: "Referencia", billing: "Por día" },
      urgent: { label: "Misión corta o urgencia", billing: "Por día" },
    },
    packages: {
      label: "Precio cerrado",
      value: "según el alcance",
      billing: "Según el alcance acordado, no según el tiempo dedicado",
    },
    vat: "Todos los precios son sin impuestos. IVA no aplicable, artículo 293 B del código tributario francés (CGI).",
  },
  method: [
    { title: "En remoto.", text: "Todas las misiones se realizan a distancia." },
    { title: "En asíncrono.", text: "Los intercambios pasan primero por escrito." },
    {
      title: "Horarios flexibles.",
      text: "El trabajo avanza a lo largo de la semana, no en una franja fija.",
    },
    {
      title: "Documentación escrita.",
      text: "Las decisiones, las elecciones de arquitectura y los entregables quedan registrados.",
    },
    { title: "Reuniones periódicas.", text: "Un ritmo de reuniones fijado juntos al empezar." },
  ],
  contact: {
    text: "Describa su plataforma y su necesidad: le respondo con una propuesta.",
    cta: "Ponerse en contacto →",
  },
  price: {
    from: "desde {price}",
    range: "de {min} a {max}",
    day: "{price}/d",
    month: "{price}/mes",
    quote: "con presupuesto",
  },
  home: {
    title: "oferta",
    lead: "Ingeniero web sénior, especialista en plataformas headless y en Next.js. También abarco el back-end y la infraestructura, y creo sitios y aplicaciones a medida, a precio fijo.",
    more: "Ver la oferta completa →",
    vat: "precios sin IVA",
  },
  metadata: {
    title: "Oferta · auditoría, liderazgo técnico, producción | valentinbourreau",
    description:
      "Oferta de Valentin Bourreau, ingeniero web sénior: auditoría de rendimiento, liderazgo técnico, desarrollo headless y puesta en producción con Next.js.",
  },
};
