import { PersonalProjectId } from "@/lib/models/personal-project";
import { type Post } from "@/lib/models/post";

/**
 * Every post of the site, most recent first: posts published the same day keep this
 * order everywhere. To publish one: write `content/posts/<slug>/<locale>.mdx`, add an
 * entry here and its loader in post-bodies.ts. See docs/features/posts.md.
 *
 * Plain data only: proxy.ts reads this list to know which posts are protected, and must
 * not pull in the bodies.
 */
export const POSTS: Post[] = [
  {
    slug: "brut",
    publishedAt: "2026-10-14",
    updatedAt: "2026-10-14",
    cover: { src: "/posts/brut/accueil.webp", width: 1440, height: 900 },
    images: [
      { src: "/posts/brut/perf-scores-jour.webp", width: 2080, height: 1200 },
      { src: "/posts/brut/perf-lcp-jour.webp", width: 2080, height: 1200 },
      { src: "/posts/brut/perf-poids-jour.webp", width: 2080, height: 1200 },
      { src: "/posts/brut/perf-video-jour.webp", width: 2080, height: 1200 },
    ],
    project: {
      name: "BRUT",
      type: "WebSite",
      url: "https://www.mangezbrut.fr",
      personalProjectId: PersonalProjectId.BRUT,
    },
    versions: {
      fr: {
        title: "BRUT, le site d’un camion qui change d’adresse chaque semaine",
        description:
          "Le site d’un food truck à Tours\u00a0: pages pré-rendues, contenu modifiable par le client, tableau de bord des avis, et une passation sans développeur.",
        lead: "Le site de BRUT, un food truck de bouchées à Tours\u00a0: dire où trouver le camion, donner faim, récolter des inscrits et des avis. Et surtout, un site que son fondateur modifie seul, sans développeur, même quand je suis à l’autre bout du monde.",
        tags: [
          "next.js 16",
          "cache components",
          "shadcn/ui",
          "neon",
          "vercel botid",
          "brevo",
          "performance",
          "lighthouse",
        ],
        coverAlt:
          "Accueil du site de BRUT\u00a0: logo, accroche « C’est bon parce que c’est vrai » et bouton « Où on est cette semaine », sur l’image d’attente de la vidéo.",
      },
      en: {
        title: "BRUT, the website of a truck that changes address every week",
        description:
          "The website of a food truck in Tours, France: pre-rendered pages, content the client edits himself, a reviews dashboard, and a handover with no developer.",
        lead: "The website of BRUT, a food truck selling bites in Tours, France: tell people where to find the truck, make them hungry, collect sign-ups and reviews. Above all, a site its founder edits on his own, without a developer, even when I am on the other side of the world.",
        tags: [
          "next.js 16",
          "cache components",
          "shadcn/ui",
          "neon",
          "vercel botid",
          "brevo",
          "performance",
          "lighthouse",
        ],
        coverAlt:
          "BRUT home page: logo, the tagline “C’est bon parce que c’est vrai” (it’s good because it’s real) and a “where we are this week” button, over the video poster image.",
      },
      es: {
        title: "BRUT, el sitio de un camión que cambia de dirección cada semana",
        description:
          "El sitio de un food truck en Tours (Francia): páginas prerrenderizadas, contenido que edita el cliente, panel de opiniones, traspaso sin desarrollador.",
        lead: "El sitio de BRUT, un food truck de bocados en Tours (Francia): decir dónde encontrar el camión, abrir el apetito, conseguir suscriptores y opiniones. Y sobre todo, un sitio que su fundador modifica solo, sin desarrollador, incluso cuando estoy en la otra punta del mundo.",
        tags: [
          "next.js 16",
          "cache components",
          "shadcn/ui",
          "neon",
          "vercel botid",
          "brevo",
          "rendimiento",
          "lighthouse",
        ],
        coverAlt:
          "Inicio del sitio de BRUT: logotipo, el eslogan «C’est bon parce que c’est vrai» (está bueno porque es de verdad) y el botón «dónde estamos esta semana», sobre la imagen de espera del vídeo.",
      },
    },
  },
  {
    slug: "lotus",
    publishedAt: "2026-10-14",
    updatedAt: "2026-10-14",
    cover: { src: "/posts/lotus/ecran-tableau-jour.webp", width: 2560, height: 1800 },
    project: {
      name: "lotus",
      type: "WebApplication",
      applicationCategory: "BusinessApplication",
      personalProjectId: PersonalProjectId.LOTUS,
    },
    versions: {
      fr: {
        title: "lotus, l’app qui gère ma micro-entreprise",
        description:
          "Comptabilité, échéances URSSAF dans Google Calendar, factures et prospects\u00a0: l’app web qui gère ma micro-entreprise, et comment elle est construite.",
        lead: "Comptabilité, échéances URSSAF dans mon agenda, factures, clients, prospects venus de mon site\u00a0: un seul outil, taillé pour un freelance qui part travailler un an à l’étranger. Ce qu’il calcule, et comment il est construit.",
        tags: [
          "next.js 16",
          "server actions",
          "shadcn/ui",
          "drizzle",
          "neon",
          "vercel blob",
          "google calendar",
        ],
        coverAlt:
          "Tableau de bord de lotus\u00a0: chiffre d’affaires encaissé, reste à encaisser, montant à mettre de côté pour l’URSSAF, tâches du moment et derniers prospects.",
      },
      en: {
        title: "lotus, the app that runs my one-person business",
        description:
          "Accounting, French social security deadlines in Google Calendar, invoices and leads: the web app that runs my freelance business, and how it is built.",
        lead: "Accounting, social security deadlines in my calendar, invoices, clients, leads from my website: a single tool, cut out for a freelancer leaving to work abroad for a year. What it computes, and how it is built.",
        tags: [
          "next.js 16",
          "server actions",
          "shadcn/ui",
          "drizzle",
          "neon",
          "vercel blob",
          "google calendar",
        ],
        coverAlt:
          "lotus dashboard: revenue collected, amount still to collect, amount to set aside for social security, current tasks and latest leads.",
      },
      es: {
        title: "lotus, la app que gestiona mi microempresa",
        description:
          "Contabilidad, vencimientos de la seguridad social francesa en Google Calendar, facturas y leads: la app web que gestiona mi actividad freelance.",
        lead: "Contabilidad, vencimientos de la seguridad social en mi agenda, facturas, clientes, leads llegados desde mi sitio: una sola herramienta, hecha a medida para un freelance que se va a trabajar un año al extranjero. Lo que calcula, y cómo está construida.",
        tags: [
          "next.js 16",
          "server actions",
          "shadcn/ui",
          "drizzle",
          "neon",
          "vercel blob",
          "google calendar",
        ],
        coverAlt:
          "Tablero de lotus: facturación cobrada, importe pendiente de cobro, importe que apartar para la seguridad social (URSSAF), tareas del momento y últimos leads.",
      },
    },
  },
  {
    slug: "headless-commerce",
    publishedAt: "2026-10-14",
    updatedAt: "2026-10-14",
    // Listed nowhere, readable with the password only. Remove this line to make it public.
    visibility: "protected",
    cover: {
      src: "/posts/headless-commerce/schema-architecture-jour.webp",
      width: 2080,
      height: 1200,
    },
    versions: {
      fr: {
        title: "Refondre un e-commerce en headless, côté front et côté équipe",
        description:
          "Next.js, GraphQL et types inférés, CMS headless, passerelle d’API\u00a0: l’architecture d’un e-commerce B2B refondu, et mon rôle de lead front-end.",
        lead: "Un e-commerce B2B monolithique coupé en deux\u00a0: un back qui garde le métier et l’expose en GraphQL, un front Next.js qui rend six vitrines. Comment ce front est construit, et ce que j’y ai fait comme lead technique pendant un an et demi.",
        tags: [
          "next.js 16",
          "graphql",
          "gql.tada",
          "contentful",
          "gravitee",
          "algolia",
          "cloudflare",
          "lead tech",
        ],
        coverAlt:
          "Architecture du front\u00a0: le navigateur passe par Cloudflare (WAF, CDN), puis par l’application Next.js sur Vercel, qui assemble côté serveur quatre sources\u00a0: le back e-commerce et le CMS en GraphQL, Algolia pour la recherche, et une passerelle Gravitee devant l’ERP. Le CMS rappelle le front par webhook à chaque publication.",
      },
      en: {
        title: "Rebuilding an e-commerce site as headless, on the front end and in the team",
        description:
          "Next.js, GraphQL with inferred types, a headless CMS, an API gateway: the architecture of a rebuilt B2B e-commerce site, and my role as front-end lead.",
        lead: "A monolithic B2B e-commerce platform cut in two: a back end that keeps the business logic and exposes it in GraphQL, a Next.js front end that renders six storefronts. How that front end is built, and what I did there as tech lead for a year and a half.",
        tags: [
          "next.js 16",
          "graphql",
          "gql.tada",
          "contentful",
          "gravitee",
          "algolia",
          "cloudflare",
          "tech lead",
        ],
        coverAlt:
          "Front-end architecture: the browser goes through Cloudflare (WAF, CDN), then through the Next.js application on Vercel, which assembles four sources on the server: the e-commerce back end and the CMS in GraphQL, Algolia for search, and a Gravitee gateway in front of the ERP. The CMS calls the front end back through a webhook on every publish.",
      },
      es: {
        title: "Renovar un e-commerce en headless, en el front-end y en el equipo",
        description:
          "Next.js, GraphQL con tipos inferidos, CMS headless, pasarela de API: la arquitectura de un e-commerce B2B renovado, y mi papel como lead front-end.",
        lead: "Un e-commerce B2B monolítico partido en dos: un back-end que conserva la lógica de negocio y la expone en GraphQL, un front-end Next.js que renderiza seis tiendas. Cómo está construido ese front-end, y lo que hice allí como lead técnico durante un año y medio.",
        tags: [
          "next.js 16",
          "graphql",
          "gql.tada",
          "contentful",
          "gravitee",
          "algolia",
          "cloudflare",
          "liderazgo técnico",
        ],
        coverAlt:
          "Arquitectura del front-end: el navegador pasa por Cloudflare (WAF, CDN), y después por la aplicación Next.js en Vercel, que reúne en el servidor cuatro fuentes: el back-end de e-commerce y el CMS en GraphQL, Algolia para la búsqueda y una pasarela Gravitee delante del ERP. El CMS avisa al front-end mediante un webhook en cada publicación.",
      },
    },
  },
  {
    slug: "pensee",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    cover: { src: "/posts/pensee/schema-architecture-jour.webp", width: 2080, height: 1200 },
    project: {
      name: "pensee",
      type: "MobileApplication",
      operatingSystem: "iOS",
      applicationCategory: "LifestyleApplication",
      personalProjectId: PersonalProjectId.PENSEE,
    },
    versions: {
      fr: {
        title: "pensee, un carnet hors ligne qui prend du recul",
        description:
          "Une app iPhone pour écrire ses notes sans réseau, et une IA qui les relit chaque semaine\u00a0: produit, architecture local-first, pipeline du Recul.",
        lead: "Une app iPhone pour écrire mes notes du jour sans réseau, synchronisées en arrière-plan, et relues chaque semaine par une IA qui en tire un bulletin. Comment je l’ai pensée, comment elle fonctionne, et comment je l’ai construite en deux jours, depuis mon téléphone.",
        tags: [
          "expo",
          "react native",
          "next.js",
          "sqlite",
          "postgres",
          "api claude",
          "local-first",
        ],
        coverAlt:
          "Architecture de pensee\u00a0: sur l’iPhone, l’éditeur écrit dans SQLite chiffrée, le moteur de synchro pousse et tire les notes vers l’API Next.js sur Vercel, qui range les notes dans Postgres, rédige le Recul avec l’API Claude sur déclenchement horaire de GitHub Actions, et copie chaque jour vers Notion.",
      },
      en: {
        title: "pensee, an offline notebook that steps back",
        description:
          "An iPhone app to write notes without a network, and an AI that rereads them every week: product, local-first architecture, the digest pipeline.",
        lead: "An iPhone app to write my notes of the day without a network, synced in the background, and reread every week by an AI that draws a digest from them. How I designed it, how it works, and how I built it in two days, from my phone.",
        tags: [
          "expo",
          "react native",
          "next.js",
          "sqlite",
          "postgres",
          "claude api",
          "local-first",
        ],
        coverAlt:
          "Architecture of pensee: on the iPhone, the editor writes to an encrypted SQLite, the sync engine pushes and pulls notes to and from the Next.js API on Vercel, which stores the notes in Postgres, writes the weekly digest with the Claude API on an hourly GitHub Actions trigger, and copies to Notion every day.",
      },
      es: {
        title: "pensee, un cuaderno sin conexión que toma distancia",
        description:
          "Una app de iPhone para escribir notas sin red, y una IA que las relee cada semana: producto, arquitectura local-first, el pipeline del Recul.",
        lead: "Una app de iPhone para escribir mis notas del día sin red, sincronizadas en segundo plano, y releídas cada semana por una IA que saca de ellas un boletín. Cómo la pensé, cómo funciona, y cómo la construí en dos días, desde mi teléfono.",
        tags: [
          "expo",
          "react native",
          "next.js",
          "sqlite",
          "postgres",
          "api de claude",
          "local-first",
        ],
        coverAlt:
          "Arquitectura de pensee: en el iPhone, el editor escribe en una SQLite cifrada, el motor de sincronización envía y recibe las notas de la API Next.js en Vercel, que guarda las notas en Postgres, redacta el Recul con la API de Claude con un disparador horario de GitHub Actions y copia cada día en Notion.",
      },
    },
  },
  {
    slug: "example-draft",
    publishedAt: "2026-10-11",
    updatedAt: "2026-10-11",
    // A template showing what a post can contain. It is not meant to be published.
    draft: true,
    versions: {
      fr: {
        title: "Exemple\u00a0: la forme d’un article",
        description:
          "Un brouillon qui montre ce qu’un article peut contenir\u00a0: intertitres, listes, citation, code. Jamais visible sur le site en production.",
        lead: "Un brouillon qui montre ce qu’un article peut contenir. Il ne sera jamais publié.",
        tags: ["exemple"],
      },
      en: {
        title: "Example: what a post looks like",
        description:
          "A draft showing what a post can contain: headings, lists, a quote, code. Never visible on the production site.",
        lead: "A draft showing what a post can contain. It will never be published.",
        tags: ["example"],
      },
      es: {
        title: "Ejemplo: la forma de un artículo",
        description:
          "Un borrador que muestra lo que puede contener un artículo: intertítulos, listas, una cita, código. Nunca visible en el sitio de producción.",
        lead: "Un borrador que muestra lo que puede contener un artículo. Nunca se publicará.",
        tags: ["ejemplo"],
      },
    },
  },
];
