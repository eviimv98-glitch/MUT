const en = {
  community: 'Community',
  soonKicker: 'VERY SOON IN MUT PREMIUM',
  soonTitle: 'Company for your new start',
  soonBody: 'We are building the MUT community with care, so it is safe and kind from day one.',
  forumsTitle: 'Forums to solve your doubts',
  forumsSub: 'Ask and help other people who have already emigrated.',
  friendsTitle: 'Friends in your city',
  friendsSub: (city: string | number) => `Meet people in ${city} to make friends. Only friendship, not dating.`,
  notifyMe: 'Let me know when it’s ready',
  notifyDone: 'We’ll let you know',
  notifyHint: 'You’ll see it here as soon as it opens.',
  comingSoon: 'Coming soon',
};

const es: typeof en = {
  community: 'Comunidad',
  soonKicker: 'MUY PRONTO EN MUT PREMIUM',
  soonTitle: 'Compañía para tu nuevo comienzo',
  soonBody: 'Estamos preparando la comunidad de MUT con calma, para que sea segura y amable desde el primer día.',
  forumsTitle: 'Foros para resolver dudas',
  forumsSub: 'Pregunta y ayuda a otras personas que ya han emigrado.',
  friendsTitle: 'Amistades en tu ciudad',
  friendsSub: (city: string | number) => `Conoce gente en ${city} para hacer amistad. Solo amistad, no citas.`,
  notifyMe: 'Avísame cuando esté lista',
  notifyDone: 'Te avisaremos',
  notifyHint: 'La verás aquí en cuanto abra.',
  comingSoon: 'Próximamente',
};

export const community = { en, es };
