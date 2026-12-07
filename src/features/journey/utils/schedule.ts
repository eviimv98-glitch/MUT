import type { Phase, PhaseID, Profile, TaskTemplate, TopicID } from '@/features/journey/types/journey';
import { cityName, COUNTRIES } from '@/features/journey/utils/countries';
import { addDays, daysBetween, formatDate, todayISO } from '@/features/journey/utils/dates';
import { JOURNEY_STAGES, PHASES, TASKS, TOPICS } from '@/features/journey/utils/plan-data';
import { getT } from '@/lib/i18n/strings';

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
  const tr = getT().planContent.tasks[t.id];
  const text = tr ? { ...tr, noAppointment: t.noAppointment ? (tr.noAppointment ?? t.noAppointment) : undefined } : {};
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
  const p = getT().plan;
  if (d < 0) return p.headlineReady;
  if (d < 7) return p.headlineArrived;
  if (d < 30) return p.headlineWeeks(Math.floor(d / 7));
  const months = Math.floor(d / 30);
  if (months < 12) return p.headlineMonths(months);
  return p.headlineYear;
}

export function phaseTitle(id: PhaseID): string {
  const p = PHASES.find((x) => x.id === id);
  return getT().planContent.phases[id] ?? p?.title ?? '';
}

export function topicLabel(id: TopicID): string {
  const t = TOPICS.find((x) => x.id === id);
  return getT().planContent.topics[id] ?? t?.label ?? '';
}

export function stageLabel(i: number): string {
  return getT().planContent.stages[i] ?? JOURNEY_STAGES[i]?.label ?? '';
}
