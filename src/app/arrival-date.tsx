import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { DateStepper } from '@/features/journey/components/date-stepper';
import { useJourneyStore } from '@/features/journey/store/journey-store';

export default function ArrivalDateScreen() {
  const arrival = useJourneyStore((s) => s.profile.arrival);
  const updateProfile = useJourneyStore((s) => s.updateProfile);
  const [value, setValue] = useState(arrival);
  return (
    <View className="flex-1 bg-background px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader close />
      <View className="gap-1.5">
        <T weight="bold" className="text-[24px] text-accent" accessibilityRole="header">
          Your arrival date
        </T>
        <T className="text-[14px] text-muted">Flights change. Your plan moves with it.</T>
      </View>
      <DateStepper value={value} onChange={setValue} />
      <View className="flex-1" />
      <PillButton
        label="Save date"
        size="lg"
        full
        onPress={() => {
          updateProfile({ arrival: value });
          router.back();
        }}
      />
    </View>
  );
}
