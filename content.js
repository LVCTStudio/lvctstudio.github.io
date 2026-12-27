/* ==========================================================================
   LVCT Studio: TODO EL CONTENIDO EDITABLE DEL SITIO
   Cambia textos, proyectos, fechas y enlaces aquí. No hace falta tocar
   script.js, light.js ni styles.css.
   Cada texto tiene dos versiones: es (español) y en (inglés).
   ========================================================================== */

const STUDIO = {
  email: "arqlauracamargot@gmail.com",

  // Correo automático del formulario. Crea un formulario en formspree.io o
  // web3forms.com y pega aquí la dirección que te den. Si queda vacío, el
  // botón abre el correo de la persona con el mensaje ya escrito.
  formEndpoint: "https://formspree.io/f/mljnojpe",

  // Conteo de visitas y pregunta para visitantes: código de la cuenta en goatcounter.com
  // (en lvctstudio.goatcounter.com el código es "lvctstudio"). Vacío = apagado.
  goatcounter: "lvctstudio",

  // Si quedan vacíos, no se muestran.
  whatsapp: "_lvct.222_",    // nombre de usuario sin @, o número con indicativo: "57300..."
  links: { LinkedIn: "https://www.linkedin.com/in/laura-valentina-camargo-toro-14046021b/", Instagram: "https://www.instagram.com/lvct.studio/", Facebook: "https://www.facebook.com/profile.php?id=61596610678060", Behance: "" },

  // Proyectos en desarrollo que aún no tienen render:
  // true = se ven con un espacio reservado; false = se ocultan hasta tener imagen.
  showPending: false,

  // Horario de atención, hora de Bogotá. Días: 0 domingo, 1 lunes ... 6 sábado.
  hours: [
    { days: [1, 2, 3, 4, 5], open: [[8, 12], [14, 18]], es: ["Lunes a viernes", "8:00 a. m. – 12:00 m. y 2:00 – 6:00 p. m."], en: ["Monday to Friday", "8:00 am – 12:00 pm and 2:00 – 6:00 pm"] },
    { days: [6], open: [[9, 12]], es: ["Sábado", "9:00 a. m. – 12:00 m."], en: ["Saturday", "9:00 am – 12:00 pm"] },
    { days: [0], open: [], es: ["Domingos y festivos", "Cerrado"], en: ["Sundays and public holidays", "Closed"] }
  ],

  // Festivos de Colombia, en los que no hay atención. Se calculan solos cada año (Ley 51 de 1983 y Ley 2578 de 2026).
  // fixed: no se mueven. monday: pasan al lunes siguiente. easter: días antes o después del Domingo de Pascua.
  // off: días sin atención que se repiten cada año, mes-día.
  // extra: días sin atención de una sola vez, como vacaciones, en formato "2027-01-04".
  holidays: {
    fixed: ["1-1", "5-1", "7-20", "8-7", "12-8", "12-25"],
    monday: ["1-6", "3-19", "6-29", "7-9", "8-15", "10-12", "11-1", "11-11"],
    easter: [-3, -2, 43, 64, 71],
    off: ["2-11", "7-27", "11-8", "12-18"],
    extra: []
  },

  // Datos que la política de privacidad debe incluir (Decreto 1377 de 2013, art. 13).
  legal: { address: "", phone: "", effective: { es: "22 de diciembre de 2026", en: "22 December 2026" } }
};

/* PREGUNTA PARA VISITANTES. "names" es como se ven las respuestas en GoatCounter. */
const WELCOME = {
  names: { reclutador: "Reclutador", cliente: "Cliente", estudiante: "Estudiante", otro: "Otro", omitida: "Cerró la pregunta" },
  es: {
    title: "¿Quién me visita?",
    lead: "Es opcional y anónimo: me ayuda a saber quién ve mi trabajo y a mejorar la página.",
    options: [["reclutador", "Soy reclutador"], ["cliente", "Soy cliente"], ["estudiante", "Soy estudiante"], ["otro", "Otro"]],
    close: "Cerrar"
  },
  en: {
    title: "Who is visiting?",
    lead: "This is optional and anonymous: it helps me understand who views my work and improve the site.",
    options: [["reclutador", "I am a recruiter"], ["cliente", "I am a client"], ["estudiante", "I am a student"], ["otro", "Other"]],
    close: "Close"
  }
};

const TEXT = {
  es: {
    title: "LVCT Studio, Laura Valentina Camargo Toro, arquitecta en Bogotá",
    skip: "Saltar al contenido",
    nav: { work: "Proyectos", studio: "Estudio", contact: "Contacto" },
    langButton: "English",
    langLabel: "Switch to English",
    heroTitle: "Del plano al <em>espacio</em>",
    heroLead: "Soy Laura Camargo, arquitecta en Bogotá: arquitectura, interiores, mobiliario y BIM.",
    heroCv: "Hoja de vida",
    heroWork: "Ver proyectos",
    drawingAlt: "Corte transversal del baserri: muros de piedra en rosa, estructura de madera, dos niveles y la cubierta de teja.",
    renderAlt: "El mismo corte del baserri en render, con los interiores de madera y el paisaje alrededor.",
    compareLabel: "Cuánto se ve del corte y cuánto del render",
    compareNote: "Rehabilitación de un baserri",
    workTitle: "Proyectos",
    open: "Ver proyecto",
    groupsLabel: "Tipos de proyecto",
    more: { title: "¿Quieres ver más?", lead: "Puedo enviarte proyectos, planos y renders que no están aquí.", ask: "Pedir más proyectos", message: "Hola, Laura. Me gustaría ver más proyectos tuyos." },
    pending: "Render en preparación",
    cv: "Hoja de vida (PDF)",
    cvOptions: ["Ver", "Descargar", "se abre en otra pestaña"],
    folio: "Portafolio",
    studioTitle: "Estudio",
    portraitAlt: "Retrato de Laura Camargo",
    bio: [
      "Soy arquitecta e interiorista especializada en metodología BIM, coordinación técnica y diseño de mobiliario a medida."
    ],
    servicesTitle: "Qué hago",
    experienceTitle: "Experiencia",
    educationTitle: "Formación",
    toolsTitle: "Herramientas",
    contactTitle: "Hablemos de tu proyecto",
    contactLead: "Cuéntame qué quieres hacer y dónde. Trabajo en español e inglés.",
    copy: "Copiar correo",
    copied: "Correo copiado",
    whatsapp: "Escribir por WhatsApp",
    hoursTitle: "Horario de atención",
    hoursNote: "Hora de Bogotá (UTC−5).",
    openNow: "Abierto ahora.",
    closedNow: "Cerrado ahora: escríbeme y respondo en el próximo horario.",
    holidayNow: "Hoy es festivo en Colombia: escríbeme y respondo el próximo día hábil.",
    offNow: "Hoy no hay atención: escríbeme y respondo el próximo día hábil.",
    form: {
      name: "Nombre",
      email: "Correo electrónico",
      type: "¿Qué necesitas?",
      types: ["Diseño arquitectónico", "Diseño interior", "Mobiliario a medida", "Modelado BIM o renders", "Ver más proyectos", "Otro"],
      place: "Ciudad (opcional)",
      message: "Cuéntame del proyecto",
      hint: "Tipo de espacio, medidas aproximadas y fecha en que lo necesitas.",
      consentBefore: "Autorizo el uso de mis datos para responder esta consulta, según la",
      consentLink: "política de privacidad",
      send: "Enviar consulta",
      sending: "Enviando",
      errName: "Escribe tu nombre.",
      errEmail: "Escribe un correo válido, por ejemplo nombre@correo.com.",
      errMessage: "Describe el proyecto en una o dos frases.",
      errConsent: "Marca la autorización para poder responderte.",
      sent: "Consulta enviada. Te responderé al correo que escribiste.",
      mail: "Se abrió tu aplicación de correo con el mensaje listo; falta que lo envíes desde allí. Si no se abrió, escribe a",
      failed: "No se pudo enviar. Tu texto sigue aquí: inténtalo de nuevo o escribe a",
      subject: "Consulta de proyecto"
    },
    sheet: { close: "Cerrar", like: "Me gusta", liked: "Te gusta", context: "Contexto", place: "Lugar", year: "Año", type: "Tipo", role: "Mi trabajo", team: "Equipo", author: "Autoría del proyecto", tools: "Herramientas", analysis: "Análisis del sector", short: { analysis: "Análisis", drawings: "Planimetría", renders: "Renders" }, parts: "Partes del proyecto", drawings: "Planimetría", renders: "Renders", swot: "Matriz FODA", swotCols: ["Debilidades", "Fortalezas", "Oportunidades", "Amenazas"], prev: "Anterior", next: "Siguiente" },
    creditTitle: "Uso de IA en los renders",
    credit: "Los proyectos académicos están diseñados y modelados en 3D por mí o con el equipo que aparece en cada ficha. El Complejo de Medellín responde, en parte, a una directriz de la universidad, y el Motor radial sigue planos dados por el profesor. Pedrosillo y Cubo de Tierra del Vino pertenecen a LNG Arquitectos. Las imágenes originales salen de esos modelos. La inteligencia artificial se usó solo como herramienta final, para mejorar las texturas, los materiales y el entorno.",
    privacy: "Política de privacidad",
    top: "Volver arriba"
  },

  en: {
    title: "LVCT Studio, Laura Valentina Camargo Toro, architect in Bogotá",
    skip: "Skip to content",
    nav: { work: "Projects", studio: "Studio", contact: "Contact" },
    langButton: "Español",
    langLabel: "Cambiar a español",
    heroTitle: "From drawing to <em>space</em>",
    heroLead: "I am Laura Camargo, an architect in Bogotá working in architecture, interiors, furniture and BIM.",
    heroCv: "CV",
    heroWork: "View projects",
    drawingAlt: "Cross-section of the Basque farmhouse: stone walls in pink, timber structure, two floors and a clay-tile roof.",
    renderAlt: "The same section as a render, with timber interiors and the surrounding landscape.",
    compareLabel: "How much of the section and how much of the render is shown",
    compareNote: "Retrofit of a Basque farmhouse",
    workTitle: "Projects",
    open: "View project",
    groupsLabel: "Project groups",
    more: { title: "Would you like to see more?", lead: "I can send you projects, drawings and renders not shown here.", ask: "Request more projects", message: "Hello Laura, I would like to see more of your projects." },
    pending: "Render forthcoming",
    cv: "Curriculum vitae (PDF)",
    cvOptions: ["View", "Download", "opens in a new tab"],
    folio: "Portfolio",
    studioTitle: "Studio",
    portraitAlt: "Portrait of Laura Camargo",
    bio: [
      "I am an architect and interior designer specialising in BIM methodology, technical coordination and bespoke furniture."
    ],
    servicesTitle: "Services",
    experienceTitle: "Experience",
    educationTitle: "Education and licensure",
    toolsTitle: "Software",
    contactTitle: "Let’s discuss your project",
    contactLead: "Tell me about your project, its location and what you hope to achieve. I work in both English and Spanish.",
    copy: "Copy email address",
    copied: "Email address copied",
    whatsapp: "Message on WhatsApp",
    hoursTitle: "Office hours",
    hoursNote: "All times are Bogotá time (UTC−5).",
    openNow: "Currently open.",
    closedNow: "Currently closed. Leave a message and I will reply when the studio reopens.",
    holidayNow: "Closed today for a public holiday in Colombia. Leave a message and I will reply on the next working day.",
    offNow: "Closed today. Leave a message and I will reply on the next working day.",
    form: {
      name: "Name",
      email: "Email address",
      type: "Service required",
      types: ["Architectural design", "Interior design", "Bespoke furniture", "BIM modelling or visualisation", "See more projects", "Other"],
      place: "Project location (optional)",
      message: "Project brief",
      hint: "Type of space, approximate floor area and intended timeline.",
      consentBefore: "I consent to the processing of my personal data for the purpose of responding to this enquiry, in accordance with the",
      consentLink: "privacy policy",
      send: "Send enquiry",
      sending: "Sending",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address, for example name@email.com.",
      errMessage: "Please describe the project in a sentence or two.",
      errConsent: "Please give your consent so that I can respond.",
      sent: "Your enquiry has been sent. I will reply to the email address provided.",
      mail: "Your email application should have opened with the message drafted; please send it from there to complete your enquiry. If it did not open, write to",
      failed: "Your enquiry could not be sent. Your text has been kept, so please try again or write to",
      subject: "Project enquiry"
    },
    sheet: { close: "Close", like: "Like", liked: "Liked", context: "Context", place: "Location", year: "Year", type: "Typology", role: "Scope of work", team: "Project team", author: "Project by", tools: "Software", analysis: "Site analysis", short: { analysis: "Analysis", drawings: "Drawings", renders: "Renders" }, parts: "Project sections", drawings: "Drawings", renders: "Visualisations", swot: "SWOT analysis", swotCols: ["Weaknesses", "Strengths", "Opportunities", "Threats"], prev: "Previous", next: "Next" },
    creditTitle: "Use of AI in the renders",
    credit: "The academic projects were designed and 3D modelled by me or with the team named on each project page. The Medellín complex responds in part to a brief set by the university, and the Radial engine follows plans supplied by the tutor. Pedrosillo and Cubo de Tierra del Vino belong to LNG Arquitectos. The original images come from those models. Artificial intelligence was used only as a finishing tool, to refine textures, materials and surroundings.",
    privacy: "Privacy policy",
    top: "Back to top"
  }
};

/* PROYECTOS. El orden de la lista es el orden en la página.
   drawing: el plano que acompaña al render en la lista; es uno de los de images.
   images: [archivo, ancho, alto, pie en español, pie en inglés]. La primera es la portada.
   Con progress: true el proyecto queda oculto hasta que exista su portada:
   guarda tu render en assets/ con ese nombre exacto y aparece solo en su grupo.
   Orden de images en todos los proyectos: primero la portada; después, los
   títulos "analysis", "drawings" y "renders", cada uno seguido de sus imágenes.
   Cuando el proyecto esté terminado, borra la línea progress: true. */
/* PIES DE FOTO QUE SE VEN BAJO CADA IMAGEN [español, inglés].
   0 = sin pie de foto. La descripción completa sigue en images para lectores de pantalla.
   Si una imagen no está en la lista, se muestra su descripción completa. */
