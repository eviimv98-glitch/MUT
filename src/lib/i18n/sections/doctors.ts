const en = {
  doctorsAndPsychologists: 'Doctors and psychologists',
  bookNearYouOr: 'Book near you or talk to someone online today.',
  nearYouIn: (city: string | number) => `Near you in ${city}`,
  onlineFromHome: 'Online, from home',
  needHelpNow: 'Need help now?',
  call: (phone: string | number) => `Call ${phone}`,
  mentalHealthSupport: 'Mental health support',
  freeLinesGroupsAnd: 'Free lines, groups and people who understand',
  moreHealthResources: 'More health resources',
  mutIsNotA: 'MUT is not a medical service. In an emergency call 112.',
};

const es: typeof en = {
  doctorsAndPsychologists: 'Médicos y psicólogos',
  bookNearYouOr: 'Pide cita cerca o habla con alguien online hoy.',
  nearYouIn: (city: string | number) => `Cerca de ti en ${city}`,
  onlineFromHome: 'Online, desde casa',
  needHelpNow: '¿Necesitas ayuda ya?',
  call: (phone: string | number) => `Llamar al ${phone}`,
  mentalHealthSupport: 'Apoyo emocional',
  freeLinesGroupsAnd: 'Líneas gratuitas, grupos y gente que te entiende',
  moreHealthResources: 'Más recursos de salud',
  mutIsNotA: 'MUT no es un servicio médico. En una emergencia llama al 112.',
};

export const doctors = { en, es };
