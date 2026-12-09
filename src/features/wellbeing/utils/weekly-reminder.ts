import { useWellbeingStore } from '@/features/wellbeing/store/wellbeing-store';
import { getT } from '@/lib/i18n/strings';
import { ensureNotificationPermission, scheduleWeekly } from '@/lib/notifications';

/** A gentle weekly nudge on Sunday at 19:00, set once. */
export async function ensureWeeklyCheckin() {
  if (useWellbeingStore.getState().reminderID) return;
  if (!(await ensureNotificationPermission())) return;
  const l = getT().local;
  const id = await scheduleWeekly(1, 19, l.notifTitle, l.notifBody, '/checkin');
  useWellbeingStore.getState().setReminderID(id);
}
