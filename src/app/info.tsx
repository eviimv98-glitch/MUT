import { useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Image } from '@/components/image';
import { T } from '@/components/text';

const ART = require('@/assets/art/bird-rest.png');

const COPY = {
  about: {
    title: 'Who we are',
    body: [
      'MUT means courage. We are a small team of people who once moved to a new country alone, and remember how heavy the first weeks felt.',
      'We built the plan we wished we had: one calm step at a time, from 30 days before you go to your first year.',
      'Our guides are orientative. Rules change, so always confirm with the official office. If something is wrong, tell us with “This is not correct”.',
    ],
  },
  privacy: {
    title: 'We do not sell your data',
    body: [
      'Your plan, your details and your trusted contacts are stored only on this phone.',
      'We never sell or share your information. There are no ads in MUT.',
      'You can export a copy or delete everything at any time from Settings and privacy.',
    ],
  },
};

export default function InfoScreen() {
  const { topic } = useLocalSearchParams<{ topic: 'about' | 'privacy' }>();
  const c = COPY[topic === 'privacy' ? 'privacy' : 'about'];
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4">
      <BackHeader close />
      <Image source={ART} contentFit="contain" className="w-1/2 aspect-[429/283]" />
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
