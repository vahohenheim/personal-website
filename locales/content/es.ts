import { type HomeContent, type ResumeContent } from "@/lib/models/content";

// Spanish mirror of fr.ts, the reference (docs/redesign/brief.md): same entries, same
// order. Spanish typography: opening `¿` and `¡`, no space before `:` or `;`, `–` in
// ranges, ` ` between a number and its unit.

export const home: HomeContent = {
  title: "Ingeniero front-end sénior",
  lead: "Freelance. Acompaño a los equipos de producto en sus interfaces web: arquitectura front-end, design system, calidad.",
  card: [
    {
      key: "nombre",
      value: "Valentin Bourreau",
    },
    {
      key: "rol",
      value: "Ingeniero front-end sénior",
    },
    {
      key: "estado",
      value: "Freelance",
      live: true,
    },
    {
      key: "experiencia",
      value: "desarrollador desde 2013",
    },
    {
      key: "stack",
      value: "React · Next.js · Angular · GraphQL",
    },
    {
      key: "ámbito",
      value: "arquitectura · design system · liderazgo técnico",
    },
    {
      key: "base",
      value: "París, Francia",
    },
    {
      key: "idiomas",
      value: "fr nativo · en · es",
    },
  ],
  actions: {
    contact: "Ponerse en contacto",
    resume: "Ver el CV",
  },
  brings: {
    title: "lo que aporto",
    quote:
      "El front-end llega al final de la cadena de decisiones. Ahí es donde conecto producto, diseño, marketing y tecnología.",
    items: [
      {
        meta: "desde 2013",
        title: "Ingeniería",
        text: "Investigación, arquitectura, desarrollo, documentación, pruebas. Front-end ante todo, con formación back-end para abarcar el full-stack.",
      },
      {
        meta: "ep · solo paris",
        title: "Liderazgo técnico",
        text: "Un equipo de cinco en EP y después un año y medio como lead técnico front-end en SOLO. Prácticas comunes, contratación, onboarding, documentación.",
      },
      {
        meta: "producto · diseño · marketing · tech",
        title: "Puente entre equipos",
        text: "Hacer circular las necesidades de cada uno para que las decisiones de diseño avancen.",
      },
    ],
  },
  changelog: {
    title: "changelog",
    more: "registro completo →",
    entries: [
      {
        date: "2026.10 → hoy",
        current: true,
        title: "Ingeniero front-end sénior",
        company: "Freelance",
        text: "Estado actual. Misiones front-end: arquitectura, design system, calidad, liderazgo técnico.",
      },
      {
        date: "2024.10 → 2026.10",
        title: "Lead técnico front-end",
        company: "SOLO Paris",
        text: "Ingeniero y después lead técnico front-end durante un año y medio en la renovación de un e-commerce headless: Magento monolítico → Next.js + Magento 2 vía GraphQL. Algolia, Contentful, Cloudflare.",
      },
      {
        date: "2021.06 → 2024.09",
        title: "Lead técnico front-end",
        company: "EP, Nantes",
        text: "Start-up studio del sector inmobiliario: apps regtech y sitio de visualización de datos. Equipo de cinco, design system en Web Components, migración a Next.js 14 y despliegue continuo.",
      },
      {
        date: "2020.02 → 2021.06",
        title: "Ingeniero front-end",
        company: "Conserto",
        text: "Misión en EP Tribe: Angular, Meteor, generación estática con Node.js.",
      },
      {
        date: "2013 → 2020",
        title: "Front-end, full-stack, UI/UX, formación",
        text: "Troopers, Nantes Métropole, Connexing, Departamento de Maine y Loira, Drouault.",
      },
    ],
  },
  projects: {
    title: "proyectos",
    status: {
      online: "en línea",
      archived: "archivado",
    },
    items: [
      {
        id: "brut",
        name: "brut",
        status: "online",
        text: "Food truck BRUT en Tours: contenido editable, newsletter, opiniones de clientes.",
        stack: "next.js",
      },
      {
        id: "lotus",
        name: "lotus",
        status: "online",
        text: "Mi actividad como autónomo, automatizada: facturas y presupuestos, cotizaciones, vencimientos, leads y seguimiento de clientes.",
        stack: "next.js · drizzle · neon",
      },
      {
        id: "pensee",
        name: "pensee",
        status: "online",
        text: "App móvil de notas diarias, pensada para escribir sin conexión: editor enriquecido, sincronización, búsqueda. Retrospectiva semanal con IA.",
        stack: "expo · next.js · api claude",
      },
    ],
    more: "+ 3 archivados:",
    moreItems: [
      {
        id: "editorials",
        name: "editorials",
      },
      {
        id: "notion-blog",
        name: "notion-blog",
      },
      {
        id: "finance",
        name: "finance",
      },
    ],
  },
  contact: {
    title: "contacto",
    cta: "Ponerse en contacto →",
  },
};

