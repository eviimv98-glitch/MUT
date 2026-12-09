const en = {
  helpDirectory: 'Help directory',
  trustedPlacesInAnd: (country: string | number) => `Trusted places in ${country} and across the EU`,
  online: 'Online',
  freeOrLowCost: 'Free or low cost',
  nothingMatchesTheseFilters: 'Nothing matches these filters yet.',
  tryRemovingOneWe: 'Try removing one. We add new places every month.',
  unsave: 'Unsave',
  save: 'Save',
  allEu: 'All EU',
  local: 'Local',
  open: 'Open',
  call: (phone: string | number) => `Call ${phone}`,
  speaks: (tongue: string) => `Speaks ${tongue}`,
};

const es: typeof en = {
  helpDirectory: 'Directorio de ayuda',
  trustedPlacesInAnd: (country: string | number) => `Lugares de confianza en ${country} y en toda la UE`,
  online: 'En línea',
  freeOrLowCost: 'Gratis o bajo coste',
  nothingMatchesTheseFilters: 'Nada coincide con estos filtros todavía.',
  tryRemovingOneWe: 'Prueba a quitar uno. Añadimos lugares nuevos cada mes.',
  unsave: 'Quitar de guardados',
  save: 'Guardar',
  allEu: 'Toda la UE',
  local: 'Local',
  open: 'Abrir',
  call: (phone: string | number) => `Llamar al ${phone}`,
  speaks: (tongue: string) => `Habla ${tongue.toLowerCase()}`,
};

export const resources = { en, es };
