import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { Presets } from 'react-native-pulsar';

import { Avatar } from '@/components/avatar';
import { Card } from '@/components/card';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useCommunityStore } from '@/features/community/store/community-store';
import type { Person } from '@/features/community/types/community';
import { personBio, roleLabel } from '@/features/community/utils/seed-es';
import { tongueLabel } from '@/lib/i18n/strings';
import { pick } from '@/lib/i18n/lang-store';

type PersonCardProps = { person: Person; full?: boolean };

export function PersonCard({ person, full }: PersonCardProps) {
  const connected = useCommunityStore((s) => s.connected.includes(person.id));
  const toggleConnect = useCommunityStore((s) => s.toggleConnect);
  return (
    <Card>
      <View className="flex-row items-center gap-2.5">
        <Avatar avatar={person.author.avatar} name={person.author.name} size={full ? 'md' : 'sm'} />
        <View className="flex-1">
          <T weight="medium" className="text-[13px]" numberOfLines={1}>
            {person.author.name}
          </T>
          <T className="text-[11px] text-muted">{roleLabel(person.author.role)}</T>
        </View>
        <Pressable
          onPress={() => {
            if (!connected) Presets.System.notificationSuccess();
            toggleConnect(person.id);
          }}
          accessibilityRole="button"
          accessibilityLabel={connected ? pick(`Stop following ${person.author.name}`, `Dejar de seguir a ${person.author.name}`) : pick(`Connect with ${person.author.name}`, `Conectar con ${person.author.name}`)}>
          <View className={connected ? 'w-9 h-9 rounded-full bg-accent items-center justify-center' : 'w-9 h-9 rounded-full bg-sage items-center justify-center'}>
            <Ionicons name={connected ? 'checkmark' : 'person-add-outline'} size={16} color={connected ? Palette.white : Palette.teal} />
          </View>
        </Pressable>
      </View>
      {full ? (
        <View className="gap-1">
          <T className="text-[13px] leading-[18px]">{personBio(person.id, person.bio)}</T>
          <T className="text-[11px] text-muted">{pick('Speaks', 'Habla')} {person.languages.map(tongueLabel).join(', ')}</T>
        </View>
      ) : null}
      <T className="text-[11px] text-muted">{person.shared} {pick('shared interests', 'intereses en común')}</T>
    </Card>
  );
}
