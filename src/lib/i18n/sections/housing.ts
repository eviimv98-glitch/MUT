const en = {
  findAHomeIn: (city: string | number) => `Find a home in ${city}`,
  realListingsOnTrusted: 'Real listings on trusted sites, already filtered for you.',
  whatAreYouLooking: 'What are you looking for?',
  room: 'Room',
  flat: 'Flat',
  byMonths: 'By months',
  maximumPerMonth: 'Maximum per month',
  any: 'Any',
  weRememberYourChoice: 'We remember your choice. Some sites ask you to set the price again once inside.',
  searchIn: (city: string | number) => `Search in ${city}`,
  avoidScams: 'Avoid scams',
  neverPayADeposit: 'Never pay a deposit before seeing the place (in person or by live video) and signing a contract. Be wary of prices far below the rest, owners “abroad” and requests for Western Union or crypto.',
  problemsWithYourRent: 'Problems with your rent?',
  tenantRightsAndMore: 'Tenant rights and more help',
};

const es: typeof en = {
  findAHomeIn: (city: string | number) => `Buscar vivienda en ${city}`,
  realListingsOnTrusted: 'Anuncios reales en webs de confianza, ya filtrados para ti.',
  whatAreYouLooking: '¿Qué buscas?',
  room: 'Habitación',
  flat: 'Piso',
  byMonths: 'Por meses',
  maximumPerMonth: 'Máximo al mes',
  any: 'Sin límite',
  weRememberYourChoice: 'Guardamos tu elección. Algunas webs piden volver a poner el precio dentro.',
  searchIn: (city: string | number) => `Busca en ${city}`,
  avoidScams: 'Evita estafas',
  neverPayADeposit: 'Nunca pagues una fianza sin ver la vivienda (en persona o por videollamada en directo) y sin firmar un contrato. Desconfía de precios muy por debajo del resto, de dueños “en el extranjero” y de pagos por Western Union o cripto.',
  problemsWithYourRent: '¿Problemas con tu alquiler?',
  tenantRightsAndMore: 'Derechos del inquilino y más ayuda',
};

export const housing = { en, es };
