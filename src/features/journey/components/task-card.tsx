import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import type { ResolvedTask } from '@/features/journey/utils/schedule';

type TaskCardProps = { task: ResolvedTask; done: boolean; badge?: string };

export function TaskCard({ task, done, badge }: TaskCardProps) {
  return (
    <Card list>
      <NavRow
        icon={task.icon.ion as keyof typeof Ionicons.glyphMap}
        title={task.title}
        sub={task.sub}
        badge={badge}
        done={done}
        onPress={() => router.push(`/task/${task.id}`)}
      />
    </Card>
  );
}
