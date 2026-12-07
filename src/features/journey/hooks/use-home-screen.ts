import { useJourneyStore } from '@/features/journey/store/journey-store';
import { relativeLabel } from '@/features/journey/utils/dates';
import { allTasks, daysSinceArrival, journeyHeadline, stageIndex } from '@/features/journey/utils/schedule';

export function useHomeScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const d = daysSinceArrival(profile);
  const before = d < 0;
  const total = before ? 30 : d < 90 ? 90 : 365;
  const elapsed = before ? Math.max(0, 30 + d) : Math.min(total, d + 1);

  const open = allTasks(profile).filter((t) => !done[t.id]);
  const next = open[0];
  const upcoming = open.slice(1, 3).map((t) => ({ ...t, when: relativeLabel(t.due) }));
  const milestone = open.find((t) => t.essential && t.id !== next?.id) ?? open[1];

  return {
    profile,
    title: before ? `${-d} ${d === -1 ? 'day' : 'days'}` : `Day ${d + 1}`,
    subtitle: before ? 'until your departure' : `since you arrived in ${profile.city}`,
    progress: elapsed / total,
    progressLabel: `${elapsed} / ${total} days`,
    next,
    upcoming,
    headline: journeyHeadline(profile),
    milestone,
    stage: stageIndex(profile),
  };
}