export const resume: ResumeContent = {
  title: "Ingeniero front-end sénior",
  breadcrumb: "cv",
  meta: {
    status: "freelance",
    since: "desarrollador desde 2013",
    location: "París, Francia",
  },
  summary:
    "Más de diez años de desarrollo web, con dos experiencias como lead técnico front-end, en EP y después en SOLO. Hoy freelance, trabajo en arquitectura front-end, design systems y calidad, haciendo de puente entre producto, diseño y tecnología.",
  actions: {
    download: "Descargar cv.pdf",
    contact: "Ponerse en contacto",
  },
  stack: {
    title: "stack",
    rows: [
      {
        key: "front",
        value:
          "react · next.js · angular · redux · rxjs · graphql · web components · d3.js · mapbox",
      },
      {
        key: "plataforma",
        value: "magento 2 · contentful · algolia · cloudflare · knock · nx · node.js · laravel",
      },
      {
        key: "calidad",
        value: "jest · cypress · playwright · documentación · guidelines",
      },
      {
        key: "equipo",
        value: "lead · contratación · onboarding · enlace producto / diseño / tech",
      },
      {
        key: "diseño",
        value: "ui/ux · design systems · sketch · suite adobe",
      },
    ],
  },
  changelog: {
    title: "changelog",
    entries: [
      {
        date: "2026.10 → hoy",
        current: true,
        duration: "estado actual",
        title: "Ingeniero front-end sénior",
        company: "Freelance",
        text: "Misiones front-end: arquitectura, design system, calidad, liderazgo técnico.",
      },
      {
        date: "2024.10 → 2026.10",
        duration: "2 años",
        title: "Lead técnico front-end",
        company: "SOLO Paris",
        roles: ["lead técnico front-end · 1 año ½", "ingeniero front-end · 6 meses"],
        text: "Renovación de un e-commerce en un equipo de diez: Magento monolítico → headless Next.js + Magento 2, con GraphQL como capa de interfaz.",
        achievements: [
          "Integración de Algolia a medida: rendimiento y relevancia de la búsqueda",
          "Arquitectura de Contentful para el contenido editorial, con Marketing",
          "Seguridad: WAF de Cloudflare",
          "Procesos de calidad y guidelines técnicas",
          "Notificaciones con Knock, PDF con PDFKit, API Gravitee",
        ],
      },
      {
        date: "2021.06 → 2024.09",
        duration: "3 años 3 meses",
        title: "Lead técnico front-end",
        company: "EP, Nantes",
        roles: ["lead técnico front-end · 1 año", "ingeniero front-end · 2 años 2 meses"],
        text: "Start-up studio del sector inmobiliario: creación de apps regtech y de un sitio de visualización de datos.",
        achievements: [
          "Dirección de cinco desarrolladores: contratación, onboarding, crecimiento",
          "Garante del design system en Web Components, fachadas d3.js y Mapbox",
          "Migración JAMStack → Next.js 14, despliegue continuo, nueva app Next.js + Redux Toolkit",
          "Proyectos Angular 5, 12 y 17; monorepo NX; SEO editorial (JSON-LD, sitemaps)",
          "Puente entre equipos multidisciplinares: objetivo de producto y calidad",
        ],
      },
      {
        date: "2020.02 → 2021.06",
        title: "Ingeniero front-end",
        company: "Conserto, Nantes",
        text: "Misión en EP Tribe: Angular, Meteor full-stack, generación estática con Node.js, correos con Adobe Campaign.",
      },
      {
        date: "2018.06 → 2020.01",
        title: "Desarrollador front-end",
        company: "Troopers, Nantes",
        text: "React, Redux, RxJS; Expo y React Native; styleguides JSX y Twig con Tailwind y Ant Design.",
      },
      {
        date: "2013.09 → 2018.09",
        title: "Versiones anteriores",
        earlier: [
          {
            label: "Formador · Nantes Métropole",
            years: "2018",
          },
          {
            label: "Full-stack y UI/UX designer · Connexing",
            years: "2016–2018",
          },
          {
            label: "Full-stack · Departamento de Maine y Loira",
            years: "2015–2016",
          },
          {
            label: "Software y soporte · Drouault",
            years: "2013–2015",
          },
        ],
      },
    ],
  },
  education: {
    title: "formación",
    rows: [
      {
        key: "2019",
        value: "Gestión de proyectos informáticos · RNCP I, IMIE",
      },
      {
        key: "2018",
        value: "Arquitecto de software · RNCP II, IMIE",
      },
      {
        key: "2018",
        value: "UI/UX Designer · RNCP II, IMIE",
      },
      {
        key: "2017",
        value: "Grado en desarrollo de software · Universidad de Nantes",
      },
    ],
  },
  languages: {
    title: "idiomas",
    rows: [
      {
        key: "fr",
        value: "Francés · nativo",
      },
      {
        key: "en",
        value: "Inglés · profesional",
      },
      {
        key: "es",
        value: "Español · nociones",
      },
    ],
  },
  home: "cd ~/",
};
