import { type TermsDocument } from "@/lib/models/legal";

// The general terms of service, version 1.1, in Spanish: a translation of the French
// original (cgv.fr.ts), which prevails (article 20). Word for word from
// docs/legal-handoff/content/cgv.es.md, with non-breaking spaces between numbers and units,
// narrow ones in the SIREN and SIRET, and the internal references turned into links. Same
// sections, subsections and anchors as the French text; a test compares both with their
// source (tests/unit/legal-content.test.ts). Generated from the source and the structure of
// cgv.en.ts, then kept by hand.

export const cgv: TermsDocument = {
  identity: [
    {
      key: "prestador",
      value: "Valentin Bourreau, empresario individual (entrepreneur individuel, EI)",
    },
    {
      key: "nombre comercial",
      value: "valentinbourreau",
    },
    {
      key: "siren",
      value: "130 933 922",
    },
    {
      key: "siret",
      value: "130 933 922 00010",
    },
    {
      key: "código ape",
      value: "62.02A",
    },
    {
      key: "dirección",
      value: "520 route de Voivres, 72210 Fillé, Francia",
    },
    {
      key: "contacto",
      value: "[contact@valentinbourreau.com](mailto:contact@valentinbourreau.com)",
    },
  ],
  designation: "En adelante, «el Prestador».",
  toc: {
    label: "índice",
    summary: "índice · {count} artículos",
    navLabel: "Índice de las condiciones",
  },
  anchor: "Enlace al artículo {n}",
  sections: [
    {
      id: "art-01",
      number: "01",
      title: "Objeto y ámbito de aplicación",
      blocks: [
        {
          type: "p",
          text: "Las presentes condiciones generales de prestación (las «Condiciones») rigen los servicios de desarrollo de software, ingeniería front-end, creación de sitios y aplicaciones web, mantenimiento, asesoría, auditoría y apoyo técnico prestados por el Prestador.",
        },
        {
          type: "p",
          text: "Están dirigidas exclusivamente a clientes profesionales (el «Cliente») y se aplican a todo pedido, salvo acuerdo en contrario en un documento firmado por ambas partes.",
        },
        {
          type: "p",
          text: "La realización de un pedido implica la aceptación de las Condiciones. Las condiciones generales de compra del Cliente solo se aplican si el Prestador las ha aceptado por escrito.",
        },
      ],
    },
    {
      id: "art-02",
      number: "02",
      title: "Documentos contractuales",
      blocks: [
        {
          type: "p",
          text: "El contrato está formado por los siguientes documentos, por orden de prelación decreciente:",
        },
        {
          type: "ol",
          items: [
            "el presupuesto firmado por el Cliente y sus posibles anexos modificativos;",
            "las presentes Condiciones, en la versión adjunta al presupuesto o mencionada en él;",
            "en su caso, un acuerdo de encargo del tratamiento de datos ([artículo 14](#art-14)).",
          ],
        },
        {
          type: "p",
          text: "En caso de contradicción, prevalece el documento de rango superior.",
        },
      ],
    },
    {
      id: "art-03",
      number: "03",
      title: "Presupuestos y pedidos",
      blocks: [
        {
          type: "p",
          text: "Cada servicio es objeto de un presupuesto que precisa su alcance, su modalidad (precio cerrado o por tiempo dedicado), su precio, su calendario previsto y sus condiciones de pago.",
        },
        {
          type: "p",
          text: "El presupuesto es válido durante 30 días a partir de su fecha de emisión, salvo indicación en contrario.",
        },
        {
          type: "p",
          text: "El pedido es firme a la recepción del presupuesto firmado, con la mención «Bon pour accord» (conforme) y la aceptación de las Condiciones, y, cuando así se prevea, al pago del anticipo. El Prestador comienza su intervención en esa fecha.",
        },
      ],
    },
    {
      id: "art-04",
      number: "04",
      title: "Modalidades de ejecución",
      blocks: [
        {
          type: "subsection",
          id: "art-04-1",
          number: "4.1",
          title: "Precio cerrado",
          blocks: [
            {
              type: "p",
              text: "El Prestador se compromete a entregar los elementos descritos en el presupuesto, por un precio fijado de antemano. Toda solicitud fuera del alcance acordado es objeto de un presupuesto complementario o de un anexo modificativo ([artículo 7](#art-07)).",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-04-2",
          number: "4.2",
          title: "Tiempo dedicado",
          blocks: [
            {
              type: "p",
              text: "El Prestador pone sus competencias a disposición del Cliente durante un número estimado de días, facturados según el tiempo realmente dedicado, a la tarifa diaria indicada en el presupuesto. Una jornada corresponde a 7 horas de trabajo efectivo y puede dividirse en medias jornadas. El Prestador lleva un registro de los días trabajados, que se envía con cada factura.",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-04-3",
          number: "4.3",
          title: "Independencia",
          blocks: [
            {
              type: "p",
              text: "El Prestador actúa con total independencia. Organiza libremente su trabajo, sus horarios y su lugar de ejecución, incluido en remoto y desde el extranjero, y no está sujeto a ninguna relación de subordinación con el Cliente. Las reuniones y los hitos se fijan de común acuerdo.",
            },
            {
              type: "p",
              text: "El Prestador está sujeto a una obligación de medios (obligation de moyens).",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-04-4",
          number: "4.4",
          title: "Mantenimiento mensual",
          blocks: [
            {
              type: "p",
              text: "El mantenimiento mensual es una suscripción a precio cerrado cuyo contenido precisa el presupuesto: alojamiento, actualizaciones, tiempo de intervención incluido. Comienza en la fecha fijada en el presupuesto, por un periodo de un mes, y después se renueva tácitamente de mes en mes.",
            },
            {
              type: "p",
              text: "Cualquiera de las partes puede rescindirlo por escrito, con un preaviso de 30 días. El mes en curso sigue siendo exigible. El tiempo de intervención incluido no utilizado en un mes no se traslada al siguiente; por encima de él, los trabajos se presupuestan o se facturan a la tarifa diaria indicada en el presupuesto.",
            },
            {
              type: "p",
              text: "El Prestador puede revisar el precio una vez al año, comunicándolo por escrito al menos 30 días antes de su entrada en vigor. El Cliente puede entonces rescindir el mantenimiento antes de esa fecha, sin preaviso.",
            },
            {
              type: "p",
              text: "Cuando el mantenimiento incluye el alojamiento, el sitio o la aplicación permanece desplegado en las cuentas del Prestador durante toda su duración. El nombre de dominio se registra a nombre del Cliente. El Prestador no garantiza una disponibilidad superior a la del proveedor de alojamiento elegido. Al término del mantenimiento, o en cualquier momento a petición escrita del Cliente, el Prestador transfiere al Cliente el código, las cuentas y el despliegue en un plazo razonable.",
            },
          ],
        },
      ],
    },
    {
      id: "art-05",
      number: "05",
      title: "Obligaciones del Cliente",
      blocks: [
        {
          type: "p",
          text: "El Cliente se compromete a:",
        },
        {
          type: "ul",
          items: [
            "facilitar a tiempo la información, los contenidos, los diseños, los accesos y los entornos necesarios;",
            "designar un interlocutor con capacidad de decisión;",
            "responder a las solicitudes de validación en los plazos acordados;",
            "ser titular de los derechos sobre los contenidos y materiales que facilita, y mantener indemne al Prestador frente a cualquier reclamación al respecto.",
          ],
        },
        {
          type: "p",
          text: "Todo retraso imputable al Cliente aplaza el calendario en la misma medida, sin que el Prestador incurra en responsabilidad.",
        },
      ],
    },
    {
      id: "art-06",
      number: "06",
      title: "Entrega y recepción",
      blocks: [
        {
          type: "p",
          text: "En los servicios a precio cerrado, el Prestador notifica al Cliente cada entrega. El Cliente dispone entonces de 10 días hábiles para señalar por escrito los defectos constatados con respecto al presupuesto.",
        },
        {
          type: "p",
          text: "El Prestador corrige los defectos confirmados en un plazo razonable y después presenta una nueva entrega según el mismo procedimiento.",
        },
        {
          type: "p",
          text: "La recepción se considera efectuada en la primera de las siguientes fechas: la validación escrita del Cliente, el vencimiento del plazo de 10 días hábiles sin reservas escritas, o la puesta en producción de los entregables por el Cliente.",
        },
        {
          type: "p",
          text: "Para un sitio o una aplicación, el presupuesto precisa el número de rondas de comentarios incluidas. Una ronda de comentarios reúne, en un único mensaje escrito, las solicitudes de cambio del Cliente sobre una entrega. Las rondas adicionales y las solicitudes fuera del alcance se rigen por el [artículo 7](#art-07).",
        },
      ],
    },
    {
      id: "art-07",
      number: "07",
      title: "Cambios en el alcance",
      blocks: [
        {
          type: "p",
          text: "Todo cambio en el alcance, el calendario o los entregables solicitado por el Cliente es objeto de un presupuesto complementario o de un anexo modificativo, aceptado por escrito antes de su ejecución.",
        },
      ],
    },
    {
      id: "art-08",
      number: "08",
      title: "Precios",
      blocks: [
        {
          type: "p",
          text: "Los precios se expresan en euros, sin impuestos. IVA no aplicable, artículo 293 B del código tributario francés (CGI), mientras el Prestador se acoja al régimen de franquicia del IVA (franchise en base). Si dicho régimen termina, el IVA al tipo vigente se añade a los precios a partir de esa fecha.",
        },
        {
          type: "p",
          text: "Los gastos de desplazamiento y alojamiento y las licencias o servicios de terceros no están incluidos, salvo indicación en el presupuesto. Se repercuten a precio de coste, previa aceptación del Cliente.",
        },
      ],
    },
    {
      id: "art-09",
      number: "09",
      title: "Facturación y pago",
      blocks: [
        {
          type: "p",
          text: "Salvo indicación en contrario en el presupuesto:",
        },
        {
          type: "ul",
          items: [
            "**precio cerrado**: un anticipo del 30 % al hacer el pedido y el saldo a la recepción; para los proyectos de más de dos meses, se emiten facturas intermedias según los hitos previstos en el presupuesto;",
            "**tiempo dedicado**: facturación mensual, a final de cada mes, de los días realmente trabajados;",
            "**mantenimiento mensual**: facturación mensual, a principio de cada mes.",
          ],
        },
        {
          type: "p",
          text: "Las facturas se pagan en un plazo de 30 días a partir de su fecha de emisión, por transferencia bancaria a la cuenta indicada en la factura. No se concede ningún descuento por pronto pago.",
        },
      ],
    },
    {
      id: "art-10",
      number: "10",
      title: "Retraso en el pago",
      blocks: [
        {
          type: "p",
          text: "Todo retraso en el pago da lugar de pleno derecho, sin necesidad de requerimiento previo, a:",
        },
        {
          type: "ul",
          items: [
            "intereses de demora calculados al tipo aplicado por el Banco Central Europeo a su operación de refinanciación más reciente, incrementado en 10 puntos porcentuales, a partir del día siguiente a la fecha de vencimiento;",
            "una indemnización a tanto alzado de 40 € por gastos de cobro (artículos L441-10 y D441-5 del Código de Comercio francés), sin perjuicio de una indemnización complementaria previa justificación.",
          ],
        },
        {
          type: "p",
          text: "El retraso en el pago de una factura hace exigibles de inmediato todas las sumas adeudadas en virtud del contrato.",
        },
      ],
    },
    {
      id: "art-11",
      number: "11",
      title: "Suspensión",
      blocks: [
        {
          type: "p",
          text: "Si una factura sigue impagada a su vencimiento, el Prestador envía al Cliente un requerimiento por escrito (carta certificada o correo electrónico con acuse de recibo).",
        },
        {
          type: "p",
          text: "Si el requerimiento no surte efecto en 15 días, el Prestador puede, sin que se deba indemnización alguna al Cliente:",
        },
        {
          type: "ul",
          items: [
            "suspender la ejecución de todos sus servicios en curso;",
            "retirar la licencia de uso provisional prevista en el [artículo 12.2](#art-12-2);",
            "interrumpir el acceso a los entornos, repositorios de código y despliegues que gestiona en sus propias cuentas.",
          ],
        },
        {
          type: "p",
          text: "La suspensión nunca afecta a los datos del Cliente, que permanecen intactos. Los servicios se reanudan en un plazo razonable tras el pago íntegro de las sumas adeudadas, intereses incluidos. El calendario se aplaza por la duración de la suspensión.",
        },
      ],
      emphasis: true,
    },
    {
      id: "art-12",
      number: "12",
      title: "Propiedad intelectual",
      blocks: [
        {
          type: "subsection",
          id: "art-12-1",
          number: "12.1",
          title: "Cesión de derechos",
          blocks: [
            {
              type: "p",
              text: "Sujeto al pago íntegro del precio, el Prestador cede al Cliente, con carácter exclusivo, los derechos patrimoniales de autor sobre los entregables creados específicamente para él e identificados en el presupuesto: los derechos de reproducción, comunicación pública, adaptación, modificación, traducción y distribución, en cualquier soporte, en todo el mundo y durante todo el plazo legal de protección, para los fines de explotación descritos en el presupuesto.",
            },
            {
              type: "p",
              text: "El precio de esta cesión está incluido en el precio del servicio.",
            },
            {
              type: "p",
              text: "La cesión surte efecto en la fecha del pago íntegro. Los repositorios de código, las cuentas y los despliegues gestionados por el Prestador se transfieren entonces al Cliente, salvo durante un mantenimiento mensual que incluya el alojamiento, en cuyo caso la transferencia se rige por el [artículo 4.4](#art-04-4).",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-12-2",
          number: "12.2",
          title: "Antes del pago íntegro",
          blocks: [
            {
              type: "p",
              text: "Hasta el pago íntegro, el Cliente dispone de una licencia de uso no exclusiva, intransferible y revocable sobre los entregables, limitada a las necesidades de la recepción y de la explotación prevista en el presupuesto. Esta licencia puede retirarse en las condiciones del [artículo 11](#art-11).",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-12-3",
          number: "12.3",
          title: "Elementos preexistentes y herramientas genéricas",
          blocks: [
            {
              type: "p",
              text: "El Prestador conserva la propiedad de los elementos que ha creado al margen del encargo o que no son específicos del Cliente: componentes, bibliotecas, utilidades, configuraciones, plantillas de código, métodos y conocimientos técnicos. Cuando se integran en los entregables, el Prestador concede al Cliente, a partir del pago íntegro, una licencia no exclusiva, gratuita, mundial y por la duración de los derechos, limitada a la explotación de los entregables. El Prestador sigue siendo libre de reutilizarlos.",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-12-4",
          number: "12.4",
          title: "Software libre y servicios de terceros",
          blocks: [
            {
              type: "p",
              text: "Los componentes de software libre y los servicios de terceros integrados en los entregables siguen sujetos a sus propias licencias y condiciones, que el Cliente se compromete a respetar.",
            },
          ],
        },
        {
          type: "subsection",
          id: "art-12-5",
          number: "12.5",
          title: "Referencias",
          blocks: [
            {
              type: "p",
              text: "Salvo oposición escrita del Cliente o compromiso de confidencialidad, el Prestador puede mencionar el nombre y el logotipo del Cliente, y presentar el trabajo realizado como referencia, una vez que dicho trabajo se haya hecho público.",
            },
          ],
        },
      ],
      emphasis: true,
    },
    {
      id: "art-13",
      number: "13",
      title: "Confidencialidad",
      blocks: [
        {
          type: "p",
          text: "Cada parte mantiene la confidencialidad de la información no pública comunicada por la otra parte en el marco del contrato, y solo la utiliza para su ejecución. Esta obligación se aplica durante la vigencia del contrato y durante los tres años siguientes a su finalización.",
        },
      ],
    },
    {
      id: "art-14",
      number: "14",
      title: "Datos personales",
      blocks: [
        {
          type: "p",
          text: "Cuando la ejecución del servicio lleva al Prestador a tratar datos personales por cuenta del Cliente, actúa como encargado del tratamiento en el sentido del artículo 28 del RGPD: solo trata esos datos siguiendo las instrucciones documentadas del Cliente, garantiza su seguridad y su confidencialidad, y los elimina o los devuelve al final del encargo. Cuando sea necesario, las partes celebran un acuerdo de encargo del tratamiento.",
        },
        {
          type: "p",
          text: "Los datos del Cliente y de sus interlocutores recogidos por el Prestador para la gestión de la relación comercial se tratan conforme a la política descrita en el [aviso legal de valentinbourreau.com](/es/legal/#sec-05).",
        },
      ],
    },
    {
      id: "art-15",
      number: "15",
      title: "Responsabilidad",
      blocks: [
        {
          type: "p",
          text: "El Prestador está sujeto a una obligación de medios. Su responsabilidad solo puede exigirse en caso de culpa probada.",
        },
        {
          type: "p",
          text: "El Prestador no es responsable de:",
        },
        {
          type: "ul",
          items: [
            "los daños indirectos, como la pérdida de ingresos, de clientela, de datos o de imagen;",
            "los fallos causados por contenidos, infraestructuras, alojamientos o servicios de terceros elegidos o facilitados por el Cliente;",
            "las modificaciones realizadas en los entregables por el Cliente o por un tercero.",
          ],
        },
        {
          type: "p",
          text: "El Cliente sigue siendo responsable de la copia de seguridad de sus datos y de sus entornos.",
        },
        {
          type: "p",
          text: "En cualquier caso, la responsabilidad total del Prestador se limita al importe sin impuestos efectivamente pagado por el Cliente en virtud del presupuesto de que se trate durante los doce meses anteriores.",
        },
      ],
    },
    {
      id: "art-16",
      number: "16",
      title: "Fuerza mayor",
      blocks: [
        {
          type: "p",
          text: "Ninguna de las partes es responsable de un incumplimiento debido a un caso de fuerza mayor en el sentido del artículo 1218 del Código Civil francés. Las obligaciones afectadas quedan suspendidas mientras dure. Si la fuerza mayor se prolonga más de 30 días, cualquiera de las partes puede resolver el contrato por escrito, y los servicios ya realizados siguen siendo exigibles.",
        },
      ],
    },
    {
      id: "art-17",
      number: "17",
      title: "Duración y terminación",
      blocks: [
        {
          type: "p",
          text: "El contrato termina con la finalización de los servicios previstos en el presupuesto.",
        },
        {
          type: "ul",
          items: [
            "**Tiempo dedicado**: cualquiera de las partes puede rescindirlo por escrito, con un preaviso de 15 días. Los días trabajados hasta el final del preaviso son exigibles.",
            "**Precio cerrado**: si el Cliente resuelve el contrato antes de su término, paga los trabajos realizados hasta la fecha de la resolución, en proporción al presupuesto. El anticipo queda en poder del Prestador.",
            "**Mantenimiento mensual**: cualquiera de las partes puede rescindirlo conforme al [artículo 4.4](#art-04-4).",
            "**Incumplimiento grave**: si el incumplimiento de una parte no se subsana 30 días después de un requerimiento, la otra parte puede resolver el contrato por escrito, sin perjuicio de los daños y perjuicios que procedan.",
          ],
        },
        {
          type: "p",
          text: "Los artículos [10](#art-10), [12](#art-12), [13](#art-13) y [15](#art-15) subsisten tras la finalización del contrato.",
        },
      ],
    },
    {
      id: "art-18",
      number: "18",
      title: "Subcontratación",
      blocks: [
        {
          type: "p",
          text: "El Prestador puede recurrir a un subcontratista, con el consentimiento escrito del Cliente. En ese caso, sigue siendo responsable de la correcta ejecución de los servicios.",
        },
      ],
    },
    {
      id: "art-19",
      number: "19",
      title: "Ley aplicable y litigios",
      blocks: [
        {
          type: "p",
          text: "El contrato se rige por el derecho francés.",
        },
        {
          type: "p",
          text: "En caso de litigio, las partes buscan primero una solución amistosa, durante 30 días a partir de la notificación escrita del litigio.",
        },
        {
          type: "p",
          text: "A falta de acuerdo, y en la medida en que la ley lo permita, el litigio se somete a los tribunales competentes de la jurisdicción de la Cour d’appel de Angers.",
        },
      ],
    },
    {
      id: "art-20",
      number: "20",
      title: "Disposiciones generales",
      blocks: [
        {
          type: "p",
          text: "Si una cláusula se declara nula, las demás siguen en vigor. El hecho de que una parte no invoque una cláusula no supone una renuncia a invocarla más adelante.",
        },
        {
          type: "p",
          text: "Las Condiciones están redactadas en francés. En caso de traducción, prevalece la versión francesa.",
        },
        {
          type: "p",
          text: "El Prestador puede modificar las Condiciones. La versión aplicable es la adjunta al presupuesto firmado o mencionada en él.",
        },
      ],
    },
  ],
};
