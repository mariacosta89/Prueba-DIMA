// Contenidos migrados de https://osteopatiaatlas.com/ (textos, precios y estructura).

export const AREAS = [
  {
    key: 'agudo',
    path: '/agudo-cronico/',
    title: 'Dolor agudo crónico',
    text: 'La ciática, la artrosis, el lumbago, la hernia discal, el latigazo cervical, el dolor de espalda, el dolor de rodilla… pueden dejar tu vida permanentemente afectada.',
    icon: 'spine',
  },
  {
    key: 'materno',
    path: '/problema-materno-infantil/',
    title: 'Problema materno-infantil',
    text: 'La maternidad es algo maravilloso pero puede traer multitud de problemas asociados. ¡Pregúntanos! Podemos ayudarte a ti ahora y después a tu bebé.',
    icon: 'baby',
  },
  {
    key: 'organico',
    path: '/dolor-organico/',
    title: 'Dolor orgánico',
    text: 'Desde migrañas, alteraciones viscerales como dismenorrea o síndrome del intestino irritable hasta el asma… No te resignes a vivir con dolor.',
    icon: 'organ',
  },
  {
    key: 'deporte',
    path: '/problemas-derivados-del-deporte/',
    title: 'Lesiones deportivas',
    text: 'Tratamos a deportistas de élite con lesiones específicas del golf, pádel, tenis, triatlón… Aumenta tu rendimiento con nuestros programas específicos.',
    icon: 'sport',
  },
];

export const PACKS = [
  {
    title: 'Pack Intensivo de 1 Mes',
    sessions: '9 sesiones individuales',
    focus: 'Enfoque en aliviar el dolor desde la primera semana',
    price: '350 €',
    ideal: 'Ideal para quienes buscan una mejora rápida en poco tiempo',
    note: 'Solo 5 plazas disponibles cada mes',
  },
  {
    title: 'Pack Intensivo de 2 Meses',
    sessions: '18 sesiones personalizadas',
    focus: 'Abordaje profundo de lesiones musculares, articulares y tensionales',
    price: '700 €',
    ideal: 'Recomendado para casos persistentes o complejos',
    note: 'Solo 5 plazas disponibles al mes',
  },
  {
    title: 'Programa Personalizado',
    sessions: 'Plan adaptado a tus necesidades específicas',
    focus: 'Evaluación integral y seguimiento individualizado',
    price: null,
    ideal: 'Ideal si buscas un tratamiento progresivo y seguro',
    note: 'Disponibilidad limitada: solo 5 pacientes nuevos por mes',
  },
];

export const REVIEWS = [
  {
    name: 'Pascal M',
    text: 'Me atendió de urgencia y me ayudó muchísimo con una máquina súper moderna y eficaz. ¡Gracias!',
  },
  {
    name: 'Manu Romero',
    text: 'Ayer fui a tratarme la espalda; la sesión de magnetoterapia junto con la manipulación manual hicieron maravillas, ¡hoy me he levantado con cero dolor!',
  },
  {
    name: 'manuel rojas',
    text: 'Soy paciente asiduo de Manuel desde hace más de diez años. Hace un excelente trabajo, y en su consulta me siento como en mi casa. Gran terapeuta, y gran persona.',
  },
  {
    name: 'Esther Saldaña de la Villa',
    text: 'Muy profesional. Atendió a mi bebé con mucho mimo y gracias a sus masajes mejoraron sus cólicos. Sin duda, repetiré cuando lo necesite.',
  },
  {
    name: 'Nines Asejo',
    text: 'Muy buena atención, excelente trato, buen profesional. Me fue muy bien con las sesiones para los dolores de una operación complicada.',
  },
];

export const OSTEO_TYPES = [
  {
    title: 'Osteopatía estructural',
    text: 'Enfocada al tratamiento del sistema músculo esquelético, devolviendo el equilibrio a las estructuras. Trabajamos con osteopatía estructural cuando se trata el aparato locomotor: columna vertebral, hombros, codos, muñecas, pelvis, caderas, rodillas, tobillos, pies, etc.',
    photo: 'osteopatia',
  },
  {
    title: 'Osteopatía craneal',
    text: 'Se centra en el estudio y tratamiento de la movilidad de los huesos del cráneo, las suturas craneales y su relación con el movimiento sacro. Técnicas de elección en niños, en patologías de la esfera craneal y en patologías con contenido emocional.',
    photo: 'bebe',
  },
  {
    title: 'Osteopatía visceral',
    text: 'Mediante la palpación abdominal estudiamos el movimiento visceral, si hay adherencias, restricciones o puntos de tensión que puedan alterar el funcionamiento de los órganos y vísceras originando multitud de síntomas y pudiendo desembocar en diferentes patologías.',
    photo: 'organico',
  },
];

