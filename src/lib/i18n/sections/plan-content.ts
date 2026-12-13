import type { PhaseID, TaskTemplate, TopicID } from '@/features/journey/types/journey';

export type TaskText = Pick<TaskTemplate, 'title' | 'sub' | 'why' | 'documents' | 'steps' | 'cost'> & { noAppointment?: string; stepsNonEU?: string[]; subNonEU?: string; documentsNonEU?: string[] };

/** Plan text by id. English lives with the plan data itself; any missing entry falls back to it. */
export interface PlanContent {
  phases: Partial<Record<PhaseID, string>>;
  stages: string[];
  topics: Partial<Record<TopicID, string>>;
  tasks: Record<string, TaskText>;
}

const en: PlanContent = { phases: {}, stages: [], topics: {}, tasks: {} };

const PHASES_ES: PlanContent['phases'] = {
  before: 'Antes de irte',
  week1: 'Primera semana',
  month1: 'Primer mes',
  months23: 'Meses 2 y 3',
  year1: 'Hasta tu primer año',
};

const STAGES_ES: string[] = ['Antes\nde irte', 'Primera\nsemana', 'Primer\nmes', 'Meses\n2 y 3', 'Primer\naño'];

const TOPICS_ES: PlanContent['topics'] = {
  documents: 'Documentos',
  housing: 'Vivienda',
  health: 'Salud',
  money: 'Dinero',
  work: 'Trabajo',
  language: 'Idioma',
  everyday: 'Día a día',
};

const OFFICE_TIP =
  'Revisa la web oficial temprano por la mañana, cuando suelen salir citas nuevas. Pide que te apunten en la lista de cancelaciones y di: "Acabo de llegar y lo necesito para empadronarme. ¿Hay alguna fecha antes?"';

