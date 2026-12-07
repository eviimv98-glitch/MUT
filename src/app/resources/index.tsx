import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import { ScreenHeader } from '@/components/screen-header';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { COUNTRIES } from '@/features/journey/utils/countries';
import { CATEGORIES } from '@/features/resources/utils/resources';

export default function ResourcesScreen() {
  const country = useJourneyStore((s) => COUNTRIES[s.profile.country].name);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4">
      <BackHeader />
      <ScreenHeader title="Help directory" subtitle={`Trusted places in ${country} and across the EU`} />
      <Card list>
        {CATEGORIES.map((c) => (
          <NavRow
            key={c.id}
            icon={c.icon as keyof typeof Ionicons.glyphMap}
            iconTone={c.id === 'mental' ? 'rose' : c.id === 'scams' ? 'warm' : 'sage'}
            title={c.label}
            sub={c.sub}
            onPress={() => router.push(`/resources/${c.id}`)}
          />
        ))}
      </Card>
    </ScrollView>
  );
}
