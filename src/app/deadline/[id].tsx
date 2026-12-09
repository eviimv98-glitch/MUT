import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { useDeadlinesStore } from '@/features/deadlines/store/deadlines-store';
import { removeDeadline } from '@/features/deadlines/utils/reminders';
import { daysBetween, formatDate, todayISO } from '@/features/journey/utils/dates';
import { confirmDelete } from '@/lib/confirm';
import { useT } from '@/lib/i18n/strings';

export default function DeadlineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const l = useT().local;
  const d = useDeadlinesStore((s) => s.items.find((x) => x.id === id));
  const toggleDone = useDeadlinesStore((s) => s.toggleDone);

  if (!d) {
    return (
      <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
        <BackHeader />
        <ScreenHeader title={l.deadlineScreen} subtitle={l.notFound} />
      </ScrollView>
    );
  }

  const left = daysBetween(todayISO(), d.date);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={d.title} subtitle={`${l.dueOn(formatDate(d.date))} · ${l.daysLeft(left)}`} />
      <Card>
        <T weight="semibold" className="text-[15px] text-accent">
          {l.whatToDo}
        </T>
        <T className="text-[16px] leading-[23px]">{d.action}</T>
      </Card>
      <View className="flex-row items-center gap-3">
        <IconCircle name={d.notifIDs.length ? 'notifications' : 'notifications-off-outline'} size="sm" tone={d.notifIDs.length ? 'teal' : 'rose'} />
        <T className="flex-1 text-[14px] leading-[19px] text-muted">{d.notifIDs.length ? l.remindersOn : l.remindersOff}</T>
      </View>
      <PillButton label={d.done ? l.markUndone : l.markDone} icon={d.done ? 'refresh' : 'checkmark'} full size="lg" onPress={() => toggleDone(d.id)} />
      <PillButton
        label={l.removeDeadline}
        icon="trash-outline"
        full
        tone="ghost"
        onPress={() =>
          confirmDelete({
            title: l.removeConfirm,
            confirmLabel: l.removeDeadline,
            onConfirm: () => {
              void removeDeadline(d.id);
              router.back();
            },
          })
        }
      />
    </ScrollView>
  );
}
