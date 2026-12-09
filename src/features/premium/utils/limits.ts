/**
 * Every usage limit in MUT, in one place.
 * Free: a few tries, counted over the whole time the app is installed.
 * Premium: an invisible fair-use cap per day, so one person cannot spend the shared AI credits.
 */
export const FREE_LIMITS = {
  questions: 3,
  letters: 1,
};

export const FAIR_USE_PER_DAY = {
  messages: 40,
  letters: 10,
};

/** Only the "Before you go" stage is free; the rest of the plan is Premium. */
export const FREE_PHASES = ['before'] as const;