const CAPTIONS = {
  "baserri-render.jpg": 0,
  "baserri-axonometria-color-ref.jpg": 0,
  "baserri-caja-madera.jpg": ["En borgoña, los muros existentes; en madera, la intervención", "Existing walls in burgundy; the intervention in timber"],
  "baserri-corte-detallado.jpg": 0,
  "baserri-shoji-riel-madera.jpg": ["Medidas en milímetros", "Dimensions in millimetres"],
  "baserri-fusuma-despiece.jpg": ["Medidas en milímetros", "Dimensions in millimetres"],
  "baserri-tatami-color.jpg": 0,
  "baserri-corte-render.jpg": 0,
  "complejo-medellin-render.jpg": 0,
  "complejo-medellin-implantacion.jpg": 0,
  "complejo-medellin-planta-1-completa.jpg": 0,
  "complejo-medellin-planta-2-completa.jpg": 0,
  "complejo-medellin-corte-transversal-detalle.jpg": ["Corte A. La solución constructiva de los cortes es una propuesta", "Section A. The construction shown in the sections is a proposal"],
  "complejo-medellin-corte-longitudinal-escalera.jpg": ["Corte B", "Section B"],
  "complejo-medellin-corte-principal-escalera.jpg": ["Corte C", "Section C"],
  "complejo-medellin-fachada-sur-escalera-ref.jpg": ["Fachada sur", "South elevation"],
  "complejo-medellin-fachada-norte-escalera-ref.jpg": ["Fachada norte", "North elevation"],
  "complejo-medellin-render-norte.jpg": 0,
  "complejo-medellin-render-escalera.jpg": 0,
  "complejo-medellin-render-arbol.jpg": 0,
  "complejo-medellin-render-rampa.jpg": 0,
  "complejo-medellin-render-salon.jpg": 0,
  "maratu-plaza-render.jpg": 0,
  "maratu-ubicacion-bogota-color.jpg": ["Engativá, Bogotá", "Engativá, Bogotá"],
  "maratu-ubicacion-engativa-color.jpg": 0,
  "maratu-ubicacion-barrio-color.jpg": ["Barrio y lote", "Neighbourhood and site"],
  "maratu-vias-color.jpg": ["Vías principales", "Main roads"],
  "maratu-llenos-color.jpg": ["Llenos y vacíos", "Figure-ground"],
  "maratu-equipamientos-color.jpg": ["Equipamientos y parques", "Facilities and parks"],
  "maratu-analisis-asoleacion-hd.jpg": ["Asoleación y vientos", "Sun path and winds"],
  "maratu-analisis-usos-hd.jpg": ["Usos del suelo", "Land use"],
  "maratu-volumetria-explotada-hd.jpg": 0,
  "maratu-volumetria-final-hd.jpg": 0,
  "maratu-planta-losas-blancas.jpg": 0,
  "maratu-nivel-1-hd-ref.jpg": ["Primer nivel", "Ground floor"],
  "maratu-nivel-2-celosia-suave-ref.jpg": ["Segundo nivel", "First floor"],
  "maratu-nivel-3-celosia-suave-ref.jpg": ["Tercer nivel", "Second floor"],
  "maratu-axonometria-halo-ref.jpg": 0,
  "maratu-fachada-detalle-suave.jpg": 0,
  "maratu-esquina-render.jpg": 0,
  "maratu-interior-murales.jpg": 0,
  "maratu-axonometria-chaquira.jpg": 0,
  "motor-radial-render-mate.jpg": 0,
  "motor-radial-portada.jpg": 0,
  "motor-radial-despiece.jpg": 0,
  "motor-radial-vistas.jpg": ["Medidas en milímetros", "Dimensions in millimetres"],
  "motor-radial-seccion.jpg": 0,
  "kurandza-pabellones.jpg": 0,
  "kurandza-concepto.jpg": ["Concepto", "Concept"],
  "kurandza-llenos-vacios.jpg": ["En borgoña, las viviendas existentes; en crema, los pabellones", "Existing houses in burgundy; pavilions in cream"],
  "kurandza-clima.jpg": ["Promedio de 1991 a 2020", "1991–2020 average"],
  "kurandza-vientos.jpg": ["Promedio de 1980 a 2016", "1980–2016 average"],
  "kurandza-implantacion.jpg": ["Los círculos marcan los detalles de suelo", "Circles mark the paving details"],
  "kurandza-materiales-suelo.jpg": ["Detalles de suelo", "Paving details"],
  "kurandza-corte-m.jpg": 0,
  "kurandza-torre-corte.jpg": ["Torre de agua", "Water tower"],
  "kurandza-tanque-corte.jpg": ["Tanque de agua lluvia", "Rainwater tank"],
  "kurandza-trampa-grasas.jpg": ["Trampa de grasas", "Grease trap"],
  "kurandza-bano-seco.jpg": ["Baño seco de dos fosas", "Twin-vault dry toilet"],
  "kurandza-estufa-lena.jpg": ["Estufa de leña", "Wood-burning stove"],
  "kurandza-geotermia-corte.jpg": ["Sistema geotérmico", "Geothermal system"],
  "kurandza-aerogenerador-corte.jpg": ["Aerogenerador sin aspas. Tecnología de Vortex Bladeless", "Bladeless wind generator. Technology by Vortex Bladeless"],
  "kurandza-aerea-torre.jpg": 0,
  "kurandza-huerta.jpg": 0,
  "kurandza-torre.jpg": ["Torre inspirada en Warka Water, de Arturo Vittori, con modificaciones propias", "Tower inspired by Arturo Vittori’s Warka Water, adapted for this project"],
  "kurandza-puente.jpg": 0,
  "salon-comunal-portada.jpg": 0,
  "salon-comunal-sector.jpg": ["Base cartográfica: Google Maps", "Base map: Google Maps"],
  "salon-comunal-barrios.jpg": ["Base cartográfica: Google Maps", "Base map: Google Maps"],
  "salon-comunal-planta-baja-color.jpg": ["Nivel 0,00 m", "Level 0.00 m"],
  "salon-comunal-planta-alta-color.jpg": ["Nivel +2,50 m", "Level +2.50 m"],
  "salon-comunal-estructura.jpg": 0,
  "salon-comunal-corte-largo-color.jpg": ["Corte longitudinal", "Longitudinal section"],
  "salon-comunal-corte-transversal-color.jpg": ["Corte transversal", "Cross section"],
  "salon-comunal-corte-largo-render.jpg": 0,
  "salon-comunal-corte-transversal-render.jpg": 0,
  "salon-comunal-calle.jpg": 0,
  "pedrosillo-calle-3.jpg": 0,
  "pedrosillo-corte-detallado.jpg": 0,
  "pedrosillo-aerea-3.jpg": 0,
  "pedrosillo-primera-planta-vegetacion.jpg": ["Después: primera planta", "After: first floor"],
  "centro-acogida-exterior-3.jpg": 0,
  "centro-acogida-ubicacion.jpg": 0,
  "centro-acogida-planta-1-blanco.jpg": ["Primer nivel", "Ground floor"],
  "centro-acogida-planta-5-blanco.jpg": ["Quinto nivel", "Fifth level"],
  "centro-acogida-planta-cubierta-blanco.jpg": ["Cubierta", "Roof"],
  "centro-acogida-fachada-norte-hormigon-2.jpg": ["Fachada norte", "North elevation"],
  "centro-acogida-corte-a-sombra.jpg": ["Corte A-A’", "Section A-A’"],
  "centro-acogida-corte-d-sombra.jpg": ["Corte D-D’", "Section D-D’"],
  "centro-acogida-hidraulica-blanco.jpg": ["Red hidráulica, cuarto nivel", "Plumbing, fourth level"],
  "centro-acogida-electrica-blanco.jpg": ["Red eléctrica, cuarto nivel", "Electrical, fourth level"],
  "centro-acogida-corte-fachada-grano.jpg": 0,
  "centro-acogida-terrazas-4.jpg": 0,
  "centro-acogida-cubierta-5.jpg": 0,
  "centro-acogida-parque-5.jpg": 0,
  "centro-acogida-cafeteria.jpg": 0,
  "centro-acogida-sala-visitas-3.jpg": 0,
  "centro-acogida-interior-4.jpg": 0,
  "centro-acogida-comedor-2.jpg": 0,
  "san-cristobal-conjunto-2.jpg": 0,
  "san-cristobal-niveles-hd.jpg": ["Curvas de nivel, en metros", "Contour lines, in metres"],
  "san-cristobal-espacio-publico-hd.jpg": ["Espacio público", "Public space"],
  "san-cristobal-planta-materas.jpg": ["Planta tipo, niveles 2 y 4", "Typical plan, levels 2 and 4"],
  "san-cristobal-axonometria-doble-altura.jpg": 0,
  "san-cristobal-corte-fachada-concreto.jpg": 0,
  "san-cristobal-plaza-2.jpg": 0,
  "san-cristobal-apartamento-render.jpg": 0,
  "cubo-del-vino-portada.jpg": 0,
  "cubo-del-vino-planta-general-corte-recto-2.jpg": 0,
  "cubo-del-vino-corte-a-siluetas.jpg": ["Corte A-A’. Dibujo esquemático, con alturas y capas aproximadas", "Section A-A’. Schematic drawing, with approximate heights and layers"],
  "cubo-del-vino-sala-2.jpg": 0,
  "cubo-del-vino-alcoba-principal.jpg": 0,
  "cubo-del-vino-bano-principal.jpg": 0,
  "cocina-l-render-laton.jpg": 0,
  "cocina-l-axonometria-laton.jpg": ["Cocina en L", "L-shaped kitchen"],
  "cocina-lineal-planta-laton.jpg": ["Cocina lineal", "Linear kitchen"],
  "cocina-lineal-alzado-laton.jpg": 0,
  "cocina-lineal-corte-laton.jpg": 0,
  "cocina-lineal-modulos-laton.jpg": ["De 3 a 8 módulos", "3 to 8 modules"],
  "cocina-lineal-despiece-laton.jpg": 0,
  "cocina-lineal-torres-laton.jpg": ["Torre con nevera o con lavadora", "Tall unit with fridge or washing machine"],
  "cocina-torres-detalle-laton.jpg": 0,
  "cocina-l-planta-laton.jpg": ["Cocina en L", "L-shaped kitchen"],
  "cocina-l-corte-a-laton.jpg": 0,
  "cocina-l-corte-b-laton.jpg": 0,
  "cocina-l-despiece-laton.jpg": 0,
  "cocina-l-torres-laton.jpg": 0,
  "cocina-l-render-axonometrico-laton.jpg": 0
};

/* GRUPOS de la sección Proyectos, en el orden en que se muestran. Cada proyecto
   lleva group: "own", "practice", "master" o "degree". Un grupo sin proyectos
   visibles no aparece. El id sirve de enlace directo: tudominio.com/#carrera */
const GROUPS = [
  // La selección no usa group: lista los id de los proyectos en el orden en que se ven
  { key: "selection", id: "seleccion", projects: ["mobiliario", "centro-acogida", "cubo-del-vino", "maratu", "baserri"], es: ["Selección", ""], en: ["Selected work", ""] },
  { key: "own", id: "disenos-propios", es: ["Diseños propios", "Casas, interiores y mobiliario que diseño por mi cuenta."], en: ["Own designs", "Houses, interiors and furniture designed independently."] },
  { key: "practice", id: "practicas", es: ["Prácticas en LNG Arquitectos", "Proyectos de LNG Arquitectos, estudio de Salamanca, España. Durante mis prácticas hice el modelo BIM y parte de la redistribución."], en: ["Internship at LNG Arquitectos", "Projects by LNG Arquitectos, a practice based in Salamanca, Spain. As an intern I produced the BIM model and part of the spatial replanning."] },
  { key: "master", id: "master", es: ["Máster", "Máster en Representación y Diseño en Ingeniería y Arquitectura, universidades de Almería, Málaga y Córdoba."], en: ["Master’s degree", "Master’s in Representation and Design in Engineering and Architecture, universities of Almería, Málaga and Córdoba."] },
  { key: "degree", id: "carrera", es: ["Carrera universitaria", "Arquitectura en la Universidad Católica de Colombia, de quinto a décimo semestre."], en: ["Architecture degree", "Universidad Católica de Colombia, from fifth to tenth semester."] }
];

