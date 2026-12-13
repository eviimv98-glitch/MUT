import { router } from 'expo-router';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { NavRow } from '@/components/nav-row';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { Choices } from '@/features/journey/components/choices';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { CountryID } from '@/features/journey/types/journey';
import { COUNTRY_LIST, countryLanguage, countryName } from '@/features/journey/utils/countries';
import { formatDate } from '@/features/journey/utils/dates';
import { PlaceSearch } from '@/features/place/components/place-search';
import { bigCities } from '@/features/place/utils/big-cities';
import { confirmDelete } from '@/lib/confirm';
import { getT } from '@/lib/i18n/strings';

const NO_PLACE = { place: '', region: '', lat: null, lon: null, nearest: '' };

export default function AboutMeScreen() {
  const p = useJourneyStore((s) => s.profile);
  const updateProfile = useJourneyStore((s) => s.updateProfile);
  const clearAnswers = useJourneyStore((s) => s.clearAnswers);
  const m = getT().me;
  const s = getT().settings;
  const w = getT().world;
  const place = p.place ? { place: p.place, region: p.region, lat: p.lat, lon: p.lon, city: p.city, nearest: p.nearest } : null;

  const clear = () =>
    confirmDelete({ title: m.clearTitle, message: m.clearBody, confirmLabel: m.clearConfirm, onConfirm: clearAnswers });

  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-6" keyboardShouldPersistTaps="handled"
      bottomOffset={240}>
      <BackHeader />
      <ScreenHeader title={m.knowsTitle} subtitle={m.knowsSub} />

      <View className="gap-3">
        <Field label={m.nameLabel} value={p.name} onChangeText={(name) => updateProfile({ name })} autoCapitalize="words" />
        <Field label={m.originLabel} value={p.origin} onChangeText={(origin) => updateProfile({ origin })} autoCapitalize="words" />
        <Field label={s.dateOfBirth} value={p.birthDate} onChangeText={(birthDate) => updateProfile({ birthDate })} placeholder={s.ddMmYyyy} />
        <Field label={s.addressInEurope} value={p.address} onChangeText={(address) => updateProfile({ address })} placeholder={s.streetNumberPostcode} />
      </View>

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          {m.placeLabel}
        </T>
        <View className="gap-2">
          {COUNTRY_LIST.map((c) => (
            <OptionRow
              key={c.id}
              label={countryName(c.id)}
              sub={c.id === 'eu' ? w.generalGuide : undefined}
              selected={p.country === c.id}
              onPress={() => {
                if (c.id === p.country) return;
                const country = c.id as CountryID;
                const stillThere = bigCities(country).some((b) => b.name === p.city || (!!p.nearest && b.name === p.nearest));
                if (stillThere) {
                  updateProfile({ country });
                  return;
                }
                updateProfile({ country, city: c.cities[0], ...NO_PLACE });
              }}
            />
          ))}
        </View>
        <PlaceSearch key={p.country} country={p.country} value={place} onChange={(picked) => updateProfile(picked ?? { ...NO_PLACE, city: COUNTRY_LIST.find((c) => c.id === p.country)?.cities[0] ?? p.city })} />
      </View>

      <Card list>
        <NavRow icon="airplane-outline" title={s.arrivalDate} sub={formatDate(p.arrival)} onPress={() => router.push('/arrival-date')} />
      </Card>

      <View className="gap-5">
        <Choices label={m.housingQ} options={m.housing} value={p.housing} skip={m.skip} onChange={(housing) => updateProfile({ housing })} />
        <Choices label={m.workQ} options={m.work} value={p.work} skip={m.skip} onChange={(work) => updateProfile({ work })} />
        <Choices label={m.euQ} options={m.eu} value={p.eu} skip={m.skip} onChange={(eu) => updateProfile({ eu })} />
        <Choices label={m.budgetQ} options={m.budget} value={p.budget} skip={m.skip} onChange={(budget) => updateProfile({ budget })} />
        <Choices label={m.langQ(countryLanguage(p.country))} options={m.langLevel} value={p.langLevel} skip={m.skip} onChange={(langLevel) => updateProfile({ langLevel })} />
        <Field label={m.sectorQ} value={p.sector} onChangeText={(sector) => updateProfile({ sector })} placeholder={m.sectorPlaceholder} />
        <Choices label={m.worryQ} options={m.worry} value={p.worry} skip={m.skip} onChange={(worry) => updateProfile({ worry })} />
      </View>

      <PillButton label={m.clearAnswers} icon="trash-outline" tone="rose" full onPress={clear} />
    </KeyboardAwareScrollView>
  );
}
