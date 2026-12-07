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
import { COUNTRIES, COUNTRY_LIST, cityName, countryName } from '@/features/journey/utils/countries';
import { formatDate } from '@/features/journey/utils/dates';
import { confirmDelete } from '@/lib/confirm';
import { LANGS, pick, useLangStore } from '@/lib/i18n/lang-store';

export default function SettingsScreen() {
  const journey = useJourneyStore();
  const resetCommunity = useCommunityStore((s) => s.resetCommunity);
  const { profile, updateProfile } = journey;
  const [showPlace, setShowPlace] = useState(false);
  const lang = useLangStore((s) => s.lang) ?? 'es';

  const exportData = () => {
    const { profile: p, done, contacts, saved, checkedDocs } = useJourneyStore.getState();
    Share.share({ title: pick('My MUT data', 'Mis datos de MUT'), message: JSON.stringify({ profile: p, done, checkedDocs, contacts, saved }, null, 2) });
  };

  const deleteAll = () =>
    confirmDelete({
      title: pick('Delete all my data?', '¿Borrar todos mis datos?'),
      message: pick('Your plan, progress, contacts and posts will be erased from this phone.', 'Tu plan, tu progreso, tus contactos y tus publicaciones se borrarán de este teléfono.'),
      confirmLabel: pick('Delete everything', 'Borrar todo'),
      onConfirm: () => {
        journey.resetAll();
        resetCommunity();
        router.replace('/onboarding');
        useLangStore.setState({ lang: null });
      },
    });

  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5" keyboardShouldPersistTaps="handled">
      <BackHeader />
      <ScreenHeader title={pick('Settings and privacy', 'Ajustes y privacidad')} subtitle={pick('Everything stays on this phone.', 'Todo se queda en este teléfono.')} />

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          Idioma · Language
        </T>
        {LANGS.map((l) => (
          <OptionRow key={l.id} label={l.label} selected={lang === l.id} onPress={() => useLangStore.getState().setLang(l.id)} />
        ))}
      </View>

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          {pick('My details', 'Mis datos')}
        </T>
        <T className="text-[12px] text-muted">{pick('Used to prepare your copy sheets for official forms.', 'Los usamos para preparar tus hojas para copiar en los formularios oficiales.')}</T>
        <Field label={pick('Name', 'Nombre')} value={profile.name} onChangeText={(name) => updateProfile({ name })} />
        <Field label={pick('Coming from', 'Vienes de')} value={profile.origin} onChangeText={(origin) => updateProfile({ origin })} />
        <Field label={pick('Date of birth', 'Fecha de nacimiento')} value={profile.birthDate} onChangeText={(birthDate) => updateProfile({ birthDate })} placeholder={pick('DD/MM/YYYY', 'DD/MM/AAAA')} />
        <Field label={pick('Address in Europe', 'Dirección en Europa')} value={profile.address} onChangeText={(address) => updateProfile({ address })} placeholder={pick('Street, number, postcode', 'Calle, número, código postal')} />
      </View>

      <Card list>
        <NavRow icon="location-outline" title={pick('Destination', 'Destino')} sub={`${cityName(profile.city)}, ${countryName(profile.country)}`} onPress={() => setShowPlace((s) => !s)} />
        <NavRow icon="airplane-outline" title={pick('Arrival date', 'Fecha de llegada')} sub={formatDate(profile.arrival)} onPress={() => router.push('/arrival-date')} />
      </Card>
      {showPlace ? (
        <View className="gap-2">
          {COUNTRY_LIST.map((c) => (
            <OptionRow key={c.id} label={countryName(c.id as CountryID)} selected={profile.country === c.id} onPress={() => updateProfile({ country: c.id as CountryID, city: c.cities[0] })} />
          ))}
          <T weight="medium" className="text-[13px] text-muted">
            {pick('City', 'Ciudad')}
          </T>
          <View className="flex-row flex-wrap gap-2">
            {COUNTRIES[profile.country].cities.map((city) => (
              <PillButton key={city} label={cityName(city)} size="sm" tone={profile.city === city ? 'teal' : 'ghost'} onPress={() => updateProfile({ city })} />
            ))}
          </View>
        </View>
      ) : null}

      <Card list>
        <NavRow icon="information-circle-outline" title={pick('Who we are', 'Quiénes somos')} onPress={() => router.push({ pathname: '/info', params: { topic: 'about' } })} />
        <NavRow icon="lock-closed-outline" title={pick('We do not sell your data', 'No vendemos tus datos')} onPress={() => router.push({ pathname: '/info', params: { topic: 'privacy' } })} />
        <NavRow icon="download-outline" title={pick('Export my data', 'Exportar mis datos')} sub={pick('Share a copy of everything you saved', 'Comparte una copia de todo lo que guardaste')} onPress={exportData} />
      </Card>

      <PillButton label={pick('Delete my data', 'Borrar mis datos')} icon="trash-outline" tone="rose" full onPress={deleteAll} />
    </KeyboardAwareScrollView>
  );
}
