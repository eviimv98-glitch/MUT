import { useDeadlinesStore } from '@/features/deadlines/store/deadlines-store';
import type { Deadline } from '@/features/deadlines/types/deadline';
import { addDays, fromISO } from '@/features/journey/utils/dates';
import { getT } from '@/lib/i18n/strings';
import { cancelNotifications, ensureNotificationPermission, scheduleAt } from '@/lib/notifications';
import { track } from '@/lib/track';

const DAYS_BEFORE = [3, 1];
const HOUR = 9;

/** Saves the deadline and sets reminders 3 days and 1 day before, at 9:00. Returns whether reminders are on. */
export async function addDeadline(d: Pick<Deadline, 'date' | 'title' | 'action'>): Promise<{ id: string; reminders: boolean }> {
  const id = useDeadlinesStore.getState().add(d);
  track('deadline_added', { daysAhead: Math.round((fromISO(d.date).getTime() - Date.now()) / 86400000) });
  const allowed = await ensureNotificationPermission();
  if (!allowed) return { id, reminders: false };
  const l = getT().local;
  const ids: string[] = [];
  for (const days of DAYS_BEFORE) {
    const at = fromISO(addDays(d.date, -days));
    at.setHours(HOUR, 0, 0, 0);
    const nid = await scheduleAt(at, l.reminderTitle(days), `${d.title}: ${d.action}`, `/deadline/${id}`);
    if (nid) ids.push(nid);
  }
  useDeadlinesStore.getState().setNotifIDs(id, ids);
  return { id, reminders: true };
}

export async function removeDeadline(id: string) {
  const d = useDeadlinesStore.getState().items.find((x) => x.id === id);
  if (d) await cancelNotifications(d.notifIDs);
  useDeadlinesStore.getState().remove(id);
}
