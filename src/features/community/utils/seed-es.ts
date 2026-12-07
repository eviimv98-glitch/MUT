import { pick } from '@/lib/i18n/lang-store';

const POSTS_ES: Record<string, { title: string; body: string }> = {
  p1: { title: '¿Mejores barrios de {city} para quedarse un tiempo?', body: 'Voy a estar 3 meses en {city} y busco una zona segura y para andar. ¿Algún consejo?' },
  p2: { title: 'Voluntariado en huertos urbanos', body: 'Acabo de pasar una semana en un huerto comunitario. Una experiencia increíble y una forma preciosa de conocer a los vecinos.' },
  p3: { title: '¿Cómo conseguiste tu primera cita?', body: 'Todas las citas están ocupadas durante semanas. ¿Qué te funcionó para conseguir una fecha antes en la oficina de atención ciudadana?' },
  p4: { title: 'Sentirse sola o solo las primeras semanas es normal', body: 'Soy voluntaria con recién llegados. Si el primer mes pesa, no lo estás haciendo mal. Las pequeñas rutinas ayudan mucho.' },
  p5: { title: '¿Qué banco te abrió cuenta sin nóminas?', body: 'Acabo de llegar y aún no tengo contrato. ¿Qué bancos te aceptaron solo con pasaporte y empadronamiento?' },
};

const COMMENTS_ES: Record<string, string> = {
  c1: 'Busca zonas cerca de una línea de tranvía. Visítalas de noche antes de firmar nada.',
  c2: 'Me encantó vivir cerca del canal. Tranquilo y amable.',
  c3: '¿Cómo lo encontraste? Me encantaría unirme.',
  c4: 'Mira a las 7 de la mañana, ahí salen las citas canceladas. A mí me funcionó en 4 días.',
  c5: 'Algunos pueblos cercanos también tienen citas libres. Pregunta si puedes ir allí.',
  c6: 'Gracias. Necesitaba leer esto hoy.',
};

const BIOS_ES: Record<string, string> = {
  lena: 'Diseñadora, llega el mes que viene. Le encantan los mercados y los paseos largos.',
  david: 'Lleva 6 años aquí. Ayuda con formularios y primeras citas.',
  mai: 'Estudia un máster. Busca compañera o compañero de idioma.',
  amara: 'Voluntaria en un centro para recién llegados. Aquí para escuchar.',
  sofia: 'Enfermera, se mudó sola el año pasado. Encantada de compartir lo que le ayudó.',
  tomas: 'Acaba de llegar. Cocina, fútbol y cafés tranquilos.',
};

const ROLES_ES: Record<string, string> = { Traveler: 'Viajera/o', Volunteer: 'Voluntaria/o', You: 'Tú' };

export const RULES_ES = [
  'Sé amable. Aquí todo el mundo está empezando de nuevo.',
  'Nunca compartas en público números de pasaporte, direcciones ni datos bancarios.',
  'Nada de ventas ni de "citas rápidas" de pago. Suelen ser estafas.',
  'Reporta cualquier cosa que te parezca insegura. La revisamos.',
];

export const postTitle = (id: string, en: string) => pick(en, POSTS_ES[id]?.title);
export const postBody = (id: string, en: string) => pick(en, POSTS_ES[id]?.body);
export const commentBody = (id: string, en: string) => pick(en, COMMENTS_ES[id]);
export const personBio = (id: string, en: string) => pick(en, BIOS_ES[id]);
export const roleLabel = (role: string) => pick(role, ROLES_ES[role]);
