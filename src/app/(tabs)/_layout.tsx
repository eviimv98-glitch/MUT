import { Redirect } from 'expo-router';
import { View } from 'react-native';

import AppTabs from '@/components/app-tabs';
import { SosFab } from '@/components/sos-fab';
import { useJourneyStore } from '@/features/journey/store/journey-store';

export default function TabsLayout() {
  const onboarded = useJourneyStore((s) => s.onboarded);
  if (!onboarded) return <Redirect href="/onboarding" />;
  return (
    <View style={{ flex: 1 }}>
      <AppTabs />
      <SosFab />
    </View>
  );
}
