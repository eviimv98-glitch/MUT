import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { TOPICS } from '@/features/journey/utils/plan-data';
import { allTasks, topicLabel } from '@/features/journey/utils/schedule';
import { pick } from '@/lib/i18n/lang-store';

export function ByTopic() {
  const profile = useJourneyStore((s) => s.profile);
  const done = useJourneyStore((s) => s.done);
  const tasks = allTasks(profile);
  return (
    <View className="gap-5">
      {TOPICS.map((topic) => {
        const items = tasks.filter((t) => t.topic === topic.id);
        if (items.length === 0) return null;
        return (
          <View key={topic.id} className="gap-2">
            <View className="flex-row items-center gap-2">
              <Ionicons name={topic.ion as keyof typeof Ionicons.glyphMap} size={16} color={Palette.teal} />
              <T weight="semibold" className="text-[15px]">
                {topicLabel(topic.id)}
              </T>
              <T className="text-[11px] text-muted">
                {pick(`${items.filter((t) => done[t.id]).length} of ${items.length} done`, `${items.filter((t) => done[t.id]).length} de ${items.length} hechos`)}
              </T>
            </View>
            <Card list>
              {items.map((t) => (
                <NavRow
                  key={t.id}
                  icon={t.icon.ion as keyof typeof Ionicons.glyphMap}
                  title={t.title}
                  sub={t.sub}
                  done={!!done[t.id]}
                  onPress={() => router.push(`/task/${t.id}`)}
                />
              ))}
            </Card>
          </View>
        );
      })}
    </View>
  );
}
