import { FlatList, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { T } from '@/components/text';
import { PersonCard } from '@/features/community/components/person-card';
import { PEOPLE } from '@/features/community/utils/seed';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { cityName } from '@/features/journey/utils/countries';
import { pick } from '@/lib/i18n/lang-store';

export default function PeopleScreen() {
  const city = useJourneyStore((s) => s.profile.city);
  return (
    <FlatList
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-3"
      data={PEOPLE}
      keyExtractor={(p) => p.id}
      ListHeaderComponent={
        <View className="gap-2 pb-2">
          <BackHeader />
          <T weight="bold" className="text-[26px] text-accent" accessibilityRole="header">
            {pick(`People in ${cityName(city)}`, `Gente en ${cityName(city)}`)}
          </T>
          <T className="text-[13px] text-muted">{pick('Volunteers are verified by our team. Meet in public places the first time.', 'Nuestro equipo verifica al voluntariado. La primera vez, queda en un lugar público.')}</T>
        </View>
      }
      renderItem={({ item }) => <PersonCard person={item} full />}
    />
  );
}
