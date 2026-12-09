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
  r4: 'Escucha anónima por teléfono y chat, las 24 horas.',
  r5: 'Línea de prevención del suicidio y apoyo emocional, 24 horas.',
  r9: 'Tus derechos al alquilar en otro país de la UE.',
  r10: 'El portal europeo de movilidad laboral, con ofertas reales.',
  r11: 'Portal oficial para trabajar y vivir en Alemania.',
  r12: 'Servicio público de empleo: ofertas, formación y prestaciones.',
  r15: 'Curso subvencionado de alemán y orientación.',
  r19: 'Guía del Banco de España sobre cuentas, comisiones y reclamaciones.',
  r20: 'Cómo detectar pisos falsos, empleos falsos y estafas de pago.',
  r21: 'Las citas oficiales son gratis. Quien vende una cita es una estafa.',
  r22: 'Asesoría gratuita para migrantes adultos sobre papeles, trabajo y familia.',
  r24: 'Normas oficiales de la UE para vivir y trabajar en otro país.',
  r27: 'Alguien con quien hablar, de día y de noche, por teléfono o chat.',
  r29: 'Chat y teléfono gratuitos y anónimos, 24 horas.',
  r30: 'Línea de apoyo emocional, también para personas migrantes.',
  r31: 'Asesoría gratuita sobre alquiler, fianzas y tus derechos.',
  r32: 'Comprueba si tu alquiler es justo y resuelve conflictos.',
  r34: 'Ayuda legal gratuita para extranjeros con papeles y recursos.',
  r35: 'Ayuda legal y social para migrantes y personas refugiadas.',
  r36: 'El servicio público de empleo: ofertas, orientación y formación.',
  r38: 'Portal público de empleo de UWV.',
  r39: 'Seguro médico público: abre tu cuenta y pide tu Carte Vitale.',
  r41: 'Qué hacer ante un síntoma, escrito por médicos de cabecera.',
  r42: 'Información oficial sobre cursos de neerlandés y el examen cívico.',
  r44: 'El servicio público de salud: busca médico de cabecera (GP), tarjeta médica y servicios cerca.',
  r45: 'Alguien con quien hablar, de día y de noche, gratis y confidencial.',
  r46: 'Asesoría gratuita para inquilinos sobre alquiler, fianzas y desahucios.',
  r47: 'Guías oficiales y claras sobre papeles, trabajo, impuestos y ayudas.',
  r48: 'Información y asesoría legal gratuita sobre inmigración.',
  r49: 'El portal público de empleo, con ofertas de toda Irlanda.',
};

const NAMES_ES: ResourcesContent['names'] = {
  r1: 'Tu Europa: sanidad en el extranjero',
  r9: 'Tu Europa: vivienda',
  r20: 'Europol: estafas comunes',
  r21: 'Nunca pagues por una cita',
  r24: 'Tu Europa: derecho de residencia',
};

const PRICE_ES: ResourcesContent['prices'] = { Free: 'Gratis', 'Low cost': 'Bajo coste', Paid: 'De pago' };

const es: ResourcesContent = { categories: CATEGORIES_ES, descriptions: DESC_ES, names: NAMES_ES, prices: PRICE_ES };

export const resourcesContent = { en, es };
