import type { PhaseID, TaskTemplate, TopicID } from '@/features/journey/types/journey';

export type TaskText = Pick<TaskTemplate, 'title' | 'sub' | 'why' | 'documents' | 'steps' | 'cost'> & { noAppointment?: string };

/** Plan text by id. English lives with the plan data itself; any missing entry falls back to it. */
export interface PlanContent {
  phases: Partial<Record<PhaseID, string>>;
  stages: string[];
  topics: Partial<Record<TopicID, string>>;
  tasks: Record<string, TaskText>;
}

const en: PlanContent = { phases: {}, stages: [], topics: {}, tasks: {} };

const PHASES_ES: PlanContent['phases'] = {
  before30: '30 días antes de irte',
  before7: '1 semana antes de irte',
  arrive: 'Viaje y llegada',
  settle: 'Instálate (primeros 3 meses)',
  build: 'Construye tu vida (3–12 meses)',
  beyond: '12 meses y más',
};

const STAGES_ES: string[] = ['Antes\nde irte', 'Viaje\ny llegada', 'Instálate', 'Construye\ntu vida', '1 año\ny más'];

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
    sub: 'Pasaporte, prueba de fondos, confirmación de alojamiento',
    why: 'Casi todos los trámites al llegar empiezan con estos papeles.',
    documents: ['Pasaporte (válido para toda la estancia)', 'Prueba de fondos o contrato de trabajo', 'Confirmación de alojamiento', 'Fotos de pasaporte'],
    steps: [
      'Mira la fecha de caducidad de tu pasaporte. Renuévalo ya si vence en menos de un año.',
      'Pide a tu banco un extracto reciente en inglés o en el idioma local.',
      'Guarda cada documento como foto y como PDF en una misma carpeta.',
    ],
    cost: 'Gratis a 80 € (la renovación del pasaporte varía)',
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
    cost: '30 € a 60 € por página (por confirmar)',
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
    cost: '30 € a 90 € al mes de seguro (por confirmar)',
  },
  'first-night': {
    title: 'Planea tu primera noche',
    sub: 'Ruta desde el aeropuerto, plan B y contactos de emergencia',
    why: 'Saber el camino desde el aeropuerto hace el primer día mucho más ligero.',
    documents: ['Dirección de tu alojamiento, apuntada', 'Efectivo para el primer día'],
    steps: [
      'Busca el tren o el autobús del aeropuerto a tu dirección.',
      'Ten un hostal cerca del aeropuerto como plan B.',
      'En el control de pasaportes, muestra tu billete, la dirección y la prueba de fondos.',
    ],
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
    cost: '5 € a 20 € al mes',
  },
  address: {
    title: 'Registra tu dirección',
    sub: 'Haz tu {local} en 14 días',
    why: 'Registrar tu dirección te abre el número fiscal, la cuenta bancaria y el seguro médico.',
    documents: ['Pasaporte', 'Contrato de alquiler o confirmación de quien te aloja', 'Formulario de registro'],
    steps: [
      'Pide cita en la oficina de atención ciudadana en la web oficial.',
      'Rellena el formulario de registro antes de ir.',
      'Lleva tus documentos. Te darán un certificado de registro.',
    ],
    cost: 'Normalmente gratis (por confirmar)',
    noAppointment: OFFICE_TIP,
  },
  health: {
    title: 'Date de alta en la sanidad pública',
    sub: 'Tu {local}',
    why: 'Te permite ir al médico de cabecera y recibir atención a bajo coste.',
    documents: ['Pasaporte', 'Registro de dirección', 'Contrato de trabajo o matrícula de estudios'],
    steps: ['Elige una aseguradora pública o un centro de salud.', 'Envía tus documentos en línea o en persona.', 'Espera tu tarjeta por correo.'],
    cost: 'Depende de los ingresos (por confirmar)',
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
    cost: '0 € a 10 € al mes',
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
    cost: '50 € a 110 € (por confirmar)',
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
    cost: '15 € a 40 € (por confirmar)',
    noAppointment: OFFICE_TIP,
  },
  recognition: {
    title: 'Haz reconocer tus títulos',
    sub: '{local}',
    why: 'Te permite trabajar en tu profesión y ganar lo que mereces.',
    documents: ['Título con apostilla', 'Traducción jurada', 'Certificado de notas'],
    steps: ['Busca la oficina de tu profesión.', 'Envía tu expediente y guarda copias.'],
    cost: '100 € a 600 € (por confirmar)',
  },
  licence: {
    title: 'Canjea tu permiso de conducir',
    sub: '{local}',
    why: 'Algunos permisos solo valen unos meses después de llegar.',
    documents: ['Permiso de conducir', 'Traducción', 'Pasaporte', 'Foto'],
    steps: ['Mira si tu país tiene convenio de canje.', 'Solicítalo antes del plazo.'],
    cost: '30 € a 80 € (por confirmar)',
  },
  permanent: {
    title: 'Solicita la residencia permanente',
    sub: 'Explora opciones a largo plazo',
    why: 'La residencia de larga duración da más estabilidad y menos renovaciones.',
    documents: ['Historial de residencia', 'Prueba de ingresos', 'Certificado de idioma (a veces)'],
    steps: ['Mira cuántos años necesitas.', 'Empieza a reunir pruebas pronto.'],
    cost: 'Varía (por confirmar)',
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
