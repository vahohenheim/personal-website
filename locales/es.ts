import * as content from "./content/es";
import type { Dictionary } from "./en";
import { cgv } from "./legal/cgv.es";
import * as notice from "./legal/notice.es";
import { offer } from "./offer/offer.es";

const es: Dictionary = {
  metadata: {
    title: "Ingeniero front-end sénior · freelance | valentinbourreau",
    description: content.home.lead,
  },
  person: {
    jobTitle: "Ingeniero front-end sénior",
  },
  breadcrumb: {
    home: "Inicio",
  },
  a11y: {
    skipToContent: "Ir al contenido",
    mainMenu: "Menú principal",
    socialNetworks: "Perfiles y contacto",
    email: "Correo electrónico",
    newTab: "(se abre en una pestaña nueva)",
    portrait: "Retrato de Valentin Bourreau",
    toggleLanguage: "Cambiar de idioma",
    breadcrumb: "Ruta de navegación",
    toggleTheme: "Cambiar al modo día o noche",
    themeLight: "Claro",
    themeDark: "Oscuro",
    themeSystem: "Sistema",
    pageNav: "Páginas relacionadas",
  },
  legal: {
    title: "Aviso legal y privacidad",
    updated: "última actualización el {date}",
    toc: {
      label: "índice",
      summary: "índice · {count} secciones",
      navLabel: "Índice del aviso legal",
    },
    anchor: "Enlace a la sección {title}",
    metadata: {
      title: "Aviso legal y privacidad | valentinbourreau",
      description:
        "Editor y alojamiento de valentinbourreau.com, y tratamiento de los datos de visitantes y clientes: medición de audiencia, cookies, sus derechos.",
    },
    sections: notice.sections,
  },
  cgv: {
    title: "Condiciones generales de prestación",
    version: "versión {version} · vigente desde el {date}",
    download: "descargar en PDF",
    // Shown on the translated pages only: the French terms prevail.
    notice:
      "Estas Condiciones son una traducción del original francés. En caso de discrepancia, prevalece la versión francesa ([artículo 20](#art-20)).",
    metadata: {
      title: "Condiciones generales de prestación | valentinbourreau",
      description:
        "Condiciones generales de prestación de Valentin Bourreau, ingeniero front-end freelance: presupuesto, ejecución, precios, pago y propiedad intelectual.",
    },
    terms: cgv,
  },
  contact: {
    title: "Ponerse en contacto",
    description: "Tres preguntas para entender su necesidad. Le respondo por correo electrónico.",
    close: "cerrar",
    step: "paso {current} / {total}",
    need: {
      title: "¿Qué necesita?",
      options: {
        architecture: "Arquitectura front-end",
        "design-system": "Design system",
        quality: "Calidad y auditoría",
        "tech-lead": "Liderazgo técnico",
        other: "Otra cosa",
      },
    },
    details: {
      title: "Hábleme del proyecto",
      message: "su mensaje",
      placeholder: "Contexto, equipo, objetivos…",
      timeline: "inicio deseado",
      timelines: {
        asap: "Lo antes posible",
        "one-to-three-months": "En 1 a 3 meses",
        later: "Más adelante",
        unsure: "Aún no lo sé",
      },
    },
    identity: {
      title: "¿Cómo le respondo?",
      name: "nombre",
      email: "correo electrónico",
      company: "empresa",
      optional: "opcional",
    },
    actions: {
      next: "Continuar",
      back: "Volver",
      send: "Enviar",
      sending: "Enviando…",
    },
    privacy:
      "Valentin Bourreau EI, responsable del tratamiento, utiliza sus respuestas únicamente para responderle y dar seguimiento a su solicitud. Se conservan como máximo 3 años después de nuestro último intercambio; puede acceder a ellas, rectificarlas o pedir que se eliminen en cualquier momento.",
    privacyLink: "Aviso legal y privacidad",
    success: {
      status: "enviado",
      title: "Mensaje enviado",
      text: "Gracias, {name}. He recibido su mensaje y le respondo por correo electrónico.",
      recap: {
        need: "necesidad",
        timeline: "inicio",
        email: "correo",
      },
      back: "Volver al inicio",
    },
    sent: {
      text: "Mensaje enviado. Le respondo por correo electrónico.",
      again: "nuevo mensaje",
    },
    errors: {
      need_required: "Elija una necesidad para continuar.",
      message_too_short: "Su mensaje es demasiado corto: bastan unas palabras de contexto.",
      name_required: "Indique su nombre.",
      invalid_email: "Esta dirección de correo electrónico no es válida.",
      invalid_body: "No se pudo leer el formulario. Recargue la página e inténtelo de nuevo.",
      forbidden:
        "La protección contra robots bloqueó el envío. Inténtelo de nuevo o escriba a {email}.",
      unavailable: "El formulario no está disponible en este momento. Escriba a {email}.",
      server_error: "Se produjo un error por nuestra parte. Inténtelo de nuevo en un momento.",
      network: "No hay conexión. Compruebe su red e inténtelo de nuevo.",
    },
  },
  header: {
    menu: {
      resume: "cv",
      projects: "proyectos",
      posts: "artículos",
      offer: "oferta",
      contact: "contacto",
    },
  },
  posts: {
    title: "Artículos",
    breadcrumb: "articulos",
    lead: "Mis proyectos contados de principio a fin, y notas sobre arquitectura front-end, design systems y calidad.",
    feed: "feed rss →",
    draft: "borrador",
    published: "Publicado el {date}",
    updated: "Actualizado el {date}",
    back: "← todos los artículos",
    readingTime: "{minutes} min de lectura",
    toc: "índice",
    tocSummary: "índice · {count} secciones",
    tags: "Palabras clave",
    next: "artículo siguiente →",
    section: "Proyectos",
    readPost: "leer el artículo",
    home: {
      title: "artículos",
      all: "todos los artículos →",
    },
    unlock: {
      title: "Artículo protegido",
      text: "Este artículo no es público. Introduzca la contraseña que le han facilitado para leerlo.",
      password: "contraseña",
      submit: "Leer el artículo",
      sending: "Comprobando…",
      shareLabel: "artículo protegido",
      metadata: {
        title: "Artículo protegido | valentinbourreau",
        description: "Un artículo que solo se puede leer con una contraseña.",
      },
      errors: {
        refused: "Esta contraseña no abre el artículo.",
        invalid_body: "No se pudo leer el formulario. Recargue la página e inténtelo de nuevo.",
        network: "No hay conexión. Compruebe su red e inténtelo de nuevo.",
      },
    },
    metadata: {
      title: "Artículos · arquitectura front-end, design systems, calidad | valentinbourreau",
      description:
        "Proyectos y notas de Valentin Bourreau, ingeniero front-end sénior: arquitectura front-end, design systems, calidad y liderazgo técnico.",
    },
  },
  offre: offer,
  home: content.home,
  resume: {
    ...content.resume,
    metadata: {
      title: "CV · Ingeniero front-end sénior | valentinbourreau",
      description:
        "CV de Valentin Bourreau, ingeniero front-end sénior: experiencia, competencias y titulaciones en React, Next.js, Angular y dirección de equipos.",
    },
  },
  companies: {
    list: {
      solo: {
        name: "SOLO Paris",
      },
      ep: {
        name: "EP",
      },
      conserto: {
        name: "Conserto",
      },
      troopers: {
        name: "Troopers",
      },
      connexing: {
        name: "Connexing",
      },
      "nantes-metropole": {
        name: "Nantes Métropole",
      },
      anjou: {
        name: "Departamento de Maine y Loira",
      },
      drouault: {
        name: "Drouault",
      },
    },
  },
  schools: {
    list: {
      imie: {
        name: "IMIE",
      },
      "nantes-university": {
        name: "Universidad de Nantes",
      },
    },
  },
  roles: {
    "front-end-lead": "lead técnico front-end",
    "front-end-engineer": "ingeniero front-end",
    "front-end-developer": "desarrollador front-end",
    "full-stack-developer": "desarrollador full-stack",
    "ui-ux-designer": "UI/UX Designer",
    "software-developer": "desarrollador de software",
    "help-desk": "soporte informático",
    teacher: "formador",
  },
  qualifications: {
    title: "titulaciones",
    list: {
      "project-manager-in-it": {
        label: "Gestión de proyectos informáticos",
      },
      "analyst-and-webdeveloper": {
        label: "Arquitecto de software",
      },
      "product-designer": {
        label: "UI/UX Designer",
      },
      "software-developer": {
        label: "Desarrollador de software",
      },
    },
    level: {
      "rncp-level-i": {
        name: "RNCP nivel I",
      },
      "rncp-level-ii": {
        name: "RNCP nivel II",
      },
      "university-degree": {
        name: "Grado universitario (licence)",
      },
    },
  },
  languages: {
    title: "idiomas",
    list: {
      en: {
        name: "Inglés",
      },
      fr: {
        name: "Francés",
      },
      es: {
        name: "Español",
      },
    },
    level: {
      native: {
        name: "nativo",
      },
      professional: {
        name: "profesional",
      },
      notion: {
        name: "nociones",
      },
    },
  },
  "not-found": {
    title: "¡Vaya, no se encontró la página!",
    description: "La página que busca no existe. Es posible que se haya movido o eliminado.",
    "back-to-homepage": "volver a la página de inicio",
    metadata: {
      title: "Página no encontrada | valentinbourreau",
    },
  },
  error: {
    title: "¡Vaya, se produjo un error!",
    description:
      "Lo sentimos, parece que se produjo un error por nuestra parte. Inténtelo de nuevo más tarde o escríbame directamente por <1>linkedin</1> si el problema persiste.",
    retry: "reintentar",
    "back-to-homepage": "volver a la página de inicio",
  },
  footer: {
    seeAlso: "ver también",
    legal: "aviso legal",
    cgv: "condiciones",
    business: "Valentin Bourreau EI · siren 130 933 922",
  },
};

export default es;
