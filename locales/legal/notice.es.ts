import { type LegalSection } from "@/lib/models/legal";

// Spanish mirror of notice.fr.ts, the reference: same sections, same order, same anchors.
// A courtesy translation; a test compares its structure and links with the French text.

export const sections: LegalSection[] = [
  {
    id: "sec-01",
    number: "01",
    title: "Editor",
    blocks: [
      {
        type: "p",
        text: "Este sitio lo edita Valentin Bourreau, empresario individual (entrepreneur individuel, EI), con el nombre comercial valentinbourreau. Actividad: desarrollo de software e ingeniería front-end como freelance.",
      },
      {
        type: "identity",
        rows: [
          { key: "siren", value: "130 933 922" },
          { key: "siret de la sede", value: "130 933 922 00010" },
          {
            key: "código ape",
            value: "62.02A, consultoría en sistemas y programas informáticos",
          },
          {
            key: "iva",
            value: "no aplicable, artículo 293 B del código tributario francés (CGI)",
          },
          { key: "dirección", value: "520 route de Voivres, 72210 Fillé, Francia" },
          { key: "publicación", value: "Valentin Bourreau, director de la publicación" },
          {
            key: "teléfono",
            value: "[+33 6 31 91 43 92](tel:+33631914392)",
          },
          {
            key: "contacto",
            value: "[contact@valentinbourreau.com](mailto:contact@valentinbourreau.com)",
          },
        ],
      },
    ],
  },
  {
    id: "sec-02",
    number: "02",
    title: "Alojamiento",
    blocks: [
      {
        type: "p",
        text: "El sitio está alojado por Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos (vercel.com).",
      },
    ],
  },
  {
    id: "sec-03",
    number: "03",
    title: "Servicios",
    blocks: [
      {
        type: "p",
        text: "Los servicios de Valentin Bourreau están reservados a profesionales y se rigen por sus [condiciones generales de prestación](/es/cgv/), adjuntas a cada presupuesto. El presente aviso solo se aplica al sitio.",
      },
    ],
  },
  {
    id: "sec-04",
    number: "04",
    title: "Propiedad intelectual",
    blocks: [
      {
        type: "p",
        text: "Los textos, el retrato y el código fuente son obra de Valentin Bourreau. Todos los derechos reservados.",
      },
      {
        type: "p",
        text: "Las fuentes Geist y Geist Mono las distribuye Vercel con la licencia SIL Open Font License 1.1. Los logotipos y nombres de clientes o de tecnologías citados pertenecen a sus respectivos titulares.",
      },
    ],
  },
  {
    id: "sec-05",
    number: "05",
    title: "Datos personales",
    blocks: [
      {
        type: "p",
        text: "Este sitio no tiene cuentas ni publicidad. Valentin Bourreau es el responsable de los tratamientos que se describen a continuación.",
      },
      {
        type: "processing",
        items: [
          {
            title: "Formulario de contacto",
            retention: "3 años después del último intercambio",
            text: "Cuando envía una solicitud, el sitio registra lo que ha introducido: su necesidad, el inicio deseado, su mensaje, su nombre, su dirección de correo electrónico, su empresa si la indica, el idioma de la página y, cuando se conoce, el sitio desde el que llegó (su nombre de dominio, o el origen indicado en el enlace que siguió). A lo largo de nuestros intercambios pueden añadirse notas de seguimiento: estado de la solicitud, importe estimado, fecha de recordatorio. Estos datos solo sirven para responderle y dar seguimiento a su solicitud. Se conservan como máximo tres años después de nuestro último intercambio y después se eliminan. Puede pedir que se eliminen en cualquier momento.",
          },
          {
            title: "Clientes",
            retention: "presupuestos, facturas: 10 años · seguimiento: 3 años",
            text: "Si su solicitud da lugar a un presupuesto, los datos de su empresa y de sus interlocutores (denominación, SIREN, dirección, nombre, correo electrónico, cargo) sirven para elaborar los presupuestos y las facturas, ejecutar el servicio y llevar la contabilidad. Los presupuestos y las facturas se conservan diez años a partir del cierre del ejercicio, como exige el Código de Comercio francés. Los demás datos de seguimiento siguen la regla de los tres años después de nuestro último intercambio.",
          },
          {
            title: "Protección contra robots",
            retention: "ningún registro",
            text: "Al enviar el formulario, Vercel BotID analiza señales técnicas de su navegador para distinguir a una persona de un robot. Ninguna de estas señales se registra con su solicitud.",
          },
          {
            title: "Medición de audiencia",
            retention: "huella: 24 h · totales anónimos: sin límite",
            text: "Vercel Web Analytics cuenta las páginas vistas, para saber cómo se usa el sitio. Según Vercel, la herramienta no instala ninguna cookie, reconoce una visita gracias a una huella de la solicitud que se elimina al cabo de 24 horas, y registra con cada página vista la página, el sitio de origen, el país y la región, el navegador, el sistema operativo y el tipo de dispositivo. Cada día, el sitio copia en su base de datos totales anónimos (número de visitas y de páginas vistas por día, por página, por sitio de origen, por país y por tipo de dispositivo) y los conserva sin límite de tiempo. Estos totales no permiten identificar a nadie.",
          },
          {
            title: "Formulario: medición de uso",
            retention: "contadores anónimos",
            text: "El sitio cuenta, por día, cuántas veces se abre el formulario de contacto, cuántas veces se alcanza cada paso y cuántos mensajes se envían. Son simples contadores: no se les asocia ningún identificador, ninguna dirección IP ni ningún contenido introducido, y no permiten identificar a nadie.",
          },
          {
            title: "Alojamiento",
            retention: "duración fijada por Vercel",
            text: "Como cualquier proveedor de alojamiento, Vercel trata la dirección IP y los datos técnicos de cada solicitud para servir las páginas y proteger el servicio, durante el tiempo que él fija.",
          },
          {
            title: "Correo electrónico",
            retention: "solo para responder",
            text: "Si escribe a la dirección de contacto, su mensaje y su dirección solo sirven para responderle.",
          },
        ],
      },
      {
        type: "p",
        text: "**Base jurídica.** Para el formulario: las medidas tomadas a petición suya antes de un posible contrato. Para los clientes: la ejecución del contrato y las obligaciones legales contables y fiscales. Para lo demás: el interés legítimo en hacer funcionar el sitio, protegerlo y conocer su audiencia.",
      },
      {
        type: "p",
        // TODO(e-invoicing): add the Spanish version of the withheld sentence of
        // notice.fr.ts when it comes back there.
        text: "**Destinatarios y transferencias.** Vercel Inc. (alojamiento, medición de audiencia, protección contra robots) y Neon Inc. (base de datos donde se guardan las solicitudes) actúan como encargados del tratamiento. Estas empresas están establecidas en Estados Unidos: por lo tanto, algunos datos pueden tratarse fuera de la Unión Europea, con las garantías previstas en sus acuerdos de tratamiento de datos. Nadie más que Valentin Bourreau lee las solicitudes.",
      },
    ],
  },
  {
    id: "sec-06",
    number: "06",
    title: "Cookies y almacenamiento local",
    blocks: [
      {
        type: "p",
        text: "El sitio guarda en su navegador, y solo cuando usted actúa: el idioma elegido (una cookie llamada `NEXT_LOCALE`, conservada un año), el tema claro u oscuro (almacenamiento local) y, tras enviar el formulario, la fecha de ese envío (almacenamiento local), para confirmarle que su mensaje se ha enviado. Un artículo protegido con contraseña instala, una vez introducida la contraseña correcta, una cookie llamada `post_access_` seguida del nombre del artículo, conservada 30 días: solo demuestra que este navegador puede leer ese artículo, y es estrictamente necesaria para abrirlo. Nada de esto sirve para seguirle ni requiere consentimiento.",
      },
    ],
  },
  {
    id: "sec-07",
    number: "07",
    title: "Sus derechos",
    blocks: [
      {
        type: "p",
        text: "De conformidad con el RGPD, puede solicitar el acceso a sus datos, su rectificación o su supresión, u oponerse a su tratamiento, escribiendo a [contact@valentinbourreau.com](mailto:contact@valentinbourreau.com). Los datos que la ley obliga a conservar, como las facturas, no pueden eliminarse antes de que termine su plazo legal.",
      },
      {
        type: "p",
        text: "También puede presentar una reclamación ante la CNIL, la autoridad francesa de protección de datos (cnil.fr).",
      },
    ],
  },
];