export const FREE_REVIEW_POINTS = [
  'Articulación temporomandibular',
  'Movilidad columna vertebral',
  'Movilidad diafragmática y global visceral',
  'Movilidad pélvica',
  'Líneas de gravedad y alteraciones posturales',
  'Pisada y alteraciones de marcha',
];

export const PAIN_ISSUES = [
  'Dolor lumbar',
  'Ciática',
  'Cervicalgias',
  'Dorsalgias',
  'Hernias discales',
  'Esguinces',
  'Tendinitis',
  'Bursitis',
  'Artrosis',
  'Artritis',
  'Síndromes de dolor crónico en extremidades',
  'Cefaleas tensionales',
  'Latigazo cervical',
];

export const BODY_ZONES = [
  'Lesiones cervicales y craneomandibulares',
  'Lesiones de hombro',
  'Cadera y pierna',
  'Lesiones dorsales',
  'Lesiones de codo',
  'Lesiones de rodilla',
  'Lesiones lumbares y pelvis',
  'Lesiones de mano',
  'Lesiones del pie y tobillo',
];

export const MATERNAL = {
  mujer: ['Suelo pélvico y ginecología', 'Embarazo, parto y postparto', 'Otras disfunciones'],
  ninos: ['Escoliosis infantil', 'Cólicos del lactante', 'Otitis media en lactante'],
  pregnancyIssues:
    'dolores musculares, ciática, estreñimiento, hinchazón en pies y manos, hemorroides, náuseas, mareos, dolor en el pecho o tensión abdominal',
  childIssues: [
    'Cólico del lactante, regurgitaciones, otitis',
    'Plagiocefalia, tortícolis',
    'Hiperactividad, niños irritables, insomnio infantil',
  ],
};

export const SPORTS = [
  {
    title: 'Fútbol',
    photo: 'futbol',
    text: 'A la consulta acuden tres tipos de jugadores: los infanto-juveniles, los profesionales y un tercer grupo no profesional, de adultos de variadas edades.',
  },
  {
    title: 'Triatlón',
    photo: 'triatlon',
    text: 'La mayoría de las lesiones que se producen en la práctica del triatlón son lesiones de ligamentos, tendones y músculos, provocadas por sobreuso o un mal desarrollo en el trabajo.',
  },
  {
    title: 'Golf',
    photo: 'golf',
    text: 'El golf es uno de los deportes más practicados en España, con un incremento anual del 7% de nuevos federados. Es un deporte muy técnico que obliga a un aprendizaje específico.',
  },
  {
    title: 'Pádel',
    photo: 'padel',
    text: 'El pádel lo practican personas de casi todas las edades, por ser un deporte que podemos ejercer sin necesidad de adquirir demasiada técnica. Las lesiones que veremos dependen de esa variedad de jugadores.',
  },
];

