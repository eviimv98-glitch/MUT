/** The day the free trial ends and the first charge happens, written for the reader. */
export function chargeDate(lang: string, days = 14): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
}

export function shortDate(iso: string, lang: string): string {
  return new Date(iso).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
}
