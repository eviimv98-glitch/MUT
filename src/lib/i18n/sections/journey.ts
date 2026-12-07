const en = {
  yourArrivalDate: 'Your arrival date',
  flightsChangeYourPlan: 'Flights change. Your plan moves with it.',
  saveDate: 'Save date',
  today: 'Today',
  k1Week: '−1 week',
  k1Day: '−1 day',
  k1Day2: '+1 day',
  k1Week2: '+1 week',
  k1Month: '−1 month',
  k1Month2: '+1 month',
  arrivalDate: (arrival: string | number) => `Arrival date ${arrival}`,
  inDaysCount: (n: number) => (n === 1 ? 'In 1 day' : `In ${n} days`),
  daysAgoCount: (n: number) => (n === 1 ? '1 day ago' : `${n} days ago`),
};

const es: typeof en = {
  yourArrivalDate: 'Tu fecha de llegada',
  flightsChangeYourPlan: 'Los vuelos cambian. Tu plan se mueve contigo.',
  saveDate: 'Guardar fecha',
  today: 'Hoy',
  k1Week: '−1 semana',
  k1Day: '−1 día',
  k1Day2: '+1 día',
  k1Week2: '+1 semana',
  k1Month: '−1 mes',
  k1Month2: '+1 mes',
  arrivalDate: (arrival: string | number) => `Fecha de llegada ${arrival}`,
  inDaysCount: (n: number) => (n === 1 ? 'En 1 día' : `En ${n} días`),
  daysAgoCount: (n: number) => (n === 1 ? 'Hace 1 día' : `Hace ${n} días`),
};

export const journey = { en, es };
