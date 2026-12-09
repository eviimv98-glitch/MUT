import { useState } from 'react';
import { View } from 'react-native';

import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { Choices } from '@/features/journey/components/choices';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { Profile } from '@/features/journey/types/journey';
import { useT } from '@/lib/i18n/strings';

/** Home card that asks for experience and the main worry, once, after the welcome. */
export function MoreAboutYou() {
  const m = useT().me;
  const asked = useJourneyStore((s) => s.profile.worry !== '');
  const updateProfile = useJourneyStore((s) => s.updateProfile);
  const [sector, setSector] = useState('');
  const [worry, setWorry] = useState<Profile['worry']>('');

  if (asked) return null;

  return (
    <Card>
      <View className="flex-row items-center gap-3">
        <IconCircle name="sparkles-outline" size="sm" />
        <T weight="bold" className="flex-1 text-[17px] leading-[22px]">
          {m.moreTitle}
        </T>
      </View>
      <Field label={m.sectorQ} value={sector} onChangeText={setSector} placeholder={m.sectorPlaceholder} autoCapitalize="sentences" />
      <Choices label={m.worryQ} options={m.worry} value={worry} skip={m.skip} onChange={setWorry} />
      <PillButton label={m.save} full onPress={() => updateProfile({ sector: sector.trim(), worry: worry || 'skip' })} />
    </Card>
  );
}
