import type { Phase, PhaseID, Profile, TaskTemplate, TopicID } from '@/features/journey/types/journey';
import { localName as localTerm, placeName } from '@/features/journey/utils/countries';
import { addDays, daysBetween, formatDate, todayISO } from '@/features/journey/utils/dates';
import { PHASES, TASKS, TOPICS } from '@/features/journey/utils/plan-data';
import { getT } from '@/lib/i18n/strings';

export interface ResolvedTask extends TaskTemplate {
  due: string;
  phase: PhaseID;
  localName?: string;
}

function phaseForDay(d: number): PhaseID {
  return (PHASES.find((p) => d >= p.from && d <= p.to) ?? (d < 0 ? PHASES[0] : PHASES[PHASES.length - 1])).id;
}

function taskOffset(t: TaskTemplate, profile: Profile): number {
  return t.offsetFor ? t.offsetFor(profile) : t.offset;
}

/** Templates that apply to this person: no "find a home" when they have one, and so on. */
function tasksFor(profile: Profile): TaskTemplate[] {
  return TASKS.filter((t) => !t.show || t.show(profile));
}

export function resolveTask(t: TaskTemplate, profile: Profile): ResolvedTask {
  const offset = taskOffset(t, profile);
  const due = addDays(profile.arrival, offset);
  const localName = t.localKey ? localTerm(profile.country, t.localKey) : undefined;
  const fill = (s: string) =>
    s
      .replaceAll('{city}', placeName(profile))
      .replaceAll('{date}', formatDate(profile.arrival))
      .replaceAll('{local}', localName ?? '');
  const tr = getT().planContent.tasks[t.id];
  const text = tr ? { ...tr, noAppointment: t.noAppointment ? (tr.noAppointment ?? t.noAppointment) : undefined } : {};
  const base = { ...t, ...text };
  const nonEU = profile.eu !== 'yes';
  const steps = nonEU ? [...base.steps, ...(base.stepsNonEU ?? [])] : base.steps;
  const documents = nonEU ? [...base.documents, ...(base.documentsNonEU ?? [])] : base.documents;
  const sub = nonEU && base.subNonEU ? base.subNonEU : base.sub;
  return { ...base, steps, documents, offset, phase: phaseForDay(offset), title: fill(base.title), sub: fill(sub), due, localName };
}

export function allTasks(profile: Profile): ResolvedTask[] {
  return tasksFor(profile).map((t) => resolveTask(t, profile)).sort((a, b) => a.offset - b.offset);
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

export function phaseTaskIDs(phase: PhaseID, profile: Profile): string[] {
  return allTasks(profile).filter((t) => t.phase === phase).map((t) => t.id);
}

export type PhaseStatus = 'done' | 'current' | 'later';

export function phaseStatus(phase: Phase, profile: Profile, done: Record<string, string>): PhaseStatus {
  const ids = phaseTaskIDs(phase.id, profile);
  if (ids.every((id) => done[id])) return 'done';
  const d = daysSinceArrival(profile);
  if (d > phase.to) return 'current';
  if (d >= phase.from) return 'current';
  return 'later';
}

export function stageIndex(profile: Profile): number {
  const phase = currentPhase(profile).id;
  return PHASES.findIndex((p) => p.id === phase);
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
  return getT().planContent.stages[i] ?? PHASES[i]?.title.replace(' ', '\n') ?? '';
}
