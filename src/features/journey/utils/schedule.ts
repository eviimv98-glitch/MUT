import type { Phase, PhaseID, Profile, TaskTemplate, TopicID } from '@/features/journey/types/journey';
import { cityName, COUNTRIES } from '@/features/journey/utils/countries';
import { addDays, daysBetween, formatDate, todayISO } from '@/features/journey/utils/dates';
import { JOURNEY_STAGES, PHASES, TASKS, TOPICS } from '@/features/journey/utils/plan-data';
import { PHASE_TITLES_ES, STAGE_LABELS_ES, TASKS_ES, TOPIC_LABELS_ES } from '@/features/journey/utils/plan-data-es';
import { getLang, pick } from '@/lib/i18n/lang-store';

export interface ResolvedTask extends TaskTemplate {
  due: string;
  localName?: string;
}

export function resolveTask(t: TaskTemplate, profile: Profile): ResolvedTask {
  const country = COUNTRIES[profile.country];
  const due = addDays(profile.arrival, t.offset);
  const localName = t.localKey ? country.local[t.localKey] : undefined;
  const fill = (s: string) =>
    s
      .replaceAll('{city}', cityName(profile.city))
      .replaceAll('{date}', formatDate(profile.arrival))
      .replaceAll('{local}', localName ?? '');
  const es = getLang() === 'es' ? TASKS_ES[t.id] : undefined;
  const text = es ? { ...es, noAppointment: t.noAppointment ? es.noAppointment : undefined } : {};
  const base = { ...t, ...text };
  return { ...base, title: fill(base.title), sub: fill(base.sub), due, localName };
}

export function allTasks(profile: Profile): ResolvedTask[] {
  return TASKS.map((t) => resolveTask(t, profile)).sort((a, b) => a.offset - b.offset);
}

export function findTask(id: string, profile: Profile): ResolvedTask | undefined {
  const t = TASKS.find((x) => x.id === id);
  return t ? resolveTask(t, profile) : undefined;
}

export function daysSinceArrival(profile: Profile): number {
  return daysBetween(profile.arrival, todayISO());
}

export function currentPhase(profile: Profile): Phase {
  const d = daysSinceArrival(profile);
  return PHASES.find((p) => d >= p.from && d <= p.to) ?? PHASES[0];
}

export function phaseTaskIDs(phase: PhaseID): string[] {
  return TASKS.filter((t) => t.phase === phase).map((t) => t.id);
}

export type PhaseStatus = 'done' | 'current' | 'later';

export function phaseStatus(phase: Phase, profile: Profile, done: Record<string, string>): PhaseStatus {
  const ids = phaseTaskIDs(phase.id);
  if (ids.every((id) => done[id])) return 'done';
  const d = daysSinceArrival(profile);
  if (d > phase.to) return 'current';
  if (d >= phase.from) return 'current';
  return 'later';
}

export function stageIndex(profile: Profile): number {
  const phase = currentPhase(profile).id;
  return JOURNEY_STAGES.findIndex((s) => s.phases.includes(phase));
}

export function journeyHeadline(profile: Profile): string {
  const d = daysSinceArrival(profile);
  const es = getLang() === 'es';
  if (d < 0) return es ? 'Preparándote' : 'Getting ready';
  if (d < 7) return es ? 'Recién llegada/o' : 'Just arrived';
  if (d < 30) return es ? `${Math.floor(d / 7)} semanas allí` : `${Math.floor(d / 7)} weeks in`;
  const months = Math.floor(d / 30);
  if (months < 12) return es ? `${months} ${months === 1 ? 'mes' : 'meses'} allí` : `${months} month${months === 1 ? '' : 's'} in`;
  return es ? 'Un año allí' : 'One year in';
}

export function phaseTitle(id: PhaseID): string {
  const p = PHASES.find((x) => x.id === id);
  return pick(p?.title ?? '', PHASE_TITLES_ES[id]);
}

export function topicLabel(id: TopicID): string {
  const t = TOPICS.find((x) => x.id === id);
  return pick(t?.label ?? '', TOPIC_LABELS_ES[id]);
}

export function stageLabel(i: number): string {
  return pick(JOURNEY_STAGES[i]?.label ?? '', STAGE_LABELS_ES[i]);
}