// Servicios de la página de tarifas. "bookable": se pueden reservar online.
export const SERVICES = [
  {
    id: 'primera-visita',
    name: 'Primera visita',
    price: 80,
    minutes: 45,
    text: 'Diagnóstico Corporal Integral de Primera Visita.',
    bookable: true,
  },
  {
    id: 'osteopatia',
    name: 'Osteopatía',
    price: 115,
    minutes: 45,
    text: 'Servicio de osteopatía integral ofrecido por un profesional con formación destacada en medicina osteopática y fisioterapia.',
    bookable: true,
  },
  {
    id: 'naturopatia',
    name: 'Sesión naturopatía',
    price: 110,
    minutes: 90,
    text: 'Realizamos un análisis integral para identificar las causas de tus desequilibrios, combinando técnicas naturales como fitoterapia, kinesiología, oligoelementos y nutrición personalizada.',
    bookable: true,
  },
  {
    id: 'fisioterapia',
    name: 'Fisioterapia avanzada',
    price: 80,
    minutes: 45,
    text: 'Servicio de fisioterapia avanzada especializado en el sistema musculoesquelético. Experto en punción seca y neuromodulación. Enfocado en la recuperación integral.',
    bookable: true,
  },
  {
    id: 'homeopatia',
    name: 'Homeopatía integrativa',
    price: 110,
    minutes: 90,
    text: 'Abordamos tu salud desde un enfoque personalizado y holístico, combinando remedios homeopáticos con técnicas complementarias (nutrición, gestión del estrés, suplementación) para tratar las causas profundas de tus desequilibrios.',
    bookable: true,
  },
  {
    id: 'seguimiento-naturopatia',
    name: 'Seguimiento naturopatía',
    price: 70,
    minutes: 45,
    text: 'Un acompañamiento continuo para mantener tu equilibrio natural. Evaluamos tu evolución, ajustamos protocolos (dieta, fitoterapia, suplementación) y profundizamos en las causas de tus desequilibrios mediante técnicas como kinesiología u oligoterapia.',
    bookable: true,
  },
  {
    id: 'nutricion',
    name: 'Nutrición',
    price: 60,
    minutes: 45,
    text: 'Nuestro enfoque de nutrición integra los principios de la medicina natural y la naturopatía, priorizando la conexión entre cuerpo, mente y entorno. A diferencia de la nutrición convencional, no nos limitamos a contar calorías o diseñar dietas estándar.',
    bookable: true,
  },
  {
    id: 'revision-gratuita',
    name: 'Revisión gratuita (cada 6 meses)',
    price: 0,
    minutes: 45,
    text: 'Todos nuestros pacientes tienen derecho a una revisión gratuita cada 6 meses, sin compromiso alguno.',
    bookable: true,
    hidden: true,
  },
];

export const PROGRAMS = [
  {
    name: 'Programa Agudo',
    price: 350,
    text: 'Pensado para dolores o lesiones de aparición reciente que necesitan una valoración temprana y un seguimiento cercano. Tras estudiar tu caso, diseñamos un plan personalizado para aliviar las molestias, recuperar la movilidad y favorecer una vuelta progresiva a tu actividad habitual.',
    ideal: 'contracturas, sobrecargas, lumbalgias, cervicalgias, molestias deportivas o bloqueos articulares recientes.',
  },
  {
    name: 'Programa Crónico',
    price: 700,
    text: 'Dirigido a personas que conviven con dolor recurrente o problemas de movilidad desde hace tiempo. Trabajamos de forma progresiva sobre los factores que pueden estar influyendo en tu bienestar, combinando tratamiento manual, ejercicio y recomendaciones adaptadas a tu situación.',
    ideal: 'dolor lumbar o cervical recurrente, molestias articulares, tensión muscular persistente y procesos de recuperación prolongados.',
  },
  {
    name: 'Programa Familiar 10 sesiones',
    price: 800,
    text: 'Un programa de 10 sesiones que puede utilizarse entre distintos miembros de la familia, según sus necesidades. Cada persona recibe una valoración individual y un tratamiento personalizado, manteniendo la comodidad y el ahorro de un único bono familiar. Una opción flexible para atender molestias puntuales, realizar revisiones o acompañar diferentes procesos de recuperación.',
    ideal: 'parejas, padres, hijos y otros miembros de la unidad familiar.',
  },
  {
    name: 'Programa Familiar 20 sesiones',
    price: 1400,
    text: 'Nuestro programa familiar de 20 sesiones está pensado para familias que desean cuidar su salud musculoesquelética de forma continuada. Las sesiones pueden distribuirse entre diferentes familiares, y cada tratamiento se adapta individualmente a la edad, condición física y necesidades de cada persona. Una alternativa práctica para combinar tratamientos, seguimiento preventivo y recuperación dentro de un mismo programa.',
    ideal: 'familias con varios miembros en tratamiento o que buscan un acompañamiento más prolongado.',
  },
];

export const BONOS_NOTICE =
  'Los bonos incluyen la primera sesión. Si no puedes acudir a tu cita debes avisar con más de 24 h para anular. Si no, la sesión se dará por realizada.';

export const euro = (n) => `${n.toLocaleString('es-ES')} €`;