const TASKS_ES: PlanContent['tasks'] = {
  'docs-ready': {
    title: 'Prepara tus documentos',
    sub: 'Pasaporte, confirmación de alojamiento',
    subNonEU: 'Pasaporte, prueba de fondos, confirmación de alojamiento',
    why: 'Casi todos los trámites al llegar empiezan con estos papeles.',
    documents: ['Pasaporte (válido para toda la estancia)', 'Confirmación de alojamiento', 'Fotos de pasaporte'],
    documentsNonEU: ['Prueba de fondos o contrato de trabajo'],
    steps: [
      'Mira la fecha de caducidad de tu pasaporte. Renuévalo ya si vence en menos de un año.',
      'Pide a tu banco un extracto reciente en inglés o en el idioma local.',
      'Guarda cada documento como foto y como PDF en una misma carpeta.',
    ],
    cost: 'Gratis o hasta aprox. 80 € (la renovación del pasaporte varía)',
  },
  translate: {
    title: 'Traduce y legaliza documentos',
    sub: 'Traducción jurada y apostilla cuando haga falta',
    why: 'Algunas oficinas solo aceptan traducciones oficiales. La apostilla es un sello que demuestra que un documento es auténtico.',
    documents: ['Partida de nacimiento', 'Título o diploma', 'Certificado de matrimonio (si lo tienes)'],
    steps: [
      'Consulta en la web oficial qué documentos necesitan traducción jurada.',
      'Consigue la apostilla en tu país antes de traducir.',
      'Usa un traductor jurado reconocido en tu destino.',
    ],
    cost: 'Aprox. 30 € a 60 € por página',
  },
  'paper-suitcase': {
    title: 'Prepara tu maleta de papeles',
    sub: 'Originales y copias de cada documento clave',
    why: 'Si se pierde una maleta, tener un segundo juego de copias te ahorra semanas.',
    documents: ['Originales en una carpeta impermeable', 'Dos copias impresas', 'Copias digitales en la nube'],
    steps: ['Lleva los originales en el equipaje de mano, nunca en la maleta facturada.', 'Deja un juego de copias a alguien de confianza en tu país.'],
    cost: 'Gratis',
  },
  accommodation: {
    title: 'Reserva tu primer alojamiento',
    sub: 'Al menos las dos primeras semanas, por escrito',
    why: 'Muchas veces necesitas una dirección para empadronarte, y un lugar tranquilo para descansar.',
    documents: ['Confirmación de reserva por escrito', 'Nombre y teléfono de quien te aloja'],
    steps: [
      'Reserva en una plataforma conocida con opiniones.',
      'Nunca pagues una fianza antes de ver un contrato.',
      'Pregunta si quien te aloja puede confirmar tu estancia para el empadronamiento.',
    ],
    cost: 'Depende de la ciudad',
  },
  'move-prep': {
    title: 'Prepara tu mudanza',
    sub: 'Reserva el vuelo y el seguro médico',
    why: 'El seguro médico de viaje te cubre hasta que entres en el sistema local.',
    documents: ['Billete de avión', 'Certificado del seguro médico de viaje'],
    steps: ['Elige un seguro que cubra al menos tus primeros 3 meses.', 'Guarda en el móvil el número de emergencias del seguro.'],
    cost: 'Aprox. 30 € a 90 € al mes de seguro',
  },
  'first-night': {
    title: 'Planea tu primera noche',
    sub: 'Ruta desde el aeropuerto, plan B y contactos de emergencia',
    why: 'Saber el camino desde el aeropuerto hace el primer día mucho más ligero.',
    documents: ['Dirección de tu alojamiento, apuntada', 'Efectivo para el primer día'],
    steps: [
      'Busca el tren o el autobús del aeropuerto a tu dirección.',
      'Ten un hostal cerca del aeropuerto como plan B.',
    ],
    stepsNonEU: ['En el control de pasaportes, muestra tu billete, la dirección y la prueba de fondos.'],
    cost: 'Gratis',
  },
  arrive: {
    title: 'Llega a {city}',
    sub: '{date}',
    why: 'Lo lograste. Primero descansa, luego paso a paso.',
    documents: ['Pasaporte', 'Dirección del alojamiento'],
    steps: ['Avisa a alguien en casa de que llegaste.', 'Descansa. Hoy solo tienes que llegar.'],
    cost: 'Gratis',
  },
  sim: {
    title: 'Consigue un número local',
    sub: 'Muchas oficinas piden un número local',
    why: 'Las citas, los bancos y los caseros te llamarán o escribirán.',
    documents: ['Pasaporte'],
    steps: ['Al principio suele bastar con una SIM de prepago.', 'Algunas tiendas piden tu pasaporte para activarla.'],
    cost: 'Aprox. 5 € a 20 € al mes',
  },
  address: {
    title: 'Registra tu dirección',
    sub: 'Tu {local}',
    why: 'Registrar tu dirección te abre el número fiscal, la cuenta bancaria y el seguro médico.',
    documents: ['Pasaporte', 'Contrato de alquiler o confirmación de quien te aloja', 'Formulario de registro'],
    steps: [
      'Pide cita en la oficina de atención ciudadana en la web oficial.',
      'Rellena el formulario de registro antes de ir.',
      'Lleva tus documentos. Te darán un certificado de registro.',
    ],
    cost: 'Normalmente gratis',
    noAppointment: OFFICE_TIP,
  },
  health: {
    title: 'Date de alta en la sanidad pública',
    sub: 'Tu {local}',
    why: 'Te permite ir al médico de cabecera y recibir atención a bajo coste.',
    documents: ['Pasaporte', 'Registro de dirección', 'Contrato de trabajo o matrícula de estudios'],
    steps: ['Elige una aseguradora pública o un centro de salud.', 'Envía tus documentos en línea o en persona.', 'Espera tu tarjeta por correo.'],
    cost: 'Depende de los ingresos',
  },
  tax: {
    title: 'Consigue tu número fiscal',
    sub: 'Tu {local}',
    why: 'Te lo piden empresas y bancos. Te identifica para los impuestos.',
    documents: ['Pasaporte', 'Registro de dirección'],
    steps: ['Mira si llega por correo después del registro.', 'Si no, pídelo en la oficina de impuestos.'],
    cost: 'Gratis',
    noAppointment: OFFICE_TIP,
  },
  bank: {
    title: 'Abre una cuenta bancaria local',
    sub: 'Necesaria para el sueldo y para alquilar un piso',
    why: 'El sueldo, el alquiler y casi todas las facturas pasan por una cuenta local.',
    documents: ['Pasaporte', 'Registro de dirección', 'Número fiscal'],
    steps: ['Compara varios bancos, también los digitales.', 'Pide una cuenta sin comisión mensual.', 'Activa la banca en línea en casa.'],
    cost: 'Aprox. 0 € a 10 € al mes',
  },
  social: {
    title: 'Consigue tu número de la seguridad social',
    sub: 'Tu {local}',
    why: 'Lo necesitas para trabajar legalmente y cotizar para tu pensión.',
    documents: ['Pasaporte', 'Registro de dirección'],
    steps: ['A menudo lo solicita tu empresa por ti.', 'Si no, pregunta en la oficina de la seguridad social.'],
    cost: 'Gratis',
  },
  language: {
    title: 'Empieza un curso de idioma',
    sub: '{local}',
    why: 'Incluso unas pocas palabras facilitan las oficinas, el trabajo y las amistades.',
    documents: ['Pasaporte', 'Registro de dirección'],
    steps: ['Busca cursos oficiales gratuitos o subvencionados.', 'Empieza con 2 clases cortas a la semana.'],
    cost: 'A menudo gratis o a bajo coste',
  },
  permit: {
    title: 'Termina tu solicitud de residencia',
    sub: 'Envía los últimos documentos al portal de inmigración',
    why: 'El permiso de residencia te deja quedarte, trabajar y viajar a casa con tranquilidad.',
    documents: ['Pasaporte', 'Foto biométrica', 'Registro de dirección', 'Justificante del seguro médico', 'Contrato de trabajo o matrícula de estudios'],
    steps: [
      'Consulta en la web oficial qué permiso te corresponde.',
      'Sube o lleva todos los documentos de la lista.',
      'Guarda el resguardo. Demuestra que tu solicitud está en trámite.',
    ],
    cost: 'Aprox. 50 € a 110 €',
    noAppointment: OFFICE_TIP,
  },
  employment: {
    title: 'Visita la oficina de empleo',
    sub: '{local}',
    why: 'Ofrecen ofertas de trabajo, formación gratuita y orientación.',
    documents: ['Pasaporte', 'CV', 'Registro de dirección'],
    steps: ['Inscríbete en línea o en persona.', 'Pregunta por cursos gratuitos y ferias de empleo.'],
    cost: 'Gratis',
  },
  localid: {
    title: 'Consigue tu primera tarjeta de identidad local',
    sub: 'Tu {local}',
    why: 'Tu tarjeta local demuestra quién eres en el día a día.',
    documents: ['Pasaporte', 'Resolución del permiso de residencia', 'Foto biométrica'],
    steps: ['Pide cita para recoger tu tarjeta.', 'Lleva tus documentos antiguos para cotejarlos.'],
    cost: 'Aprox. 15 € a 40 €',
    noAppointment: OFFICE_TIP,
  },
  recognition: {
    title: 'Haz reconocer tus títulos',
    sub: '{local}',
    why: 'Te permite trabajar en tu profesión y ganar lo que mereces.',
    documents: ['Título con apostilla', 'Traducción jurada', 'Certificado de notas'],
    steps: ['Busca la oficina de tu profesión.', 'Envía tu expediente y guarda copias.'],
    cost: 'Aprox. 100 € a 600 €',
  },
  licence: {
    title: 'Canjea tu permiso de conducir',
    sub: '{local}',
    why: 'Algunos permisos solo valen unos meses después de llegar.',
    documents: ['Permiso de conducir', 'Traducción', 'Pasaporte', 'Foto'],
    steps: ['Mira si tu país tiene convenio de canje.', 'Solicítalo antes del plazo.'],
    cost: 'Aprox. 30 € a 80 €',
  },
  permanent: {
    title: 'Solicita la residencia permanente',
    sub: 'Explora opciones a largo plazo',
    why: 'La residencia de larga duración da más estabilidad y menos renovaciones.',
    documents: ['Historial de residencia', 'Prueba de ingresos', 'Certificado de idioma (a veces)'],
    steps: ['Mira cuántos años necesitas.', 'Empieza a reunir pruebas pronto.'],
    cost: 'Varía',
  },
  'address-nl': {
    title: 'Registra tu dirección y consigue tu BSN',
    sub: 'Tu {local} en el ayuntamiento',
    why: 'Al registrarte en el ayuntamiento recibes tu BSN, tu número de servicio al ciudadano. Lo necesitas para trabajar, el banco, el seguro médico y los impuestos.',
    documents: ['Pasaporte', 'Contrato de alquiler o permiso por escrito del inquilino principal', 'Formulario de registro, si tu ayuntamiento lo pide'],
    steps: [
      'Pide cita en tu ayuntamiento (gemeente) en su web.',
      'Lleva tus documentos. Registran tu dirección.',
      'Te dan el BSN allí o por correo unos días después. Guárdalo bien.',
    ],
    cost: 'Normalmente gratis',
    noAppointment: OFFICE_TIP,
  },
  'proof-address': {
    title: 'Consigue un justificante de domicilio',
    sub: 'Una factura, contrato o carta del banco a tu nombre',
    why: 'Los bancos y las oficinas lo piden para saber dónde vives.',
    documents: ['Contrato de alquiler a tu nombre', 'Factura de luz, gas, internet o teléfono', 'Carta de tu banco'],
    steps: [
      'Pide un contrato de alquiler o una factura a tu nombre cuanto antes.',
      'Si vives en casa de otra persona, pregunta en la oficina qué papeles aceptan.',
      'Guarda una copia en foto y en PDF.',
    ],
    cost: 'Gratis',
  },
  'health-de': {
    title: 'Elige tu seguro médico (público o privado, es obligatorio)',
    sub: 'Tu {local}',
    why: 'En Alemania todo el mundo debe tener seguro médico. La mayoría se apunta a una aseguradora pública (Krankenkasse).',
    documents: ['Pasaporte', 'Registro de dirección', 'Contrato de trabajo o matrícula de estudios'],
    steps: [
      'Compara varias aseguradoras públicas. Todas cubren lo básico.',
      'Pregunta si en tu caso puedes elegir un seguro privado.',
      'Date de alta en línea y da tu número de seguro a tu empresa.',
    ],
    cost: 'Depende de los ingresos',
  },
  'health-ie': {
    title: 'Regístrate con un médico de cabecera (GP)',
    sub: 'Con la medical card si tienes pocos ingresos',
    why: 'Tu GP es el primer sitio al que ir con cualquier problema de salud. Con la medical card, las visitas al GP son gratis.',
    documents: ['Pasaporte', 'PPS number', 'Justificante de domicilio', 'Justificante de ingresos, para la medical card'],
    steps: [
      'Busca un GP cerca de ti que acepte pacientes nuevos.',
      'Llama o ve y pide que te registren.',
      'Si tienes pocos ingresos, solicita la medical card al HSE.',
    ],
    cost: 'Depende del GP. Gratis con la medical card',
  },
  'health-nl': {
    title: 'Contrata el seguro médico básico obligatorio (basisverzekering)',
    sub: 'Compara aseguradoras y elige una',
    why: 'En Países Bajos, todas las personas que viven o trabajan allí deben tener el seguro médico básico.',
    documents: ['Pasaporte', 'BSN', 'Registro de dirección'],
    steps: [
      'Compara aseguradoras en una web de comparación independiente.',
      'Elige una y date de alta en línea con tu BSN.',
      'Si tienes pocos ingresos, pregunta por la ayuda sanitaria (zorgtoeslag).',
    ],
    cost: 'Depende de la aseguradora',
  },
  'eu-cert': {
    title: 'Pide tu certificado de registro de ciudadano de la UE (con tu NIE)',
    sub: 'Si te quedas más de 3 meses',
    why: 'Es la prueba oficial de que vives en España. Lleva tu NIE, el número que necesitas para trabajar, el banco y los impuestos.',
    documents: ['Pasaporte o documento de identidad de tu país', 'Formulario EX-18, relleno', 'Tasa 790 código 012, pagada', 'Contrato de trabajo, matrícula de estudios, o prueba de medios y seguro médico'],
    steps: [
      'Pide cita para el "certificado de registro de ciudadano de la UE".',
      'Rellena el formulario EX-18 y paga la tasa en un banco.',
      'Lleva los originales y una copia de cada uno. Guarda bien el certificado.',
    ],
    cost: 'Una tasa pequeña (modelo 790-012)',
    noAppointment: OFFICE_TIP,
  },
  'look-back': {
    title: 'Mira atrás tu primer año',
    sub: 'Escribe todo lo que has avanzado',
    why: 'Hiciste algo valiente. Vale la pena verlo.',
    documents: [],
    steps: ['Escribe tres cosas que puedes hacer hoy y que hace un año no podías.'],
    cost: 'Gratis',
  },
};

const es: PlanContent = { phases: PHASES_ES, stages: STAGES_ES, topics: TOPICS_ES, tasks: TASKS_ES };

export const planContent = { en, es };
