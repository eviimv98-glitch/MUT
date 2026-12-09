const en = {
  viewDetails: 'View details',
  seeYourPlan: 'See your plan',
  todaySSteps: 'Today’s steps',
  youHaveDoneEvery: 'You have done every step',
  takeABreathYour: 'Take a breath. Your plan is complete for now.',
  today: 'Today',
  yourJourney: 'Your journey',
  nextMilestone: 'Next milestone',
  day: (d: string | number) => `Day ${d}`,
  untilYourDeparture: 'until your departure',
  sinceYouArrivedIn: (city: string | number) => `since you arrived in ${city}`,
  days: (elapsed: string | number, total: string | number) => `${elapsed} / ${total} days`,
  daysCount: (n: number) => (n === 1 ? '1 day' : `${n} days`),
};

const es: typeof en = {
  viewDetails: 'Ver detalles',
  seeYourPlan: 'Ver tu plan',
  todaySSteps: 'Los pasos de hoy',
  youHaveDoneEvery: 'Has hecho todos los pasos',
  takeABreathYour: 'Respira. Tu plan está completo por ahora.',
  today: 'Hoy',
  yourJourney: 'Tu camino',
  nextMilestone: 'Próximo hito',
  day: (d: string | number) => `Día ${d}`,
  untilYourDeparture: 'para tu salida',
  sinceYouArrivedIn: (city: string | number) => `desde que llegaste a ${city}`,
  days: (elapsed: string | number, total: string | number) => `${elapsed} / ${total} días`,
  daysCount: (n: number) => (n === 1 ? '1 día' : `${n} días`),
};

export const home = { en, es };
