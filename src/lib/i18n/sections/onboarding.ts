const en = {
  chooseLanguage: 'Choose your language',
  chooseLanguageSub: 'Everything else, and your plan, will be in this language. You can change it later in Settings.',
  welcomeTitle: 'Moving to Europe alone? You don’t have to figure it out alone.',
  welcomeBody: 'A calm plan from 30 days before you travel to your first year: papers, a home, a doctor, and help when you need it.',
  start: 'Let’s start',
  namePlaceholder: 'Your name',
  originPlaceholder: 'e.g. Colombia',
  countryTitle: 'Which country are you moving to?',
  languageLabel: (l: string) => `Language: ${l}`,
  arrivalTitle: 'When do you arrive?',
  arrivalSub: 'Already there? Choose the day you arrived.',
  adult: 'I am 18 or older',
  readyTitle: (name: string) => `Your plan is ready, ${name}.`,
  readyBody: (date: string, city: string) => `We built it around ${date} and ${city}. Your first steps:`,
  open: 'Open my plan',
};

const es: typeof en = {
  chooseLanguage: 'Elige tu idioma',
  chooseLanguageSub: 'Todo lo demás, y tu plan, aparecerá en este idioma. Puedes cambiarlo luego en Ajustes.',
  welcomeTitle: '¿Te mudas sola o solo a Europa? No tienes que resolverlo todo tú.',
  welcomeBody: 'Un plan tranquilo desde 30 días antes de viajar hasta tu primer año: papeles, vivienda, médico y ayuda cuando la necesites.',
  start: 'Empezar',
  namePlaceholder: 'Tu nombre',
  originPlaceholder: 'p. ej. Colombia',
  countryTitle: '¿A qué país te mudas?',
  languageLabel: (l) => `Idioma: ${l}`,
  arrivalTitle: '¿Cuándo llegas?',
  arrivalSub: '¿Ya estás allí? Elige el día en que llegaste.',
  adult: 'Tengo 18 años o más',
  readyTitle: (name) => `Tu plan está listo, ${name}.`,
  readyBody: (date, city) => `Lo hicimos a partir del ${date} y de ${city}. Tus primeros pasos:`,
  open: 'Abrir mi plan',
};

export const onboarding = { en, es };
