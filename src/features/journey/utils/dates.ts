import { getT } from '@/lib/i18n/strings';

export function toISO(d: Date): string {
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function fromISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function todayISO(): string {
  return toISO(new Date());
}

export function addDays(iso: string, days: number): string {
  const d = fromISO(iso);
  d.setDate(d.getDate() + days);
  return toISO(d);
}

export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((fromISO(toIso).getTime() - fromISO(fromIso).getTime()) / 86400000);
}

export function formatDate(iso: string): string {
  const d = fromISO(iso);
  const c = getT().common;
  return c.fullDate(c.months[d.getMonth()], d.getDate(), d.getFullYear());
}

export function formatShort(iso: string): string {
  const d = fromISO(iso);
  const c = getT().common;
  return c.shortDate(c.months[d.getMonth()], d.getDate());
}

export function relativeLabel(iso: string): string {
  const diff = daysBetween(todayISO(), iso);
  const c = getT().common;
  if (diff < 0) return c.notDoneYet;
  if (diff === 0) return c.today;
  if (diff === 1) return c.tomorrow;
  if (diff < 14) return c.inDays(diff);
  if (diff < 60) return c.inWeeks(Math.round(diff / 7));
  return formatShort(iso);
}

export function timeAgo(ts: number): string {
  const mins = Math.max(1, Math.round((Date.now() - ts) / 60000));
  const c = getT().common;
  if (mins < 60) return c.minsAgo(mins);
  const hours = Math.round(mins / 60);
  if (hours < 24) return c.hoursAgo(hours);
  return c.daysAgo(Math.round(hours / 24));
}
