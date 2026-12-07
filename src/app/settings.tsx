import { router } from 'expo-router';
import { useState } from 'react';
import { Share, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { NavRow } from '@/components/nav-row';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { useCommunityStore } from '@/features/community/store/community-store';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { CountryID } from '@/features/journey/types/journey';
import { COUNTRIES, COUNTRY_LIST } from '@/features/journey/utils/countries';
import { formatDate } from '@/features/journey/utils/dates';
import { confirmDelete } from '@/lib/confirm';

export default function SettingsScreen() {
  const journey = useJourneyStore();
  const resetCommunity = useCommunityStore((s) => s.resetCommunity);
  const { profile, updateProfile } = journey;
  const [showPlace, setShowPlace] = useState(false);

  const exportData = () => {
    const { profile: p, done, contacts, saved, checkedDocs } = useJourneyStore.getState();
    Share.share({ title: 'My MUT data', message: JSON.stringify({ profile: p, done, checkedDocs, contacts, saved }, null, 2) });
  };

  const deleteAll = () =>
    confirmDelete({
      title: 'Delete all my data?',
      message: 'Your plan, progress, contacts and posts will be erased from this phone.',
      confirmLabel: 'Delete everything',
      onConfirm: () => {
        journey.resetAll();
        resetCommunity();
        router.replace('/onboarding');
      },
    });

  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5" keyboardShouldPersistTaps="handled">
      <BackHeader />
      <ScreenHeader title="Settings and privacy" subtitle="Everything stays on this phone." />

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          My details
        </T>
        <T className="text-[12px] text-muted">Used to prepare your copy sheets for official forms.</T>
        <Field label="Name" value={profile.name} onChangeText={(name) => updateProfile({ name })} />
        <Field label="Coming from" value={profile.origin} onChangeText={(origin) => updateProfile({ origin })} />
        <Field label="Date of birth" value={profile.birthDate} onChangeText={(birthDate) => updateProfile({ birthDate })} placeholder="DD/MM/YYYY" />
        <Field label="Address in Europe" value={profile.address} onChangeText={(address) => updateProfile({ address })} placeholder="Street, number, postcode" />
      </View>

      <Card list>
        <NavRow icon="location-outline" title="Destination" sub={`${profile.city}, ${COUNTRIES[profile.country].name}`} onPress={() => setShowPlace((s) => !s)} />
        <NavRow icon="airplane-outline" title="Arrival date" sub={formatDate(profile.arrival)} onPress={() => router.push('/arrival-date')} />
      </Card>
      {showPlace ? (
        <View className="gap-2">
          {COUNTRY_LIST.map((c) => (
            <OptionRow key={c.id} label={c.name} selected={profile.country === c.id} onPress={() => updateProfile({ country: c.id as CountryID, city: c.cities[0] })} />
          ))}
          <T weight="medium" className="text-[13px] text-muted">
            City
          </T>
          <View className="flex-row flex-wrap gap-2">
            {COUNTRIES[profile.country].cities.map((city) => (
              <PillButton key={city} label={city} size="sm" tone={profile.city === city ? 'teal' : 'ghost'} onPress={() => updateProfile({ city })} />
            ))}
          </View>
        </View>
      ) : null}

      <Card list>
        <NavRow icon="information-circle-outline" title="Who we are" onPress={() => router.push({ pathname: '/info', params: { topic: 'about' } })} />
        <NavRow icon="lock-closed-outline" title="We do not sell your data" onPress={() => router.push({ pathname: '/info', params: { topic: 'privacy' } })} />
        <NavRow icon="download-outline" title="Export my data" sub="Share a copy of everything you saved" onPress={exportData} />
      </Card>

      <PillButton label="Delete my data" icon="trash-outline" tone="rose" full onPress={deleteAll} />
    </KeyboardAwareScrollView>
  );
}
