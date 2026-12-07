import type { CategoryID, Resource } from '@/features/resources/utils/resources';

/** Resource text by id. English lives with the resource data; missing entries fall back to it. */
export interface ResourcesContent {
  categories: Partial<Record<CategoryID, { label: string; sub: string }>>;
  descriptions: Record<string, string>;
  names: Record<string, string>;
  prices: Partial<Record<Resource['price'], string>>;
}

const en: ResourcesContent = { categories: {}, descriptions: {}, names: {}, prices: {} };

const CATEGORIES_ES: ResourcesContent['categories'] = {
  health: { label: 'Salud', sub: 'Médicos y atención, incluso sin seguro' },
  mental: { label: 'Salud mental', sub: 'Alguien con quien hablar, de día o de noche' },
  housing: { label: 'Vivienda', sub: 'Alquilar con seguridad y tus derechos' },
  jobs: { label: 'Empleo', sub: 'Portales oficiales de empleo y orientación' },
  benefits: { label: 'Ayudas y subvenciones', sub: 'Apoyos a los que podrías tener derecho' },
  language: { label: 'Idioma', sub: 'Cursos e intercambios de idiomas' },
  money: { label: 'Dinero', sub: 'Bancos, consumo y ayuda con deudas' },
  scams: { label: 'Cuidado con las estafas', sub: 'Estafas de alquiler, empleo y citas' },
  rights: { label: 'Mis derechos', sub: 'Asesoría legal y de extranjería gratuita' },
  home: { label: 'Cosas de casa', sub: 'Grupos, comida y caras conocidas' },
};

const DESC_ES: ResourcesContent['descriptions'] = {
  r1: 'Guía oficial de la UE para usar la sanidad en otro país de la UE.',
  r2: 'Ayuda médica anónima y gratuita para personas sin seguro.',
  r3: 'Atención sanitaria y orientación para migrantes sin acceso al sistema público.',
  r4: 'Escucha anónima por teléfono y chat, las 24 horas.',
  r5: 'Línea de prevención del suicidio y apoyo emocional, 24 horas.',
  r6: 'Encuentra una línea de apoyo emocional estés donde estés.',
  r7: 'Asesoría barata sobre contratos de alquiler y fianzas.',
  r8: 'Sindicato de inquilinas con ayuda gratuita ante abusos y contratos.',
  r9: 'Tus derechos al alquilar en otro país de la UE.',
  r10: 'El portal europeo de movilidad laboral, con ofertas reales.',
  r11: 'Portal oficial para trabajar y vivir en Alemania.',
  r12: 'Servicio público de empleo: ofertas, formación y prestaciones.',
  r13: 'Ayuda básica de ingresos. Mira si te corresponde.',
  r14: 'Ingreso mínimo de la Seguridad Social.',
  r15: 'Curso subvencionado de alemán y orientación.',
  r16: 'Escuelas públicas oficiales de idiomas a bajo precio.',
  r17: 'Practica con alguien local que quiere aprender tu idioma.',
  r18: 'Asesoría al consumidor sobre cuentas, contratos y deudas.',
  r19: 'Guía del Banco de España sobre cuentas, comisiones y reclamaciones.',
  r20: 'Cómo detectar pisos falsos, empleos falsos y estafas de pago.',
  r21: 'Las citas oficiales son gratis. Quien vende una cita es una estafa.',
  r22: 'Asesoría gratuita para migrantes adultos sobre papeles, trabajo y familia.',
  r23: 'Ayuda legal gratuita para migrantes y personas refugiadas.',
  r24: 'Normas oficiales de la UE para vivir y trabajar en otro país.',
  r25: 'Encuentros para personas de fuera en tu nueva ciudad.',
  r26: 'Encuentra grupos de tu país o de tu idioma cerca.',
  r27: 'Alguien con quien hablar, de día y de noche, por teléfono o chat.',
  r28: 'Línea de escucha para la soledad y los momentos difíciles.',
  r29: 'Chat y teléfono gratuitos y anónimos, 24 horas.',
  r30: 'Línea de apoyo emocional, también para personas migrantes.',
  r31: 'Asesoría gratuita sobre alquiler, fianzas y tus derechos.',
  r32: 'Comprueba si tu alquiler es justo y resuelve conflictos.',
  r33: 'Ayudas oficiales al alquiler y programas de vivienda.',
  r34: 'Ayuda legal gratuita para extranjeros con papeles y recursos.',
  r35: 'Ayuda legal y social para migrantes y personas refugiadas.',
  r36: 'El servicio público de empleo: ofertas, orientación y formación.',
  r37: 'Servicio público de empleo y formación de Portugal.',
  r38: 'Portal público de empleo de UWV.',
  r39: 'Seguro médico público: abre tu cuenta y pide tu Carte Vitale.',
  r40: 'Línea sanitaria pública y servicios online.',
  r41: 'Qué hacer ante un síntoma, escrito por médicos de cabecera.',
  r42: 'Información oficial sobre cursos de neerlandés y el examen cívico.',
  r43: 'Queda hoy a tomar un café con gente local y viajeros.',
};

const NAMES_ES: ResourcesContent['names'] = {
  r1: 'Tu Europa: sanidad en el extranjero',
  r9: 'Tu Europa: vivienda',
  r17: 'Intercambio de idiomas Tandem',
  r20: 'Europol: estafas comunes',
  r21: 'Nunca pagues por una cita',
  r24: 'Tu Europa: derecho de residencia',
  r26: 'Meetup: grupos de tu país',
};

const PRICE_ES: ResourcesContent['prices'] = { Free: 'Gratis', 'Low cost': 'Bajo coste', Paid: 'De pago' };

const es: ResourcesContent = { categories: CATEGORIES_ES, descriptions: DESC_ES, names: NAMES_ES, prices: PRICE_ES };

export const resourcesContent = { en, es };
