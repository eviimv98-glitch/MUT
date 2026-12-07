import { Art } from '@/components/art';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { T } from '@/components/text';
import { getT } from '@/lib/i18n/strings';


export default function InfoScreen() {
  const { topic } = useLocalSearchParams<{ topic: 'about' | 'privacy' }>();
  const c = getT().info[topic === 'privacy' ? 'privacy' : 'about'];
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4">
      <BackHeader close />
      <Art kind="rest" size={110} />
      <T weight="bold" className="text-[24px] text-accent" accessibilityRole="header">
        {c.title}
      </T>
      {c.body.map((b) => (
        <T key={b} className="text-[15px] leading-[22px]">
          {b}
        </T>
      ))}
    </ScrollView>
  );
}
