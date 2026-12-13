import { openDeadlines, useDeadlinesStore } from '@/features/deadlines/store/deadlines-store';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { COUNTRIES, cityName, placeName } from '@/features/journey/utils/countries';
import { allTasks, currentPhase, daysSinceArrival } from '@/features/journey/utils/schedule';

const HOUSING: Record<string, string> = { yes: 'has a home', temporary: 'has a temporary place', no: 'is looking for a home' };
const WORK: Record<string, string> = { contract: 'has a job contract', looking: 'is looking for work', study: 'is studying', other: 'other situation' };
const LANG_LEVEL: Record<string, string> = { none: 'none', basic: 'basic', ok: 'can get by', good: 'good' };
const BUDGET: Record<string, string> = { lt500: 'under 500 € a month', b500: '500–800 € a month', b800: '800–1200 € a month', gt1200: 'over 1200 € a month' };
const EU: Record<string, string> = { yes: 'EU citizen', no: 'not an EU citizen (needs a residence permit)' };
const PHASE_EN: Record<string, string> = {
  before: 'Before leaving (last month)',
  week1: 'First week',
  month1: 'First month',
  months23: 'Months 2 and 3',
  year1: 'Until the first year',
};

/** Everything the assistant should know to answer this person's real situation. Kept on the phone; sent only with a question. */
export function assistantContext(focus?: string | null): string {
  const { profile: p, done } = useJourneyStore.getState();
  const deadlines = openDeadlines(useDeadlinesStore.getState().items);
  const days = daysSinceArrival(p);
  const country = COUNTRIES[p.country];
  const pending = allTasks(p)
    .filter((t) => !done[t.id])
    .slice(0, 6)
    .map((t) => `- ${t.title} (around ${t.due})`);
  const lines = [
    p.name ? `Name: ${p.name.split(' ')[0]}` : '',
    p.origin ? `From: ${p.origin}` : '',
    `Mother tongue: ${p.motherTongue}`,
    `Country they moved to: ${p.country === 'eu' ? 'Other European country (rules differ; always point to the official website)' : country.name}`,
    `Town: ${placeName(p)}${p.region ? `, ${p.region}` : ''}`,
    p.nearest && p.nearest !== p.place ? `Nearest big city: ${cityName(p.nearest)}` : '',
    days < 0 ? `Arrives in ${-days} days (${p.arrival})` : `Arrived ${days} days ago (${p.arrival})`,
    `Stage: ${PHASE_EN[currentPhase(p).id]}`,
    p.housing && p.housing !== 'skip' ? `Home: ${HOUSING[p.housing]}` : '',
    p.work && p.work !== 'skip' ? `Work: ${WORK[p.work]}` : '',
    p.sector ? `Work sector: ${p.sector}` : '',
    p.langLevel && p.langLevel !== 'skip' ? `Level of ${country.language}: ${LANG_LEVEL[p.langLevel]}` : '',
    p.budget && p.budget !== 'skip' ? `Rent budget: ${BUDGET[p.budget]}` : '',
    p.eu && p.eu !== 'skip' ? `Status: ${EU[p.eu] ?? ''}` : '',
    p.worry && p.worry !== 'skip' ? `What worries them most: ${p.worry}` : '',
    pending.length ? `Next steps not done yet:\n${pending.join('\n')}` : '',
    deadlines.length ? `Their deadlines:\n${deadlines.map((d) => `- ${d.date}: ${d.title}`).join('\n')}` : '',
    focus ? `They are asking about this step right now: ${focus}` : '',
  ];
  return lines.filter(Boolean).join('\n').slice(0, 4000);
}