const PROJECTS = [
  {
    id: "baserri",
    drawing: "baserri-intervencion-explotada-ref.jpg",
    group: "master",
    context: { es: "Proyecto de máster en equipo, Máster en Representación y Diseño en Ingeniería y Arquitectura", en: "Master’s team project, Representation and Design in Engineering and Architecture" },
    year: "2026",
    title: { es: "Rehabilitación de un baserri", en: "Retrofit of a Basque Farmhouse" },
    type: { es: "Rehabilitación energética de patrimonio", en: "Energy retrofit of a heritage building" },
    place: { es: "Norte de España", en: "Northern Spain" },
    role: { es: "Modelo BIM, axonometrías y sistema modular interior", en: "BIM model, axonometric drawings and modular interior system" },
    team: { es: "Arquitecta Laura Camargo, con la colaboración de Pelayo Bolland Valbuena y Eva María Gómez Arévalo", en: "Architect Laura Camargo, in collaboration with Pelayo Bolland Valbuena and Eva María Gómez Arévalo" },
    summary: {
      es: "Rehabilitación de un caserío: se conservan los muros de piedra y se construye adentro una casa modular de madera.",
      en: "Retrofit of a farmhouse: the stone walls are kept and a modular timber house is built inside."
    },
    text: {
      es: ["El baserri es el caserío tradicional vasco. La propuesta restaura su fachada y mejora su envolvente según el estándar EnerPHit, la versión de Passivhaus para edificios existentes.", "El interior se ordena por el ken, la medida japonesa de unos 1,80 m. Los tatamis definen el suelo; los paneles correderos shoji, translúcidos, y fusuma, opacos, dividen los espacios.", "Los materiales japoneses se cambian por equivalentes españoles: corcho y esparto en los tatamis, papel de lino o cáñamo en los shoji, castaño o roble en la estructura y fieltro de lana de oveja como aislante. Las uniones kigumi, sin herrajes, y los rieles de madera permiten retirar los paneles sin herramientas.", "El estudio estima un ahorro del 75 al 80 % en el consumo total de energía."],
      en: ["The baserri is the traditional Basque farmhouse. The proposal restores its façade and upgrades its envelope to EnerPHit, the Passivhaus standard for existing buildings.", "The interior is set out on the ken, a Japanese measure of about 1.80 m. Tatami mats define the floor, while sliding panels divide the rooms: translucent shoji and opaque fusuma.", "Japanese materials are replaced by Spanish equivalents: cork and esparto grass in the tatami, linen or hemp paper in the shoji, chestnut or oak in the frame, and sheep’s wool felt as insulation. Kigumi joinery, free of metal fixings, and timber tracks allow the panels to be removed without tools.", "The study estimates a 75 to 80% reduction in total energy use."]
    },
    tools: ["Revit", "Illustrator"],
    images: [
      ["baserri-render.jpg", 1248, 832, "Render exterior del baserri restaurado", "Exterior render of the restored farmhouse"],
      "drawings",
      ["baserri-axonometria-color-ref.jpg", 2180, 1510, "Axonometría exterior", "Exterior axonometric view"],
      ["baserri-caja-madera.jpg", 2360, 1400, "Caja dentro de la caja: en borgoña, los muros existentes; en madera, la intervención", "Box within a box: existing walls in burgundy, the intervention in timber tones"],
      ["baserri-existente-explotada-ref.jpg", 2600, 3496, "Estado existente", "Existing building", "small"],
      ["baserri-intervencion-explotada-ref.jpg", 2600, 3496, "Con la intervención interior", "With the interior intervention", "small", "end"],
      ["baserri-corte-detallado.jpg", 2800, 1273, "Corte transversal: en rosa, los muros de piedra existentes; en madera, la estructura y la caja interior. Niveles en metros", "Cross section: existing stone walls in pink; timber frame and inner box in wood tones. Levels in metres"],
      ["baserri-shoji-riel-madera.jpg", 2480, 1430, "Panel shoji, translúcido, y sus capas. Medidas en milímetros", "Translucent shoji panel and its layers. Dimensions in millimetres", "small"],
      ["baserri-fusuma-despiece.jpg", 2480, 1430, "Panel fusuma, opaco, y sus capas. Medidas en milímetros", "Opaque fusuma panel and its layers. Dimensions in millimetres", "small", "end"],
      ["baserri-tatami-color.jpg", 2480, 1500, "Tatami con materiales españoles: esparto, corcho y bastidor de castaño o roble", "Tatami in Spanish materials: esparto, cork and a chestnut or oak frame", true],
      "renders",
      ["baserri-corte-render.jpg", 1479, 672, "Corte en perspectiva: los muros de piedra existentes y la casa de madera en el interior", "Sectional render: the existing stone walls and the timber house within"]
    ]
  },
  {
    id: "complejo-medellin",
    drawing: "complejo-medellin-implantacion.jpg",
    group: "master",
    context: { es: "Trabajo académico, asignatura Tecnología BIM en la Ingeniería y Arquitectura, Universidad de Córdoba", en: "Coursework, BIM Technology in Engineering and Architecture, University of Córdoba" },
    year: "2026",
    title: { es: "Complejo de usos múltiples en Medellín", en: "Mixed-Use Complex in Medellín" },
    type: { es: "Equipamiento institucional y cultural", en: "Civic and cultural facility" },
    place: { es: "Medellín, Colombia", en: "Medellín, Colombia" },
    role: { es: "Modelado BIM, documentación y visualización", en: "BIM modelling, documentation and visualisation" },
    summary: {
      es: "Un ejercicio de modelado BIM: dos volúmenes de cubiertas onduladas frente a un lago, unidos por una galería.",
      en: "A BIM modelling exercise: two volumes with undulating roofs facing a lake, linked by a gallery."
    },
    text: {
      es: ["Este proyecto no es un diseño enteramente mío: una parte responde a una directriz de la universidad.", "El volumen principal tiene 9 m de altura libre. El segundo tiene dos niveles, con unos 1.500 m² entre recepción, cafetería, salones y despachos. En total suman cerca de 1.970 m². Una rampa con pendiente del 8 % y un ascensor conectan los dos niveles.", "El modelo está georreferenciado en Medellín y las tablas de áreas salen de Revit."],
      en: ["This is not entirely my own design: part of it responds to a brief set by the university.", "The main volume has a clear height of 9 m. The second has two storeys, with around 1,500 m² of reception, café, classrooms and offices. Together they total close to 1,970 m². A ramp with an 8% gradient and a lift connect the two levels.", "The model is georeferenced in Medellín and the area schedules are generated in Revit."]
    },
    tools: ["Revit", "Illustrator"],
    images: [
      ["complejo-medellin-render.jpg", 1600, 800, "Fachada sur del volumen principal, con esquinas de vidrio curvo", "South façade of the main volume, with curved glass corners"],
      "drawings",
      ["complejo-medellin-implantacion.jpg", 2000, 2533, "Planta general: los dos volúmenes, el lago, los senderos y el parqueadero", "Site plan: the two volumes, the lake, the paths and the car park"],
      ["complejo-medellin-planta-1-completa.jpg", 3000, 2416, "Planta del primer nivel, con mobiliario, áreas y marcas de los cortes. En borgoña, los muros; en azul, los muros cortina", "Ground floor plan with furniture, room areas and section marks. Walls in burgundy, curtain walls in blue. Room names in Spanish"],
      ["complejo-medellin-planta-2-completa.jpg", 3000, 2416, "Planta del segundo nivel, con salones, despachos, áreas y el vacío sobre el acceso", "First floor plan, with classrooms, offices, room areas and the void above the entrance. Room names in Spanish"],
      ["complejo-medellin-corte-transversal-detalle.jpg", 3000, 957, "Corte A, transversal, por la escalera curva y el árbol central. Niveles en metros. Solución constructiva propuesta", "Section A, across the curved stair and the central tree. Levels in metres. Proposed construction"],
      ["complejo-medellin-corte-longitudinal-escalera.jpg", 3000, 702, "Corte B, longitudinal, por los salones y la galería que une los dos volúmenes. Solución constructiva propuesta", "Section B, lengthwise through the classrooms and the gallery linking both volumes. Proposed construction"],
      ["complejo-medellin-corte-principal-escalera.jpg", 3000, 587, "Corte C por el volumen principal, de 9 m de altura, y vista del segundo volumen. Solución constructiva propuesta", "Section C through the 9 m high main volume, with the second volume beyond. Proposed construction"],
      ["complejo-medellin-fachada-sur-escalera-ref.jpg", 3000, 508, "Fachada sur, con los tres pórticos de acceso y las esquinas de vidrio curvo", "South elevation, with three entrance portals and curved glass corners"],
      ["complejo-medellin-fachada-norte-escalera-ref.jpg", 3000, 558, "Fachada norte, con la cafetería en el primer nivel", "North elevation, with the ground-floor café"],
      "renders",
      ["complejo-medellin-render-norte.jpg", 1456, 735, "Fachada norte y zona de parqueaderos", "North façade and parking area"],
      ["complejo-medellin-render-escalera.jpg", 1600, 840, "La escalera curva rodea el árbol, bajo la claraboya", "The curved stair wraps around the tree, beneath the skylight"],
      ["complejo-medellin-render-arbol.jpg", 1478, 720, "El vacío central desde el segundo nivel", "The central void seen from the first floor"],
      ["complejo-medellin-render-rampa.jpg", 1421, 736, "Rampa peatonal y circulación del segundo nivel", "Pedestrian ramp and first-floor circulation"],
      ["complejo-medellin-render-salon.jpg", 1425, 736, "Fachada de vidrio y escalera de emergencia", "Double-height multipurpose hall and emergency stair"]
    ]
  },
 {
    id: "maratu",
    drawing: "maratu-axonometria-halo-ref.jpg",
    group: "degree",
    context: { es: "Proyecto académico de grado, décimo semestre, Universidad Católica de Colombia", en: "Academic graduation project, tenth semester, Universidad Católica de Colombia" },
    year: "2023",
    title: { es: "Centro de Artes Digitales Maratú", en: "Maratú Digital Arts Centre" },
    type: { es: "Equipamiento cultural", en: "Cultural facility" },
    place: { es: "Barrio Maratú, Engativá, Bogotá", en: "Maratú, Engativá, Bogotá" },
    role: { es: "Diseño arquitectónico, análisis urbano y visualización", en: "Architectural design, urban analysis and visualisation" },
    summary: {
      es: "Centro de arte y tecnología de tres niveles en un barrio residencial de Engativá, con vacíos que llevan luz al interior y una plaza pública.",
      en: "A three-storey centre for art and technology in a residential district of Engativá, with voids that bring in daylight and a public plaza."
    },
    text: {
      es: ["La orientación solar y los vientos definieron la implantación: el estudio de asoleación guía la eficiencia energética y el confort de los espacios. El conjunto enlaza equipamientos y lotes de oportunidad del sector.", "El centro une el arte digital con los saberes ancestrales de comunidades indígenas como la Kichwa, que tiene su cabildo de Bogotá en Engativá. La repetición de volúmenes en planta y fachada sigue los patrones de sus tejidos, y la cubierta y el mural interior retoman los rombos y los colores de la chaquira. Un segundo mural, con soles, espirales y formas escalonadas, acompaña el pasillo."],
      en: ["Solar orientation and prevailing winds determined the siting, with solar analysis informing both energy performance and occupant comfort. At the urban scale, the scheme connects existing community facilities with underused plots.", "The centre brings digital art together with the ancestral knowledge of Indigenous communities such as the Kichwa, whose Bogotá council is based in Engativá. The repetition of volumes in plan and façade follows the patterns of their weaving, while the roof and the interior mural reinterpret the diamonds and colours of their beadwork. A second mural of suns, spirals and stepped forms runs along the corridor."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["maratu-plaza-render.jpg", 1344, 756, "Render de la plaza y la fachada principal", "Exterior render: public plaza and principal façade"],
      "analysis",
      ["maratu-ubicacion-bogota-color.jpg", 1800, 1800, "Bogotá, localidad de Engativá", "Bogotá, Engativá district", "small"],
      ["maratu-ubicacion-engativa-color.jpg", 1800, 1800, "Engativá, sector de Boyacá Real", "Engativá, Boyacá Real area", "small"],
      ["maratu-ubicacion-barrio-color.jpg", 1800, 1800, "El barrio y el lote del proyecto", "The neighbourhood and the project site", "small"],
      { full: true, note: {
        es: ["Las visitas y las encuestas a residentes mostraron falta de espacios culturales y educativos, equipamientos deteriorados, y parques con poca iluminación y sensación de inseguridad.", "El proyecto responde con salas de exposición y talleres abiertos a artistas emergentes y comunidades indígenas, y con un espacio público para el juego, el ejercicio y el encuentro de todas las edades."],
        en: ["Site visits and residents’ surveys revealed a shortage of cultural and educational spaces, ageing facilities, and parks that are poorly lit and feel unsafe.", "The project responds with exhibition rooms and workshops open to emerging artists and Indigenous communities, and with a public realm for play, exercise and gathering at every age."]
      } },
      ["maratu-vias-color.jpg", 1800, 1800, "Vías principales y lote del proyecto", "Main roads and project site", "small"],
      ["maratu-llenos-color.jpg", 1800, 1800, "Llenos y vacíos", "Figure-ground plan", "small"],
      ["maratu-equipamientos-color.jpg", 1800, 1800, "Equipamientos, parques y lote del proyecto", "Community facilities, parks and project site", "small"],
      ["maratu-analisis-asoleacion-hd.jpg", 2600, 1963, "Análisis de asoleación y vientos", "Solar path and wind analysis"],
      ["maratu-analisis-usos-hd.jpg", 2600, 1963, "Análisis de usos del suelo en el barrio", "Neighbourhood land-use analysis"],
      "drawings",
      ["maratu-volumen-1-color.jpg", 1800, 1440, "1. Volumen inicial", "1. Initial volume", "small"],
      ["maratu-volumen-2-color.jpg", 1800, 1440, "2. Perforación del primer nivel", "2. Ground floor carved away", "small"],
      ["maratu-volumen-3-color.jpg", 1800, 1440, "3. Perforación y dilatación del segundo nivel", "3. First floor carved and extended", "small"],
      ["maratu-volumen-4-color.jpg", 1800, 1440, "4. Vacíos verticales y volumen final", "4. Vertical voids and final volume", "small"],
      ["maratu-volumetria-explotada-hd.jpg", 2600, 1963, "Volumetría explotada: los edificios y el espacio público que los une", "Exploded massing: the buildings and the public realm that connects them"],
      ["maratu-volumetria-final-hd.jpg", 2600, 1963, "Proyecto final implantado en el barrio", "Final scheme within its neighbourhood"],
      ["maratu-planta-losas-blancas.jpg", 2600, 1591, "Planta del primer nivel y espacio público", "Ground floor plan and public realm", true],
      ["maratu-nivel-1-hd-ref.jpg", 2380, 1800, "Axonometría del primer nivel, con los usos y los recorridos", "Axonometric view of the ground floor, showing uses and circulation", true],
      { key: [["#f5d9bb", "Talleres de creación y aprendizaje", "Creative and learning workshops"], ["#8fc7d5", "Sala de trabajo digital", "Digital workroom"], ["#e3b4c6", "Cafetería", "Café"], ["#f8e7d4", "Cocina", "Kitchen"], ["#e3b578", "Tienda y punto de información", "Shop and information point"], ["#c6e3eb", "Baños", "Washrooms"], ["#c2c5c3", "Cuartos técnicos", "Plant rooms"], ["#bab0da", "Vestidores", "Changing rooms"], ["#fbf0f4", "Circulación", "Circulation"]] },
      ["maratu-nivel-2-celosia-suave-ref.jpg", 2380, 1800, "Axonometría del segundo nivel, con los usos y los recorridos", "Axonometric view of the first floor, showing uses and circulation", true],
      { key: [["#f5d9bb", "Talleres de creación y aprendizaje", "Creative and learning workshops"], ["#b9c2a8", "Salas de exposición audiovisual", "Audiovisual exhibition rooms"], ["#e8c3d1", "Auditorios", "Auditoria"], ["#efc191", "Sala de exposición temporal", "Temporary exhibition room"], ["#c6e3eb", "Baños", "Washrooms"], ["#fbf0f4", "Circulación", "Circulation"]] },
      ["maratu-nivel-3-celosia-suave-ref.jpg", 2400, 1815, "Axonometría del tercer nivel, con los usos y los recorridos", "Axonometric view of the second floor, showing uses and circulation"],
      { key: [["#9dceda", "Restaurante comunitario", "Community restaurant"], ["#b9c2a8", "Salas de exposición audiovisual", "Audiovisual exhibition rooms"], ["#e8c3d1", "Auditorios", "Auditoria"], ["#bab0da", "Oficinas", "Offices"], ["#fbf0f4", "Circulación", "Circulation"]] },
      ["maratu-axonometria-halo-ref.jpg", 2600, 1608, "Axonometría con la cubierta inspirada en los tejidos de chaquira Kichwa, la celosía de madera y el espacio público", "Axonometric view showing the roof inspired by Kichwa beadwork, the timber screen and the public realm"],
      { full: true, note: {
        es: ["La estructura combina pórticos de concreto, muros estructurales y zapatas con pilotes. La fachada es una celosía de madera con vidrio que permite la ventilación cruzada."],
        en: ["The structure combines concrete frames, load-bearing walls and piled footings. The façade pairs a timber screen with glazing to allow cross-ventilation."]
      } },
      ["maratu-fachada-detalle-suave.jpg", 2600, 3553, "Corte de fachada con sus detalles: refuerzo de columna, uniones de madera, anclaje de la celosía, baranda de vidrio, viga, placa y muro", "Façade section and details: column reinforcement, timber joints, screen fixing, glass balustrade, beam, slab and wall"],
      "renders",
      ["maratu-esquina-render.jpg", 1280, 767, "Render desde la esquina, con la celosía vertical", "Exterior render: corner view with vertical screen façade", true],
      ["maratu-interior-murales.jpg", 2200, 1232, "Render interior: vacío central, luz cenital, mural inspirado en la chaquira Kichwa y mural de formas geométricas", "Interior render: central void, overhead daylighting, a mural inspired by Kichwa beadwork and a geometric mural"],
      ["maratu-axonometria-chaquira.jpg", 2286, 1660, "Axonometría del conjunto y su barrio, con la cubierta inspirada en los tejidos de chaquira Kichwa", "Axonometric view of the scheme and its neighbourhood, with a roof pattern inspired by Kichwa beadwork"]
    ]
  },
  {
    id: "motor-radial",
    drawing: "motor-radial-seccion.jpg",
    group: "master",
    context: { es: "Trabajo académico del máster MIRDIA, asignatura Diseño Asistido por Ordenador", en: "Coursework for the MIRDIA master’s degree, Computer-Aided Design module" },
    year: "2026",
    title: { es: "Motor radial de seis cilindros", en: "Six-Cylinder Radial Engine" },
    type: { es: "Diseño mecánico asistido por computador", en: "Computer-aided mechanical design" },
    role: { es: "Modelado 3D, ensamblaje y planos", en: "3D modelling, assembly and drawings" },
    summary: {
      es: "Un motor a escala reducida modelado pieza por pieza y armado en un solo ensamble, con 27 elementos distintos.",
      en: "A small-scale engine modelled part by part and brought together in a single assembly of 27 different components."
    },
    text: {
      es: ["El motor no es un diseño mío: lo modelé a partir de planos dados por el profesor de la asignatura.", "Cada pieza se modela por separado en Solid Edge y se une a las demás con relaciones de posición, junto con rodamientos, tornillos y pasadores normalizados.", "Las bielas miden 60 mm entre centros. Cada pistón, de 32 mm de diámetro, recorre 36 mm."],
      en: ["The engine is not my own design: I modelled it from plans supplied by the course tutor.", "Each part is modelled separately in Solid Edge and joined to the others with positional relationships, together with standard bearings, screws and pins.", "The connecting rods measure 60 mm between centres. Each 32 mm piston has a stroke of 36 mm."]
    },
    tools: ["Solid Edge", "Illustrator"],
    images: [
      ["motor-radial-render-mate.jpg", 1158, 864, "Render del motor armado, con acabados en metal y latón", "Render of the assembled engine, with metal and brass finishes"],
      "drawings",
      ["motor-radial-portada.jpg", 2400, 1791, "Vista del conjunto, con un color para cada grupo de piezas", "View of the whole assembly, with parts colour-coded by group"],
      ["motor-radial-despiece.jpg", 3000, 2017, "Despiece del ensamble, con sus 27 elementos numerados", "Exploded view of the assembly, with its 27 components numbered. Labels in Spanish"],
      ["motor-radial-vistas.jpg", 3000, 1210, "Alzado, perfil y planta. Medidas en milímetros", "Front, side and top views. Dimensions in millimetres"],
      ["motor-radial-seccion.jpg", 2400, 1719, "Corte por el eje de los cilindros. En borgoña, el cárter, los cilindros y las culatas cortados", "Section through the cylinder axes. Cut crankcase, cylinders and cylinder heads in burgundy. Labels in Spanish"],
      { video: ["motor-radial-movimiento.mp4", 600, 576, "Video sin sonido", "Silent video", "motor-radial-movimiento.jpg"] }
    ]
  },
  {
    id: "mercado-el-cacique",
    hidden: true, // guardado, no se muestra: faltan mejores renders. Borra esta línea para publicarlo
    group: "degree",
    context: { es: "Proyecto académico, noveno semestre, Universidad Católica de Colombia", en: "Academic project, ninth semester, Universidad Católica de Colombia" },
    year: "2023",
    title: { es: "Plaza de Mercado El Cacique", en: "El Cacique Market Hall" },
    type: { es: "Plaza de mercado y espacio público", en: "Market hall and public space" },
    place: { es: "Chía, Cundinamarca, Colombia", en: "Chía, Cundinamarca, Colombia" },
    role: { es: "Diseño arquitectónico, urbano y constructivo", en: "Architectural, urban and construction design" },
    summary: {
      es: "Un mercado circular que parte de las malocas indígenas y de la luna, símbolo de Chía.",
      en: "A circular market hall drawn from Indigenous malocas and from the moon, the emblem of Chía."
    },
    text: {
      es: ["La planta es un anillo. En el centro queda un jardín abierto; alrededor, las mesas y los módulos de comida, y hacia el borde, los puestos de venta y los servicios.", "La cubierta ondulada protege del viento y la lluvia. Se divide en paños que se levantan unos sobre otros, con una corona de vidrio que lleva luz al jardín.", "Los puestos se resuelven con módulos de madera para comida, verduras y granos. Un volumen anexo reúne servicios bajo una cubierta verde."],
      en: ["The plan is a ring. An open garden sits at its centre, surrounded by tables and food kiosks, with market stalls and services along the outer edge.", "The undulating roof shelters the hall from wind and rain. It is divided into overlapping sections around a glazed crown that brings daylight down to the garden.", "Timber modules house the food, vegetable and grain stalls. An adjoining volume accommodates services beneath a green roof."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["mercado-el-cacique-aerea.jpg", 1900, 1069, "Vista aérea: la cubierta circular, el jardín central y el volumen de servicios", "Aerial view: the circular roof, central garden and service volume"],
      "analysis",
      ["mercado-el-cacique-vias-color.jpg", 1500, 1470, "Vías principales de Chía", "Main roads in Chía", "small"],
      ["mercado-el-cacique-usos-color.jpg", 1500, 1470, "Usos y ocupación del suelo. Base: cartografía del POT de Chía", "Land use and occupation. Base map: Chía land-use plan", "small"],
      ["mercado-el-cacique-vegetacion-color.jpg", 1500, 1470, "Conexiones con la vegetación existente", "Links to existing green areas", "small", "end"],
      ["mercado-el-cacique-enfoque-color.jpg", 1500, 1470, "Vías por mejorar y puntos de interés urbano", "Streets to be improved and urban focal points", "small"],
      ["mercado-el-cacique-espacio-publico-color.jpg", 1500, 1470, "Primera propuesta de espacio público", "Initial public space proposal", "small"],
      ["mercado-el-cacique-malla-color.jpg", 1500, 1470, "Malla reguladora", "Regulating grid", "small"],
      "drawings",
      ["mercado-el-cacique-planta-nivel-1.jpg", 3200, 2500, "Planta del primer nivel y espacio público", "Ground floor plan and public realm", true],
      ["mercado-el-cacique-planta-cubiertas.jpg", 3200, 2500, "Planta de cubiertas: la plaza circular y la cubierta verde del volumen de servicios", "Roof plan: the circular hall and the green roof of the service volume", true],
      ["mercado-el-cacique-corte-jardin.jpg", 3400, 814, "Corte por el jardín central y la corona de vidrio", "Section through the central garden and the glazed crown", true],
      ["mercado-el-cacique-corte-servicios.jpg", 3400, 743, "Corte por el volumen de servicios, con su cubierta verde, y la plaza", "Section through the service volume, with its green roof, and the hall", true],
      ["mercado-el-cacique-corte-perspectiva-escala.jpg", 2800, 956, "Corte en perspectiva: la estructura ondulada, la corona de vidrio y el jardín", "Sectional perspective: the undulating structure, the glazed crown and the garden", true],
      ["mercado-el-cacique-axonometria-explotada.jpg", 3000, 1552, "Axonometría explotada: cubierta, estructura, columnas, cerramiento de vidrio y cimentación", "Exploded axonometric: roof, structure, columns, glazed enclosure and foundations", true],
      ["mercado-el-cacique-axonometria-estructura.jpg", 2800, 1729, "Axonometría de la estructura, con parte de la cubierta levantada", "Axonometric view of the structure with part of the roof lifted", true],
      ["mercado-el-cacique-cimentacion-color.jpg", 2400, 2400, "Planta de cimentación, con medidas en metros", "Foundation plan, dimensions in metres"],
      ["mercado-el-cacique-modulos-planos-color.jpg", 2500, 1284, "Módulos de venta: plantas y cortes", "Market stall modules: plans and sections", true],
      "renders",
      ["mercado-el-cacique-exterior.jpg", 1900, 1069, "Exterior: la cubierta ondulada sobre el cerramiento de vidrio", "Exterior: the undulating roof above the glazed enclosure"],
      ["mercado-el-cacique-jardin.jpg", 1900, 1069, "Jardín central bajo la corona de vidrio", "Central garden beneath the glazed crown"],
      ["mercado-el-cacique-modulos.jpg", 1900, 1069, "Módulos de comida y mesas", "Food kiosks and seating"],
      ["mercado-el-cacique-cubierta.jpg", 1900, 1069, "Estructura y sombras de la cubierta", "Roof structure and shadow pattern"],
      ["mercado-el-cacique-modulo-comida.jpg", 800, 600, "Módulo de comida", "Food module", "small"],
      ["mercado-el-cacique-modulo-verduras.jpg", 800, 600, "Módulo de verduras", "Vegetable module", "small"],
      ["mercado-el-cacique-modulo-granos.jpg", 800, 600, "Módulo de granos", "Grain module", "small"]
    ]
  },
  {
    id: "kurandza",
    drawing: "kurandza-corte-m.jpg",
    group: "degree",
    context: { es: "Proyecto académico, octavo semestre, Universidad Católica de Colombia", en: "Academic project, eighth semester, Universidad Católica de Colombia" },
    year: "2022",
    title: { es: "Centro de Aprendizaje Kurandza", en: "Kurandza Learning Centre" },
    type: { es: "Equipamiento educativo", en: "Educational facility" },
    place: { es: "Chivonguene, Gaza, Mozambique", en: "Chivonguene, Gaza, Mozambique" },
    role: { es: "Diseño arquitectónico, detalle constructivo y paisaje", en: "Architectural design, construction detailing and landscape design" },
    team: { es: "Arquitectas Laura Camargo, Luisa Toca y Suzanne Sanchez", en: "Architects Laura Camargo, Luisa Toca and Suzanne Sanchez" },
    summary: {
      es: "Un lugar para que niñas y mujeres de la comunidad completen sus estudios, organizado alrededor de un patio.",
      en: "A learning centre arranged around a central courtyard, conceived to enable girls and women in the community to complete their education."
    },
    text: {
      es: ["El centro atiende sobre todo a niñas de 6 a 19 años y también recibe a sus hijos pequeños. Los usos se reparten en pabellones, con límites claros entre lo común y lo privado.", "El proyecto incluye sistemas propios de agua, saneamiento, cocina y energía."],
      en: ["The centre primarily serves girls aged 6 to 19 and also cares for students’ young children. The programme is divided into pavilions, with clear limits between communal and private areas.", "The project includes its own water, sanitation, cooking and energy systems."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["kurandza-pabellones.jpg", 2200, 1239, "Pabellones de tierra con columnas inclinadas de madera", "Earthen pavilions with raking timber columns"],
      "analysis",
      ["kurandza-concepto.jpg", 1200, 900, "Concepto: un espacio central y, alrededor, los usos repartidos en pabellones", "Concept: a central space with the programme distributed around it in pavilions"],
      ["kurandza-llenos-vacios.jpg", 2400, 1581, "Llenos y vacíos: en borgoña, las viviendas existentes; en crema, los pabellones del centro", "Figure-ground plan: existing houses in burgundy, the centre’s pavilions in cream"],
      { full: true, note: {
        es: ["El terreno es plano, sin pendientes significativas."],
        en: ["The site is level, with no significant slopes."]
      } },
      ["kurandza-clima.jpg", 3579, 1660, "Temperatura y lluvia por mes, promedio 1991 a 2020. De octubre a marzo cae el 77 % de la lluvia del año", "Monthly temperature and rainfall, 1991–2020 average. 77% of annual rain falls between October and March"],
      ["kurandza-vientos.jpg", 3319, 1685, "Rosa de los vientos y velocidad media por mes, promedio 1980 a 2016. El color indica de dónde sopla el viento", "Wind rose and mean monthly speed, 1980–2016 average. Colours show where the wind blows from"],
      { table: {
        es: ["Épocas de lluvia en la provincia de Gaza, 2020 a 2022", ["Periodo", "Lluvia", "Qué pasó"], [["Enero a marzo de 2020", "Intensas", "Lluvias fuertes en la provincia, después de una sequía en el sur del país."], ["Octubre a diciembre de 2020", "Irregulares", "Cerca de lo normal en el sur. El río Limpopo superó el nivel de alerta en diciembre."], ["Enero a marzo de 2021", "Sobre lo normal", "Lluvias intensas y zonas inundadas en Chókwè y Guijá. El ciclón Guambe llegó el 19 de febrero."], ["Octubre a diciembre de 2021", "Bajo lo normal", "Déficit en la mayor parte de la provincia y un inicio de lluvias muy tardío, unos 40 días después de lo habitual."], ["Enero a marzo de 2022", "Bajo lo normal", "Déficit en la mayoría de los distritos. En marzo también faltó lluvia en Guijá."], ["Octubre a diciembre de 2022", "Bajo lo normal", "Las lluvias empezaron hacia finales de noviembre, con déficit en Gaza."]]],
        en: ["Rainy seasons in Gaza Province, 2020 to 2022", ["Period", "Rainfall", "What happened"], [["January to March 2020", "Heavy", "Heavy rain across the province, following drought in the south of the country."], ["October to December 2020", "Irregular", "Close to normal in the south. The Limpopo River rose above alert level in December."], ["January to March 2021", "Above normal", "Heavy rain, with flooded areas in Chókwè and Guijá. Cyclone Guambe made landfall on 19 February."], ["October to December 2021", "Below normal", "Rainfall deficit across most of the province and a very late start to the rains, about 40 days behind the usual date."], ["January to March 2022", "Below normal", "Deficit in most districts. Guijá was also short of rain in March."], ["October to December 2022", "Below normal", "The rains began towards the end of November, with a deficit in Gaza."]]]
      } },
      { full: true, note: {
        es: ["El proyecto recoge el agua entre octubre y marzo y la almacena para los meses secos.", "Fuentes: temperatura y lluvia de Chókwè, ERA5 de Copernicus, vía Weather and Climate. Viento de Chókwè, MERRA-2 de la NASA, vía Weather Spark. Épocas de lluvia: balances 2019 a 2023 del INGD y boletín de abril de 2022 del INAM, Mozambique."],
        en: ["The project collects water between October and March and stores it for the dry months.", "Sources: Chókwè temperature and rainfall, Copernicus ERA5, via Weather and Climate. Chókwè wind, NASA MERRA-2, via Weather Spark. Rainy seasons: INGD season reports 2019 to 2023 and INAM bulletin of April 2022, Mozambique."]
      } },
      "drawings",
      ["kurandza-implantacion.jpg", 2400, 1687, "Implantación entre la calle 221 y la calle 222, con el parque al frente. Los círculos marcan los detalles de suelo", "Site plan between Calle 221 and Calle 222, with the park opposite. Circles mark the paving details"],
      ["kurandza-materiales-suelo.jpg", 2400, 1665, "Detalles de suelo: texturas de andenes, calles, senderos y zonas verdes", "Paving details: textures for pavements, streets, paths and planted areas"],
      ["kurandza-corte-m.jpg", 2312, 1215, "Corte constructivo: cubierta de paja, columnas inclinadas, muros de tierra calados y cimentación", "Construction section: thatched roof, raking columns, perforated earth walls and foundations"],
      ["kurandza-torre-corte.jpg", 3712, 2024, "Corte de la torre: recolección de lluvia y niebla, filtrado y llave de agua potable", "Section through the tower: rain and fog collection, filtration and drinking-water tap"],
      ["kurandza-tanque-corte.jpg", 3500, 1600, "Tanque recolector de agua lluvia: corte del foso, el filtro, la bomba y el grifo", "Rainwater storage tank: section through the pit, filter, pump and tap"],
      ["kurandza-trampa-grasas.jpg", 3587, 1821, "Trampa de grasas del lavaplatos: el aceite flota, los lodos bajan y el agua sale por debajo de la grasa", "Grease trap for the sink: oil floats, sludge settles and water leaves from below the grease"],
      ["kurandza-bano-seco.jpg", 3587, 1111, "Baño seco de dos fosas: una se usa mientras en la otra se produce el compostaje", "Twin-vault dry toilet: one vault is in use while the other composts"],
      { full: true, note: {
        es: ["Cuando una fosa se llena, el inodoro pasa a la otra y la primera queda cerrada mientras se produce el compostaje."],
        en: ["When one vault is full, the toilet moves to the other and the first stays sealed while composting takes place."]
      } },
      ["kurandza-estufa-lena.jpg", 3540, 2098, "Estufa de leña con chimenea: corte de la cámara de combustión, la losa para ollas y la salida de humos", "Wood-burning stove with chimney: section through the combustion chamber, pot slab and flue"],
      { full: true, note: {
        es: ["La cámara de combustión es un codo cerámico. La ceniza se reutiliza como aislamiento para evitar la pérdida de calor."],
        en: ["The combustion chamber is a ceramic elbow. The ash is reused as insulation to prevent heat loss."]
      } },
      ["kurandza-geotermia-corte.jpg", 3432, 2515, "Sistema geotérmico, en corte y planta: captador enterrado, bomba de calor y acumulador de energía", "Geothermal system, section and plan: buried ground collector, heat pump and energy storage unit"],
      ["kurandza-aerogenerador-corte.jpg", 3720, 1856, "Energía eólica sin aspas: corte del generador, y geometría y oscilación del mástil. Tecnología de la empresa española Vortex Bladeless", "Bladeless wind power: section through the generator, with mast geometry and oscillation. Technology by the Spanish company Vortex Bladeless"],
      "renders",
      ["kurandza-aerea-torre.jpg", 1135, 896, "Vista aérea de la implantación, el parque y la torre de agua", "Aerial view of the siting, park and water tower"],
      ["kurandza-huerta.jpg", 2200, 1239, "Patio entre pabellones, con muros calados y huerta comunitaria", "Courtyard between pavilions, with perforated walls and a community garden"],
      ["kurandza-torre.jpg", 2200, 1238, "Torre de agua para la comunidad, inspirada en Warka Water, de Arturo Vittori, con modificaciones propias", "Community water tower, inspired by Arturo Vittori’s Warka Water and adapted for this project"],
      ["kurandza-puente.jpg", 2200, 1233, "Puente peatonal sobre el estanque, camino al centro", "Footbridge over the pond on the approach to the centre"]
    ]
  },
  {
    id: "salon-comunal",
    drawing: "salon-comunal-planta-alta-color.jpg",
    group: "degree",
    context: { es: "Proyecto académico sin construir, Universidad Católica de Colombia", en: "Unbuilt academic project, Universidad Católica de Colombia" },
    year: "2022",
    title: { es: "Salón Comunal VR Producciones", en: "VR Producciones Community Hall" },
    type: { es: "Equipamiento comunitario", en: "Community facility" },
    place: { es: "Barrio San Luis, Chapinero, Bogotá", en: "San Luis, Chapinero, Bogotá" },
    role: { es: "Diseño participativo, diseño arquitectónico, estructura en madera y presupuesto", en: "Participatory design, architectural design, timber structure and cost estimate" },
    team: { es: "Arquitectos Laura Camargo, Luisa Toca, Suzanne Sanchez, Juan Camilo Riaño, Sofia Cortés y Sebastian Urrea", en: "Architects Laura Camargo, Luisa Toca, Suzanne Sanchez, Juan Camilo Riaño, Sofia Cortés and Sebastian Urrea" },
    summary: {
      es: "Propuesta de un salón para bailes, asambleas, teatro y música, diseñado con la comunidad del barrio San Luis, en la vía a La Calera.",
      en: "A proposed hall for dance, assemblies, theatre and music, designed with the San Luis community on the road to La Calera."
    },
    text: {
      es: ["VR Producciones trabaja con niños, jóvenes y adultos del barrio, pero se reunía en la misma casa donde viven sus integrantes. El proyecto parte de una visita al lugar y de una encuesta a la comunidad.", "El diseño aprovecha el desnivel del lote: abajo quedan la cocina, los baños y la bodega, y arriba el salón con tarima. La estructura es de madera sobre dados de concreto, con cubierta inclinada, y el trabajo incluyó un presupuesto detallado de obra."],
      en: ["VR Producciones works with local children, young people and adults, yet had been meeting in its members’ own home. The project grew out of a site visit and a community survey.", "The design exploits the change in level across the site: kitchen, washrooms and storage sit below, with the hall and its stage above. A timber frame rests on concrete footings beneath a monopitch roof, and the work included a detailed construction cost estimate."]
    },
    tools: ["ArchiCAD", "Illustrator"],
    images: [
      ["salon-comunal-portada.jpg", 1152, 864, "Render exterior: el salón, el patio y el invernadero", "Exterior render: the hall, yard and greenhouse"],
      "analysis",
      { full: true, note: {
        es: ["San Luis lleva más de 40 años sin que sus predios sean legalizados. No tiene alcantarillado, sus calles no están pavimentadas y el transporte público es escaso.", "La comunidad no contaba con un lugar propio de reunión y sus espacios estaban deteriorados, pero sí tenía un lote para construirlo."],
        en: ["San Luis has gone more than 40 years without legal recognition of its plots. It has no sewerage system, its streets are unpaved and public transport is scarce.", "The community had no meeting place of its own and its existing spaces were in poor condition, but it did have a plot on which to build."]
      } },
      ["salon-comunal-sector.jpg", 1400, 834, "Sector de intervención, en la vía a La Calera. Base cartográfica: Google Maps", "Intervention area on the road to La Calera. Base map: Google Maps"],
      ["salon-comunal-barrios.jpg", 1376, 1032, "Barrios del sector. Base cartográfica: Google Maps", "Neighbourhoods in the area. Base map: Google Maps"],
      "drawings",
      ["salon-comunal-planta-baja-color.jpg", 1985, 1846, "Planta de servicios, nivel 0,00 m", "Service floor plan, level 0.00 m"],
      ["salon-comunal-planta-alta-color.jpg", 1849, 2271, "Planta del salón, nivel +2,50 m", "Hall floor plan, level +2.50 m"],
      ["salon-comunal-estructura.jpg", 680, 465, "Estructura de madera sobre dados de concreto", "Timber frame on concrete footings"],
      ["salon-comunal-corte-largo-color.jpg", 2400, 854, "Corte longitudinal técnico", "Longitudinal section, technical drawing"],
      ["salon-comunal-corte-transversal-color.jpg", 2400, 1106, "Corte transversal técnico, con niveles en metros", "Cross section, technical drawing with levels in metres"],
      ["salon-comunal-corte-largo-render.jpg", 1227, 427, "Corte longitudinal: la calle, el salón, la escalera y el invernadero", "Longitudinal section: street, hall, staircase and greenhouse", true],
      ["salon-comunal-corte-transversal-render.jpg", 1519, 672, "Corte transversal: el salón arriba y los baños, la cocina y el acceso al patio abajo", "Cross section: hall above, with washrooms, kitchen and yard access below", true],
      "renders",
      ["salon-comunal-calle.jpg", 1152, 864, "Render de la fachada hacia la calle", "Exterior render: street façade", true]
    ]
  },
  {
    id: "pedrosillo",
    drawing: "pedrosillo-corte-detallado.jpg",
    group: "practice",
    context: { es: "Prácticas en LNG Arquitectos", en: "Internship at LNG Arquitectos" },
    year: "2022",
    title: { es: "Diseño Interior Pedrosillo", en: "Pedrosillo House Refurbishment" },
    type: { es: "Reforma de vivienda", en: "Residential refurbishment" },
    place: { es: "Salamanca, España", en: "Salamanca, Spain" },
    author: { es: "LNG Arquitectos", en: "LNG Arquitectos" },
    role: { es: "Modelo BIM, modelado 3D y parte de la redistribución de espacios", en: "BIM model, 3D modelling and part of the spatial replanning" },
    summary: {
      es: "Redistribución de una casa de dos plantas, con la estructura original conservada.",
      en: "New layout for a two-storey house, with its original structure retained."
    },
    text: {
      es: ["La distribución original obligaba a cruzar zonas de servicio para llegar a los espacios comunes. La cocina y el comedor se reubican para ganar luz, ventilación y relación con el exterior, y los pasillos se reducen. Arriba, dormitorios y baño se redistribuyen en estancias más equilibradas.", "La fachada pasa de verde a crema. El color claro refleja más radiación solar y reduce la ganancia térmica."],
      en: ["The existing layout required occupants to pass through service areas to reach the communal rooms. The kitchen and dining area were relocated to improve daylight, natural ventilation and the connection with the outdoors, while circulation space was reduced. On the upper floor, the bedrooms and bathroom were reconfigured into better-proportioned rooms.", "The façade was changed from green to cream: the lighter finish has a higher solar reflectance and therefore reduces heat gain through the envelope."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["pedrosillo-calle-3.jpg", 1344, 756, "La casa reformada vista desde la esquina", "The refurbished house seen from the corner"],
      "drawings",
      ["pedrosillo-sur-inicial.jpg", 1901, 1049, "Antes: fachada sur", "Existing: south elevation", "pair"],
      ["pedrosillo-sur-propuesta-color.jpg", 1901, 1049, "Después: fachada sur", "Proposed: south elevation", "pair"],
      ["pedrosillo-este-inicial.jpg", 1000, 514, "Antes: fachada este", "Existing: east elevation"],
      ["pedrosillo-este-propuesta-color.jpg", 2400, 1233, "Después: fachada este", "Proposed: east elevation", "pair"],
      ["pedrosillo-oeste-inicial.jpg", 1000, 514, "Antes: fachada oeste", "Existing: west elevation"],
      ["pedrosillo-oeste-propuesta-color.jpg", 2400, 1233, "Después: fachada oeste", "Proposed: west elevation", "pair"],
      ["pedrosillo-planta-antes-color.jpg", 1985, 1950, "Antes: planta baja", "Existing: ground floor plan"],
      ["pedrosillo-planta-baja-vegetacion.jpg", 1701, 1701, "Después: planta baja", "Proposed: ground floor plan", "pair"],
      ["pedrosillo-primera-planta-vegetacion.jpg", 1701, 1701, "Primera planta propuesta, con medidas en metros", "Proposed first floor plan, dimensions in metres"],
      ["pedrosillo-corte-detallado.jpg", 2800, 1645, "Sección transversal", "Cross section"],
      "renders",
      ["pedrosillo-aerea-3.jpg", 1344, 756, "Vista aérea de la casa, el jardín y el muro bajo de ladrillo", "Aerial view of the house, garden and low brick wall", true]
    ]
  },
  {
    id: "ledesma",
    group: "practice",
    hidden: true, // guardado, no se muestra: borra esta línea para publicarlo
    context: { es: "Prácticas en LNG Arquitectos", en: "Internship at LNG Arquitectos" },
    year: "2022",
    title: { es: "Vivienda en Ledesma", en: "House in Ledesma" },
    type: { es: "Reforma de vivienda", en: "Residential refurbishment" },
    place: { es: "Ledesma, Salamanca, España", en: "Ledesma, Salamanca, Spain" },
    author: { es: "LNG Arquitectos", en: "LNG Arquitectos" },
    role: { es: "Modelo BIM, modelado 3D y parte de la redistribución de espacios", en: "BIM model, 3D modelling and part of the spatial replanning" },
    summary: {
      es: "Redistribución de una casa de muros gruesos: la zona social queda junto al jardín y la mayoría de las alcobas, arriba.",
      en: "New layout for a thick-walled house: the living areas are next to the garden and most of the bedrooms are upstairs."
    },
    text: {
      es: ["En la planta baja, la cocina con isla, el comedor y la sala comparten un solo espacio con salida al jardín. Hacia la calle quedan el acceso, la escalera y una alcoba con baño.", "Arriba, dos alcobas miran al jardín y comparten un baño. La tercera, de dos camas, da a la calle y tiene baño propio.", "El proyecto pertenece a LNG Arquitectos. Durante mis prácticas hice el modelo BIM y parte de la redistribución de espacios; mi trabajo llegó hasta el diseño y el modelado 3D."],
      en: ["On the ground floor, an island kitchen, dining area and living room share a single space that opens onto the garden. The entrance, staircase and an en-suite bedroom sit on the street side.", "Upstairs, two bedrooms overlook the garden and share a bathroom. The third, a twin room facing the street, has its own.", "The project belongs to LNG Arquitectos. During my internship I produced the BIM model and part of the spatial replanning; my involvement was limited to design and 3D modelling."]
    },
    tools: ["ArchiCAD", "Illustrator"],
    images: [
      ["ledesma-planta-baja-ref.jpg", 3520, 2059, "Planta baja: zona social abierta al jardín", "Ground floor plan: living areas opening onto the garden"],
      "drawings",
      ["ledesma-planta-alta-ref.jpg", 3520, 2059, "Planta de alcobas", "Bedroom floor plan"]
    ]
  },
  {
    id: "centro-acogida",
    drawing: "centro-acogida-corte-a-sombra.jpg",
    group: "degree",
    context: { es: "Proyecto académico individual, sexto semestre, Universidad Católica de Colombia", en: "Individual academic project, sixth semester, Universidad Católica de Colombia" },
    year: "2021",
    title: { es: "Centro de Acogida en Chapinero", en: "Chapinero Refuge and Community Centre" },
    type: { es: "Acogida y encuentro comunitario", en: "Refuge and community facility" },
    place: { es: "Bogotá, Colombia", en: "Bogotá, Colombia" },
    role: { es: "Diseño arquitectónico, detalle constructivo y redes", en: "Architectural design, construction detailing and building services" },
    summary: {
      es: "Un lugar de acogida para mujeres, niñas y niños afectados por la violencia de género, abierto también a la comunidad.",
      en: "A place of refuge for women and children affected by gender-based violence, also open to the community."
    },
    text: {
      es: ["Las personas acogidas viven aquí con sus hijas e hijos y participan en actividades con la comunidad.", "El primer nivel es el más público: un jardín infantil con patio propio, la cafetería con su terraza y el recibidor, entre dos franjas de jardín. En los pisos superiores, los apartamentos se conectan por un recibidor común que sirve de sala de visitas. El cuarto nivel suma un gimnasio y el quinto, coworking, salón de juegos y un gran balcón.", "La cubierta es una terraza con zona de BBQ, mesas y jardín.", "La estructura es metálica, con entrepisos aligerados, muro cortina de vidrio y un sótano de parqueaderos sobre pilotes."],
      en: ["Residents live here with their children and take part in activities with the community.", "The ground floor is the most public level, with a nursery and its own play yard, a café with a terrace, and the entrance lobby, all set between two garden strips. On the upper floors, apartments are linked by a shared entrance hall that doubles as a visitors’ lounge. The fourth level adds a gym; the fifth, a co-working space, games room and large balcony.", "The roof is a terrace with a barbecue area, tables and planting.", "The structure is steel-framed, with lightweight floor slabs, a glazed curtain wall and a basement car park on piled foundations."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["centro-acogida-exterior-3.jpg", 1344, 757, "El centro visto desde el parque", "The centre seen from the park"],
      "analysis",
      ["centro-acogida-ubicacion.jpg", 3244, 2433, "Ubicación del Centro de Acogida en la carrera 13 Bis, entre las calles 43 y 44, frente al parque", "Location of the Centre on Carrera 13 Bis, between Calle 43 and Calle 44, facing the park"],
      "drawings",
      ["centro-acogida-planta-1-blanco.jpg", 1269, 1564, "Primer nivel: jardín infantil, cafetería y recibidor", "Ground floor: nursery, café and entrance lobby", "small"],
      ["centro-acogida-planta-5-blanco.jpg", 1269, 1564, "Quinto nivel: apartamento, coworking, salón de juegos y balcón", "Fifth level: apartment, co-working space, games room and balcony", "small"],
      ["centro-acogida-planta-cubierta-blanco.jpg", 1500, 1848, "Cubierta: terraza transitable con zona de BBQ y jardín", "Roof level: terrace with barbecue area and planting", "small", "end"],
      ["centro-acogida-fachada-norte-hormigon-2.jpg", 1900, 1911, "Fachada norte, hacia el patio del jardín infantil", "North elevation, facing the nursery courtyard", "small"],
      ["centro-acogida-fachada-sur-hormigon-2.jpg", 1900, 1945, "Fachada sur", "South elevation", "small", "end"],
      ["centro-acogida-fachada-oriental-hormigon-2.jpg", 1900, 1420, "Fachada oriental", "East elevation", "small"],
      ["centro-acogida-fachada-occidental-hormigon-2.jpg", 1900, 1575, "Fachada occidental", "West elevation", "small", "end"],
      ["centro-acogida-corte-a-sombra.jpg", 1900, 1861, "Corte A-A’, con niveles en metros", "Section A-A’, levels in metres", "small"],
      ["centro-acogida-corte-d-sombra.jpg", 1900, 1928, "Corte D-D’ por el ascensor", "Section D-D’ through the lift", "small", "end"],
      ["centro-acogida-hidraulica-blanco.jpg", 1500, 1575, "Red hidráulica del cuarto nivel", "Water supply layout, fourth level", "small"],
      ["centro-acogida-electrica-blanco.jpg", 1500, 1575, "Red eléctrica del cuarto nivel", "Electrical layout, fourth level", "small", "end"],
      ["centro-acogida-corte-fachada-grano.jpg", 1900, 2835, "Cortes de fachada: entrepisos, muro cortina, materas de los balcones, rampa bajo los balcones y cimentación", "Façade sections: floor slabs, curtain wall, balcony planters, ramp beneath the balconies and foundations"],
      "renders",
      ["centro-acogida-terrazas-4.jpg", 1344, 756, "Balcón del quinto nivel y terraza", "Fifth-level balcony and roof terrace", true],
      ["centro-acogida-cubierta-5.jpg", 1900, 1254, "Terraza con jardín", "Roof terrace and garden"],
      ["centro-acogida-parque-5.jpg", 1344, 756, "Plazoleta del parque, con cancha de caucho para los niños", "Park plaza with a rubber-surfaced play court", true],
      ["centro-acogida-cafeteria.jpg", 1900, 1056, "Terraza de la cafetería, en el primer nivel", "Café terrace on the ground floor"],
      ["centro-acogida-sala-visitas-3.jpg", 1344, 756, "Sala de visitas y recibidor que conecta los apartamentos, con salida al balcón", "Visitors’ lounge and entrance hall linking the apartments, opening onto the balcony", true],
      ["centro-acogida-interior-4.jpg", 1344, 756, "Sala de un apartamento", "Living area of an apartment", true],
      ["centro-acogida-comedor-2.jpg", 1315, 736, "Comedor y sala de un apartamento", "Dining and living area of an apartment", true]
    ]
  },
  {
    id: "san-cristobal",
    drawing: "san-cristobal-axonometria-doble-altura.jpg",
    group: "degree",
    context: { es: "Proyecto académico, quinto semestre, Universidad Católica de Colombia", en: "Academic project, fifth semester, Universidad Católica de Colombia" },
    year: "2021",
    title: { es: "Vivienda San Cristóbal I y II", en: "San Cristóbal Housing I & II" },
    type: { es: "Vivienda colectiva", en: "Collective housing" },
    place: { es: "San Cristóbal, Bogotá", en: "San Cristóbal, Bogotá" },
    role: { es: "Diseño arquitectónico y urbano, detalle constructivo y visualización", en: "Architectural and urban design, construction detailing and visualisation" },
    team: { es: "Arquitectas Laura Camargo y Luisa Toca", en: "Architects Laura Camargo and Luisa Toca" },
    summary: {
      es: "Apartamentos de varias tipologías, comercio y espacio público frente a la ronda del río Fucha.",
      en: "A mixed-use housing scheme combining a range of apartment types, retail units and public space alongside the Fucha River corridor."
    },
    text: {
      es: ["El proyecto responde a la pendiente del terreno y a la falta de vegetación del sector.", "Las tipologías van del apartamento para una persona al de familia, algunas en dos niveles."],
      en: ["The project responds to a sloping site and a marked lack of vegetation in the area.", "Dwellings range from single-occupancy units to family apartments, including a number of duplexes."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["san-cristobal-conjunto-2.jpg", 2576, 1438, "Vista general del conjunto, con cubiertas y balcones verdes", "General view of the scheme, with planted roofs and balconies"],
      "analysis",
      ["san-cristobal-ocupacion-hd.jpg", 1800, 1560, "Área de ocupación: 6.200 m²", "Site area: 6,200 m²", "small"],
      ["san-cristobal-alturas-hd.jpg", 1800, 1560, "Alturas, de 1 a 4 pisos", "Building heights, 1 to 4 storeys", "small"],
      ["san-cristobal-estratos-hd.jpg", 1800, 1560, "Estratos 2 y 3", "Socioeconomic strata 2 and 3", "small"],
      ["san-cristobal-niveles-hd.jpg", 1800, 1560, "Curvas de nivel, 2604 a 2607 m", "Contour lines, 2,604 to 2,607 m", "small"],
      { swot: { es: [
        ["Ambiental", "Contaminación del río Fucha, pendiente pronunciada y nivel freático elevado.", "Cercanía a los cerros orientales y luz solar durante todo el año.", "Conexión con el río Fucha y vista a los cerros.", "Épocas de lluvia y sequía, y amenaza sísmica."],
        ["Movilidad", "Tráfico vehicular alto, y contaminación auditiva y visual.", "Vías principales amplias y transporte masivo cercano.", "Recorridos peatonales hacia los cerros y uso de la bicicleta.", "Vías con pendiente pronunciada y huecos."],
        ["Función y servicios", "Calles angostas, suciedad y falta de mobiliario urbano.", "Comercio variado, flujo constante de personas y lugares históricos cercanos.", "Aprovechar el comercio y la mezcla de usos para integrar a la comunidad.", "Deterioro del espacio público e inseguridad."],
        ["Patrimonio", "Ausencia de entidades de control del distrito.", "Monumentos fundacionales y conexión con centros culturales y universidades.", "Revitalizar con conservación y participación, y mejorar la vivienda multifamiliar.", "Deterioro de la arquitectura patrimonial y pérdida de la memoria del lugar."]
      ], en: [
        ["Environment", "Pollution of the Fucha River, a steep gradient and a high water table.", "Proximity to the Eastern Hills and sunlight throughout the year.", "Connection with the Fucha River and views of the hills.", "Rainy and dry seasons, and seismic risk."],
        ["Mobility", "Heavy traffic, with noise and visual pollution.", "Wide main roads and nearby mass transit.", "Pedestrian routes towards the hills and greater use of bicycles.", "Steep gradients and potholed roads."],
        ["Use and services", "Narrow streets, litter and a lack of street furniture.", "Varied retail, constant footfall and historic sites nearby.", "Building on existing retail and mixed uses to bring the community together.", "Deteriorating public space and lack of safety."],
        ["Heritage", "Limited oversight by city authorities.", "Founding-era monuments and links with cultural centres and universities.", "Renewal through conservation and participation, and better multi-family housing.", "Decay of heritage architecture and loss of local memory."]
      ] } },
      ["san-cristobal-espacio-publico-hd.jpg", 1800, 1800, "Esquema del espacio público: zonas duras y blandas", "Public space diagram: hard and soft landscaping", "pair"],
      "drawings",
      { full: true, note: {
        es: ["El proyecto combina dos tipologías, el bloque y el patio. El primer nivel, de doble altura (6 m), reúne el lobby, el comercio, el coworking y el área infantil. Encima hay cuatro niveles de apartamentos, de 3 m de altura cada uno, y una cubierta con zonas verdes y de juego."],
        en: ["The project combines two typologies, the slab block and the courtyard. The double-height ground floor (6 m) holds the lobby, retail, co-working space and children’s area. Above are four storeys of apartments, each 3 m high, and a rooftop with planted and play areas."]
      } },
      ["san-cristobal-planta-materas.jpg", 3200, 1691, "Planta tipo, niveles 2 y 4, con jardineras en los balcones", "Typical plan, levels 2 and 4, with planters on the balconies"],
      ["san-cristobal-axonometria-doble-altura.jpg", 3400, 2487, "Axonometría general, con el sótano de parqueaderos en corte", "General axonometric view, with the basement car park in section"],
      { full: true, note: {
        es: ["La estructura es metálica, con columnas en H y placas de metaldeck sobre un sótano de parqueaderos. La fachada combina ladrillo prensado y barandas de vidrio."],
        en: ["The structure is steel, with H-section columns and composite metal-deck slabs above a basement car park. The façade combines pressed brick with glass balustrades."]
      } },
      ["san-cristobal-corte-fachada-concreto.jpg", 3848, 4004, "Corte de fachada: cubierta verde con paneles de vidrio templado, jardineras, placas de metaldeck, estructura metálica y cimentación", "Façade section: green roof with tempered-glass panels, planters, composite metal-deck slabs, steel structure and foundations"],
      "renders",
      ["san-cristobal-plaza-2.jpg", 2576, 1438, "Plaza central con fuente y comercio en el primer nivel", "Central plaza with fountain and ground-floor retail"],
      ["san-cristobal-apartamento-render.jpg", 1471, 704, "Interior de un apartamento en dos niveles: sala, comedor y escalera", "Duplex apartment interior: living area, dining area and stair"]
    ]
  },
  {
    id: "cubo-del-vino",
    drawing: "cubo-del-vino-corte-a-siluetas.jpg",
    group: "practice",
    context: { es: "Prácticas en LNG Arquitectos", en: "Internship at LNG Arquitectos" },
    year: "2022",
    title: { es: "Vivienda en Cubo de Tierra del Vino", en: "House in Cubo de Tierra del Vino" },
    type: { es: "Ampliación y reforma de vivienda", en: "House extension and refurbishment" },
    place: { es: "El Cubo de Tierra del Vino, Zamora, España", en: "El Cubo de Tierra del Vino, Zamora, Spain" },
    author: { es: "LNG Arquitectos", en: "LNG Arquitectos" },
    role: { es: "Modelo BIM, modelado 3D, recorrido virtual y parte de la redistribución de espacios", en: "BIM model, 3D modelling, virtual walkthrough and part of the spatial replanning" },
    summary: {
      es: "Ampliación de una casa de un solo nivel hasta el límite del lote, con sala, comedor y cocina frente a la piscina.",
      en: "A single-storey house is extended to the plot boundary, bringing living, dining and kitchen together beside the pool."
    },
    text: {
      es: ["Se entra por un patio con jardín, y un corredor exterior conduce hasta la zona social. Las cuatro alcobas se reparten a ambos lados."],
      en: ["The entrance is through a planted courtyard, where an outdoor path leads to the living areas. The four bedrooms are arranged on either side."]
    },
    tools: ["ArchiCAD", "Twinmotion", "Illustrator"],
    images: [
      ["cubo-del-vino-portada.jpg", 1280, 720, "La sala, abierta al patio de la piscina", "The living room, opening onto the pool courtyard"],
      "drawings",
      ["cubo-del-vino-planta-general-corte-recto-2.jpg", 2083, 2971, "Planta general, redibujada a partir del modelo 3D", "Floor plan, redrawn from the 3D model", true],
      ["cubo-del-vino-corte-a-siluetas.jpg", 2252, 1165, "Corte A-A’ por la piscina, las dos alcobas y el acceso, mirando hacia la huerta: cubierta inclinada de lámina de UPVC termoacústica con cielo falso, y muros y zapatas de hormigón armado. Dibujo esquemático, con alturas y capas constructivas aproximadas", "Section A-A’ through the pool, both bedrooms and the entrance path, looking towards the vegetable garden: pitched thermoacoustic UPVC sheet roof above a suspended ceiling, with reinforced concrete walls and footings. Schematic drawing; heights and construction layers are approximate"],
      "renders",
      { video: ["cubo-del-vino-recorrido.mp4", 1280, 720, "Video sin sonido", "Silent video", "cubo-del-vino-recorrido.jpg"] },
      ["cubo-del-vino-sala-2.jpg", 1344, 756, "Sala, comedor y cocina en isla en un solo espacio", "Living room, dining area and island kitchen in a single space", true],
      ["cubo-del-vino-alcoba-principal.jpg", 1344, 758, "Alcoba principal, frente a la piscina", "Main bedroom, overlooking the pool", true],
      ["cubo-del-vino-bano-principal.jpg", 1317, 736, "Baño principal, con bañera exenta y mueble de madera", "Main bathroom, with a freestanding bath and timber joinery", true]
    ]
  },
  {
    id: "aldeadavila",
    hidden: true, // guardado, no se muestra: borra esta línea para publicarlo
    group: "practice",
    context: { es: "Prácticas en LNG Arquitectos", en: "Internship at LNG Arquitectos" },
    year: "2022",
    title: { es: "Vivienda en Aldeadávila", en: "House in Aldeadávila" },
    type: { es: "Vivienda unifamiliar aislada", en: "Detached house" },
    place: { es: "Aldeadávila, Salamanca, España", en: "Aldeadávila, Salamanca, Spain" },
    author: { es: "LNG Arquitectos", en: "LNG Arquitectos" },
    role: { es: "Modelo BIM, modelado 3D y parte de la distribución de espacios", en: "BIM model, 3D modelling and part of the spatial planning" },
    summary: {
      es: "Una casa de un solo nivel, estudiada en dos distribuciones: una en L y otra en T.",
      en: "A single-storey house explored through two layouts: one L-shaped, one T-shaped."
    },
    text: {
      es: ["Las dos propuestas separan la zona social de las alcobas y abren la sala hacia el jardín. En la primera, los cuartos forman un ala en L; en la segunda, cruzan el volumen principal en T.", "Un porche prolonga la sala hacia el exterior y una cubierta de teja de poca pendiente une los dos volúmenes.", "El proyecto pertenece a LNG Arquitectos. Durante mis prácticas hice el modelo BIM y parte de la distribución de espacios; mi trabajo llegó hasta el diseño y el modelado 3D."],
      en: ["Both options separate the living areas from the bedrooms and open the living room onto the garden. In the first, the bedrooms form an L-shaped wing; in the second, they cross the main volume in a T.", "A porch extends the living room outdoors, and a low-pitched tiled roof brings the two volumes together.", "The project belongs to LNG Arquitectos. During my internship I produced the BIM model and part of the spatial planning; my involvement was limited to design and 3D modelling."]
    },
    tools: ["ArchiCAD", "Illustrator"],
    images: [
      ["aldeadavila-exterior.jpg", 800, 540, "Modelo 3D de la propuesta en T", "3D model of the T-shaped option"],
      "drawings",
      ["aldeadavila-planta-l-ref.jpg", 2240, 2042, "Primera propuesta: planta en L", "First option: L-shaped plan", "pair"],
      ["aldeadavila-planta-t-ref.jpg", 2240, 1597, "Segunda propuesta: planta en T", "Second option: T-shaped plan", "pair"],
      ["aldeadavila-fachada-1-ref.jpg", 3800, 950, "Fachada hacia el jardín, propuesta en T", "Garden elevation, T-shaped option", true],
      ["aldeadavila-fachada-2-ref.jpg", 3800, 884, "Fachada de acceso, propuesta en T", "Entrance elevation, T-shaped option", true],
      ["aldeadavila-corte-1-ref.jpg", 3800, 982, "Corte longitudinal", "Longitudinal section", true],
      ["aldeadavila-corte-2-ref.jpg", 3796, 1148, "Corte transversal por la sala", "Cross section through the living room", true],
      "renders",
      ["aldeadavila-interior.jpg", 700, 500, "Distribución interior de la propuesta en T", "Interior layout of the T-shaped option", true]
    ]
  },
  {
    id: "casa-eclectica",
    group: "own",
    progress: true,
    context: { es: "Proyecto propio", en: "Independent project" },
    year: "2026",
    title: { es: "Casa ecléctica", en: "Eclectic house" },
    type: { es: "Vivienda unifamiliar", en: "Single-family dwelling" },
    place: { es: "Medellín, Colombia", en: "Medellín, Colombia" },
    role: { es: "Diseño y modelado BIM", en: "Design and BIM modelling" },
    summary: {
      es: "Una casa de dos pisos con mobiliario diseñado en la misma estética ecléctica.",
      en: "A two-storey dwelling whose architecture and furniture share a single eclectic design language."
    },
    text: {
      es: ["La distribución amplía los espacios de uso diario para que la casa sea cómoda. El segundo piso reúne las alcobas alrededor de un baño compartido."],
      en: ["The layout gives generous proportions to the principal living spaces. On the upper floor, the bedrooms are arranged around a shared bathroom."]
    },
    tools: ["Revit", "Illustrator"],
    images: [
      ["casa-eclectica-1.jpg", 1600, 1067, "Render principal", "Main render"],
      ["casa-eclectica-2.jpg", 1600, 1067, "Fachada", "Façade"],
      ["casa-eclectica-3.jpg", 1600, 1067, "Interior", "Interior"]
    ]
  },
  {
    id: "mobiliario",
    drawing: "cocina-l-axonometria-laton.jpg",
    group: "own",
    context: { es: "Proyecto propio", en: "Independent project" },
    year: "2026",
    title: { es: "Mobiliario paramétrico", en: "Parametric furniture" },
    type: { es: "Colección de LVCT Studio", en: "LVCT Studio collection" },
    place: { es: "Bogotá, Colombia", en: "Bogotá, Colombia" },
    role: { es: "Diseño de mobiliario y modelado paramétrico", en: "Furniture design and parametric modelling" },
    summary: {
      es: "Cocinas modulares de estilo mid-century, en línea o en L.",
      en: "Mid-century style modular kitchens, in linear and L-shaped configurations."
    },
    text: {
      es: ["Cada pieza es una familia paramétrica que se ajusta a las medidas del espacio.", "Las cocinas se arman con módulos de 60 cm, de tres a ocho por brazo, y se puede añadir una torre con nevera o con lavadora. Los muebles y las banquetas son de nogal con tiradores de latón, el mesón es de travertino, y la isla y el salpicadero llevan mosaico de 5 × 5 cm."],
      en: ["Each piece is a parametric family that adapts to the dimensions of the space.", "The kitchens are assembled from 60 cm modules, three to eight per run, and a tall unit with a fridge or a washing machine can be added. The units and stools are walnut with brass handles, the countertop is travertine, and the island and splashback are clad in 5 × 5 cm mosaic."]
    },
    tools: ["Revit", "Solid Edge", "Illustrator"],
    images: [
      ["cocina-l-render-laton.jpg", 1344, 756, "Cocina en L con torre de nevera", "L-shaped kitchen with fridge tower"],
      "drawings",
      ["cocina-l-axonometria-laton.jpg", 3001, 2000, "Cocina en L: axonometría", "L-shaped kitchen: axonometric view", true],
      ["cocina-lineal-planta-laton.jpg", 2999, 2554, "Cocina lineal: planta. Muros y piso de contexto", "Linear kitchen: plan. Walls and floor shown for context", true],
      ["cocina-lineal-alzado-laton.jpg", 3001, 1854, "Cocina lineal: alzado", "Linear kitchen: elevation", true],
      ["cocina-lineal-corte-laton.jpg", 3001, 2504, "Cocina lineal: corte por el fregadero", "Linear kitchen: section through the sink", true],
      ["cocina-lineal-modulos-laton.jpg", 3000, 2780, "Esquema del sistema: de 3 a 8 módulos de 60 cm", "System diagram: from 3 to 8 modules of 60 cm", true],
      ["cocina-lineal-despiece-laton.jpg", 3001, 2766, "Cocina lineal: despiece", "Linear kitchen: exploded view", true],
      ["cocina-lineal-torres-laton.jpg", 3000, 3352, "Cocina lineal: opciones de torre con nevera o con lavadora", "Linear kitchen: tall unit options with fridge or washing machine", true],
      ["cocina-torres-detalle-laton.jpg", 3000, 1822, "Detalle de las torres: alzado, interior y corte", "Tall unit details: elevation, interior and section", true],
      ["cocina-l-planta-laton.jpg", 3000, 2715, "Cocina en L: planta. Muros y piso de contexto", "L-shaped kitchen: plan. Walls and floor shown for context", true],
      ["cocina-l-corte-a-laton.jpg", 3001, 1967, "Cocina en L: corte A, brazo principal", "L-shaped kitchen: section A, main run", true],
      ["cocina-l-corte-b-laton.jpg", 2999, 1904, "Cocina en L: corte B, brazo secundario", "L-shaped kitchen: section B, secondary run", true],
      ["cocina-l-despiece-laton.jpg", 3000, 2535, "Cocina en L: despiece", "L-shaped kitchen: exploded view", true],
      ["cocina-l-torres-laton.jpg", 3000, 1152, "Cocina en L: opciones de torre con nevera o con lavadora", "L-shaped kitchen: tall unit options with fridge or washing machine", true],
      "renders",
      ["cocina-l-render-axonometrico-laton.jpg", 1344, 756, "Cocina en L: vista general", "L-shaped kitchen: overall view", true]
    ]
  },
  {
    id: "cafeteria",
    group: "own",
    progress: true,
    context: { es: "Proyecto propio", en: "Independent project" },
    year: "2026",
    title: { es: "Cafetería mid-century", en: "Mid-century café" },
    type: { es: "Interior comercial", en: "Hospitality interior" },
    place: { es: "", en: "" },
    role: { es: "Diseño y modelado BIM", en: "Design and BIM modelling" },
    summary: {
      es: "Una cafetería de esquina con barra en L, reservados y una tarima elevada.",
      en: "A corner café organised around an L-shaped bar, with booth seating and a raised platform."
    },
    text: {
      es: ["El mobiliario se diseña a medida como familias de Revit: reservados, mesas, sillas, barra y vitrina para copas."],
      en: ["All joinery and loose furniture is purpose-designed and modelled as Revit families, including the booths, tables, chairs, bar counter and glassware display cabinet."]
    },
    tools: ["Revit", "Illustrator"],
    images: [
      ["cafeteria-1.jpg", 1600, 1067, "Render principal", "Main render"],
      ["cafeteria-2.jpg", 1600, 1067, "Barra", "Bar"],
      ["cafeteria-3.jpg", 1600, 1067, "Zona de reservados", "Booth seating"]
    ]
  },
  {
    id: "torre",
    group: "own",
    progress: true,
    context: { es: "Proyecto propio", en: "Independent project" },
    year: "2026",
    title: { es: "Torre de vivienda", en: "Residential tower" },
    type: { es: "Vivienda colectiva", en: "Collective housing" },
    place: { es: "", en: "" },
    role: { es: "Diseño y modelado BIM", en: "Design and BIM modelling" },
    summary: {
      es: "Siete niveles organizados en espiral alrededor de un atrio circular con escalera helicoidal.",
      en: "A seven-storey residential tower with a pinwheel plan, organised around a circular atrium and a helical staircase."
    },
    text: {
      es: ["El primer nivel reúne los espacios comunes a doble altura. Arriba, los apartamentos se reparten alrededor del atrio, en diálogo con la obra de Tadao Ando."],
      en: ["Double-height communal spaces occupy the ground floor. Above, the apartments are arranged around the atrium in a composition informed by the work of Tadao Ando."]
    },
    tools: ["Revit", "Illustrator"],
    images: [
      ["torre-1.jpg", 1600, 1067, "Render principal", "Main render"],
      ["torre-2.jpg", 1600, 1067, "Atrio", "Atrium"],
      ["torre-3.jpg", 1600, 1067, "Interior", "Interior"]
    ]
  },
  {
    id: "valquiria",
    group: "own",
    progress: true,
    context: { es: "Proyecto propio", en: "Independent project" },
    year: "2026",
    title: { es: "Edificio Valquiria", en: "Valquiria Building" },
    type: { es: "Edificio de inspiración art nouveau", en: "Art Nouveau-inspired building" },
    place: { es: "", en: "" },
    role: { es: "Diseño y modelado BIM", en: "Design and BIM modelling" },
    summary: {
      es: "Estructura de acero, fachada de ladrillo y vanos curvos, en cinco niveles.",
      en: "A five-storey steel-framed building with a brick façade and curved openings."
    },
    text: {
      es: ["Ventanas, puertas y barandas se modelan pieza por pieza según su ficha de diseño, y el ladrillo sigue el contorno de cada vano."],
      en: ["Windows, doors and balustrades are individually modelled from their specification sheets, with the brickwork following the contour of each opening."]
    },
    tools: ["Revit", "Illustrator"],
    images: [
      ["valquiria-1.jpg", 1600, 1067, "Render principal", "Main render"],
      ["valquiria-2.jpg", 1600, 1067, "Fachada", "Façade"],
      ["valquiria-3.jpg", 1600, 1067, "Detalle de ventana", "Window detail"]
    ]
  },
  {
    id: "museo-colonial",
    group: "master",
    progress: true,
    context: { es: "Proyecto académico, máster MIRDIA", en: "Academic project, MIRDIA master’s" },
    year: "2026–2027",
    title: { es: "Museo Colonial, Sala 5", en: "Museo Colonial, Room 5" },
    type: { es: "Diagnóstico lumínico", en: "Lighting assessment for heritage conservation" },
    place: { es: "Bogotá, Colombia", en: "Bogotá, Colombia" },
    role: { es: "Modelo BIM, simulación y análisis lumínico", en: "BIM modelling, lighting simulation and analysis" },
    summary: {
      es: "Un método para medir y simular la luz que reciben las obras de una sala histórica, sin intervenir el edificio.",
      en: "A non-invasive methodology for measuring and simulating the light exposure of artworks in a historic gallery, with no alteration to the building fabric."
    },
    text: {
      es: ["La metodología lleva el modelo de Autodesk Revit a DIALux evo y contrasta la simulación con mediciones de luxómetro. Sirve para evaluar la luz natural y artificial y apoyar la conservación preventiva.", "Es el trabajo fin de máster del MIRDIA (universidades de Almería, Málaga y Córdoba). La defensa está prevista para febrero de 2027."],
      en: ["The workflow transfers the Autodesk Revit model to DIALux evo and validates the simulation against on-site illuminance measurements. Both daylight and electric lighting are assessed in support of preventive conservation.", "The project forms my master’s thesis for the MIRDIA programme, run jointly by the universities of Almería, Málaga and Córdoba. The defence is scheduled for February 2027."]
    },
    tools: ["Revit", "DIALux evo", "Twinmotion", "Illustrator"],
    images: [
      ["museo-colonial-1.jpg", 1600, 1067, "Render principal", "Main render"],
      ["museo-colonial-2.jpg", 1600, 1067, "Simulación lumínica", "Lighting simulation"],
      ["museo-colonial-3.jpg", 1600, 1067, "Modelo BIM de la sala", "BIM model of the gallery"]
    ]
  }
];

const SERVICES = [
  { es: ["Diseño interior", "Redistribución de espacios, materiales e iluminación."], en: ["Interior design", "Spatial reconfiguration, material selection and lighting design."] },
  { es: ["Mobiliario a medida", "Del concepto a los planos de despiece, la carpintería y los materiales para fabricar."], en: ["Bespoke furniture", "From concept design to cutting lists, joinery drawings and material specifications for fabrication."] },
  { es: ["Arquitectura sostenible y bioclimática", "Diseño según el clima del lugar, con luz natural y ventilación pasiva."], en: ["Sustainable and bioclimatic architecture", "Design based on the local climate, with daylight and passive ventilation."] },
  { es: ["BIM y visualización", "Modelos, planimetría ejecutiva, renders y recorridos virtuales."], en: ["BIM and visualisation", "BIM models, construction drawings, photorealistic renders and virtual walkthroughs."] }
];

/* [fechas, título, detalle] */
const EXPERIENCE = [
  { es: ["2024 – hoy", "Arquitecta, diseñadora de mobiliario y visualizadora 3D", "Independiente, Bogotá"], en: ["2024 – present", "Architect, furniture designer and 3D visualiser", "Self-employed, Bogotá"] },
  { es: ["Ene – mar 2025", "Residente de obra (temporal)", "Akanto Estudio, Bogotá"], en: ["Jan – Mar 2025", "Site architect (temporary position)", "Akanto Estudio, Bogotá"] },
  { es: ["Feb – jul 2022", "Prácticas en arquitectura e interiorismo", "LNG Arquitectos, Salamanca"], en: ["Feb – Jul 2022", "Architecture and interior design internship", "LNG Arquitectos, Salamanca"] }
];
const EDUCATION = [
  { es: ["2026 – abr 2027", "Diplomado BIM con Revit para Arquitectura, Ingeniería y Afines, en curso", "UdeCataluña, Bogotá. Incluye inteligencia artificial aplicada a BIM"], en: ["2026 – Apr 2027", "Diploma Course in BIM with Revit for Architecture and Engineering, in progress", "UdeCataluña, Bogotá. Includes artificial intelligence applied to BIM"] },
  { es: ["2025 – 2027", "Máster en Representación y Diseño en Ingeniería y Arquitectura, en curso", "Universidades de Almería, Málaga y Córdoba"], en: ["2025 – 2027", "Master’s in Representation and Design in Engineering and Architecture, in progress", "Universities of Almería, Málaga and Córdoba"] },
  { es: ["2024 – 2025", "Máster Internacional Doble en Arquitectura Interior, Decoración y Diseño 3D", "ESNECA Business School"], en: ["2024 – 2025", "Dual International Master’s in Interior Architecture, Decoration and 3D Design", "ESNECA Business School"] },
  { es: ["2019 – 2024", "Arquitecta", "Universidad Católica de Colombia. Matrícula profesional CPNAA"], en: ["2019 – 2024", "Bachelor of Architecture", "Universidad Católica de Colombia. Registered architect, CPNAA (Colombia)"] }
];
const TOOLS = [
  { es: "BIM, CAD y cálculo", en: "BIM, CAD and structural analysis", list: "Revit, ArchiCAD, AutoCAD, CYPE, OpenBIM, Solid Edge, DIALux evo" },
  { es: "Modelado y visualización", en: "3D modelling and visualisation", list: "SketchUp, Blender, V-Ray, Lumion, Twinmotion, Unreal Engine" },
  { es: "SIG, fotogrametría y diseño", en: "GIS, photogrammetry and graphic design", list: "Metashape, Pix4D, CloudCompare, QGIS, Mission Planner, TerrSet, Adobe, Canva" }
];

/* POLÍTICA DE PRIVACIDAD. Dirección y teléfono salen de STUDIO.legal. */
const PRIVACY = {
  es: (s) => `
    <h2>Política de privacidad</h2>
    <p>Rige desde el ${s.legal.effective.es}. Se aplica la Ley 1581 de 2012 y el Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015 (Colombia).</p>
    <h3>Quién responde por tus datos</h3>
    <p>Laura Valentina Camargo Toro, LVCT Studio. Domicilio: Bogotá, Colombia.${s.legal.address ? ` Dirección: ${s.legal.address}.` : ""}${s.legal.phone ? ` Teléfono: ${s.legal.phone}.` : ""} Correo: <a href="mailto:${s.email}">${s.email}</a>. En ese correo atiendo directamente peticiones, consultas y reclamos.</p>
    <h3>Qué datos uso y para qué</h3>
    <ul>
      <li>Nombre, correo, ciudad y descripción del proyecto, para responder tu consulta y preparar una propuesta. Si escribes por WhatsApp, también tu usuario o número.</li>
      <li>Si me contratas, los datos necesarios para desarrollar el proyecto y cumplir las obligaciones contractuales, contables y legales.</li>
      <li>Fotografías, renders o planos de tu proyecto se publican solo con tu autorización expresa y separada.</li>
    </ul>
    <p>Escribir por el formulario no te suscribe a publicidad ni a boletines. Si algún día los envío, pediré una autorización aparte.</p>
    <p>Los campos marcados como opcionales puedes dejarlos vacíos. No envíes datos sensibles, como información de salud.</p>
    <h3>Con quién los comparto</h3>
    <p>Con nadie, salvo obligación legal o cuando el proyecto lo requiera (por ejemplo, constructores o calculistas), bajo deber de confidencialidad.</p>
    <p>El formulario de este sitio se procesa con Formspree, un proveedor de Estados Unidos que recibe tu mensaje y me lo envía por correo. Si prefieres no usarlo, escríbeme directamente.</p>
    <h3>Cuánto tiempo los conservo</h3>
    <p>El necesario para atender tu consulta o desarrollar el proyecto, y el que exijan las normas contables y legales. Después los elimino.</p>
    <h3>Tus derechos</h3>
    <ul>
      <li>Conocer, actualizar y rectificar tus datos, y acceder a ellos gratis.</li>
      <li>Pedir prueba de la autorización y saber qué uso se les ha dado.</li>
      <li>Revocar la autorización o pedir que se eliminen, salvo que exista un deber legal o contractual de conservarlos.</li>
      <li>Presentar quejas ante la Superintendencia de Industria y Comercio, después de haber hecho el trámite conmigo.</li>
    </ul>
    <h3>Cómo ejercerlos</h3>
    <p>Escribe a <a href="mailto:${s.email}">${s.email}</a> con tu nombre, tu solicitud y un medio de respuesta. Las consultas se responden en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles. Si hace falta más tiempo, te aviso el motivo y la nueva fecha antes del vencimiento.</p>
    <h3>Seguridad y navegación</h3>
    <p>Aplico medidas técnicas y administrativas razonables para proteger tus datos. Este sitio no usa cookies de seguimiento; solo guarda en tu navegador el idioma que elegiste${s.goatcounter ? ", tu respuesta a la pregunta para visitantes, para no repetirla, y los proyectos que marcaste con «Me gusta»" : ""}.</p>${s.goatcounter ? `
    <p>Cuento las visitas con GoatCounter, que registra de forma anónima la página, los proyectos abiertos, el país o región, el sitio de donde vienes, el navegador y el tamaño de pantalla.</p>\n    <p>La pregunta para visitantes (reclutador, cliente, estudiante u otro) y el botón «Me gusta» son opcionales. Sirven únicamente para saber cuántas personas visitan el sitio, qué proyectos les interesan y cómo mejorar la página. Son anónimos, no piden nombre ni correo, y responder o no responder no crea ninguna relación comercial, obligación ni compromiso contractual. Si no quieres responder, puedes cerrarla y seguir viendo el portafolio.</p>` : ""}`,
  en: (s) => `
    <h2>Privacy policy</h2>
    <p>Effective from ${s.legal.effective.en}. This policy is governed by Colombian Law 1581 of 2012 and Decree 1377 of 2013, as compiled in Decree 1074 of 2015. In the event of any discrepancy, the Spanish version shall prevail.</p>
    <h3>Data controller</h3>
    <p>Laura Valentina Camargo Toro, LVCT Studio, domiciled in Bogotá, Colombia.${s.legal.address ? ` Address: ${s.legal.address}.` : ""}${s.legal.phone ? ` Telephone: ${s.legal.phone}.` : ""} Email: <a href="mailto:${s.email}">${s.email}</a>. I personally handle all requests, queries and complaints received at this address.</p>
    <h3>Data collected and purposes of processing</h3>
    <ul>
      <li>Your name, email address, project location and brief, in order to respond to your enquiry and prepare a proposal. If you contact me via WhatsApp, this also includes your username or telephone number.</li>
      <li>If you engage my services, the data required to carry out the project and fulfil contractual, accounting and legal obligations.</li>
      <li>Photographs, renders or drawings of your project will be published only with your separate and express consent.</li>
    </ul>
    <p>Submitting the form does not subscribe you to advertising or newsletters. Should I offer these in future, I will request separate consent.</p>
    <p>Fields marked as optional may be left blank. Please do not submit sensitive data, such as health information.</p>
    <h3>Disclosure to third parties</h3>
    <p>Your data will not be disclosed to third parties unless required by law or necessary for the project (for example, to contractors or structural engineers), in which case a duty of confidentiality will apply.</p>
    <p>The form on this website is processed by Formspree, a provider based in the United States, which receives your message and forwards it to me by email. If you would rather not use it, please write to me directly.</p>
    <h3>Retention period</h3>
    <p>Data is retained for as long as necessary to respond to your enquiry or carry out the project, and for any period required by accounting and legal regulations. It is then deleted.</p>
    <h3>Your rights</h3>
    <ul>
      <li>To access, update and rectify your data, free of charge.</li>
      <li>To request proof of the consent granted and information on how your data has been used.</li>
      <li>To withdraw your consent or request the erasure of your data, unless a legal or contractual obligation requires its retention.</li>
      <li>To lodge a complaint with the Colombian data protection authority, the Superintendencia de Industria y Comercio, having first submitted your request to me.</li>
    </ul>
    <h3>Exercising your rights</h3>
    <p>Please write to <a href="mailto:${s.email}">${s.email}</a>, stating your name, your request and your preferred means of reply. Queries are answered within 10 business days and complaints within 15 business days. If additional time is required, I will inform you of the reasons and the new response date before the original deadline expires.</p>
    <h3>Security and browsing</h3>
    <p>I apply reasonable technical and administrative measures to safeguard your data. This website does not use tracking cookies; it stores only your language preference${s.goatcounter ? ", your answer to the visitor question, so that it is not asked again, and the projects you liked" : ""} in your browser.</p>${s.goatcounter ? `
    <p>Visits are counted with GoatCounter, which anonymously records the page, the projects opened, the country or region, the referring site, the browser and the screen size.</p>\n    <p>The visitor question (recruiter, client, student or other) and the “Like” button are optional. Their sole purpose is to show how many people visit the site, which projects interest them and how the page can be improved. They are anonymous and do not request your name or email address, and answering or declining to answer creates no commercial relationship, obligation or contractual commitment. If you prefer not to answer, you may close it and continue viewing the portfolio.</p>` : ""}`
};
