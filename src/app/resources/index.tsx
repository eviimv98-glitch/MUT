import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import { ScreenHeader } from '@/components/screen-header';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { countryName } from '@/features/journey/utils/countries';
import { CATEGORIES } from '@/features/resources/utils/resources';
import { categoryLabel, categorySub } from '@/features/resources/utils/resources-es';
import { pick } from '@/lib/i18n/lang-store';

export default function ResourcesScreen() {
  const country = countryName(useJourneyStore((s) => s.profile.country));
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4">
      <BackHeader />
      <ScreenHeader title={pick('Help directory', 'Directorio de ayuda')} subtitle={pick(`Trusted places in ${country} and across the EU`, `Lugares de confianza en ${country} y en toda la UE`)} />
      <Card list>
        {CATEGORIES.map((c) => (
          <NavRow
            key={c.id}
            icon={c.icon as keyof typeof Ionicons.glyphMap}
            iconTone={c.id === 'mental' ? 'rose' : c.id === 'scams' ? 'warm' : 'sage'}
            title={categoryLabel(c.id, c.label)}
            sub={categorySub(c.id, c.sub)}
            onPress={() => router.push(`/resources/${c.id}`)}
          />
        ))}
      </Card>
    </ScrollView>
  );
}
