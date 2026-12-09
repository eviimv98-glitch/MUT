import type { Profile } from '@/features/journey/types/journey';
import { cityName } from '@/features/journey/utils/countries';
import { allTasks, currentPhase } from '@/features/journey/utils/schedule';
import { getT } from '@/lib/i18n/strings';

/** Three questions that fit where the person is now. */
export function suggestions(profile: Profile, done: Record<string, string>, focusTitle?: string): string[] {
  const l = getT().local;
  const place = cityName(profile.place || profile.city);
  const phase = currentPhase(profile).id;
  const next = allTasks(profile).find((t) => !done[t.id]);
  const out: string[] = [];
  if (focusTitle) out.push(l.sStep(focusTitle));
  if (profile.work === 'looking') out.push(l.sJob(place));
  if (profile.housing === 'no' || profile.housing === 'temporary') out.push(l.sHome(place));
  if (profile.langLevel === 'none' || profile.langLevel === 'basic') out.push(l.sLanguage);
  if (profile.eu === 'no') out.push(l.sPermit);
  if (phase === 'before') out.push(l.sBefore);
  if (phase === 'week1') out.push(l.sRegister);
  if (phase === 'month1') out.push(l.sDoctor);
  if (phase === 'months23' || phase === 'year1') out.push(l.sLonely);
  if (next && !focusTitle) out.push(l.sStep(next.title));
  out.push(l.sNext);
  return [...new Set(out)].slice(0, 3);
}
