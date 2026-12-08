import { router } from 'expo-router';
import { useState } from 'react';
import { Share, View } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { NavRow } from '@/components/nav-row';
import { OptionRow } from '@/components/option-row';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { SubscriptionCard } from '@/features/paywall/components/subscription-card';
import { privacyURL, termsURL } from '@/features/paywall/utils/legal-links';
import { useCommunityStore } from '@/features/community/store/community-store';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { CountryID } from '@/features/journey/types/journey';
import { COUNTRIES, COUNTRY_LIST, cityName, countryName } from '@/features/journey/utils/countries';
import { formatDate } from '@/features/journey/utils/dates';
import { confirmDelete } from '@/lib/confirm';
import { applyDirection } from '@/lib/i18n/direction';
import { type Lang, LANGS, useLang, useLangStore } from '@/lib/i18n/lang-store';
import { getT } from '@/lib/i18n/strings';

export default function SettingsScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const updateProfile = useJourneyStore((s) => s.updateProfile);
  const resetCommunity = useCommunityStore((s) => s.resetCommunity);
  const privacy = privacyURL();
  const [showPlace, setShowPlace] = useState(false);
  const lang = useLang();
  const chooseLang = (id: Lang) => {
    useLangStore.getState().setLang(id);
    applyDirection(id);
  };

  const exportData = () => {
    const { profile: p, done, contacts, saved, checkedDocs } = useJourneyStore.getState();
    Share.share({ title: getT().settings.myMutData, message: JSON.stringify({ profile: p, done, checkedDocs, contacts, saved }, null, 2) });
  };

  const deleteAll = () =>
    confirmDelete({
      title: getT().settings.deleteAllMyData,
      message: getT().settings.yourPlanProgressContacts,
      confirmLabel: getT().settings.deleteEverything,
      onConfirm: () => {
        useJourneyStore.getState().resetAll();
        resetCommunity();
        router.replace('/onboarding');
        useLangStore.setState({ lang: null });
      },
    });

  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5" keyboardShouldPersistTaps="handled">
      <BackHeader />
      <ScreenHeader title={getT().settings.settingsAndPrivacy} subtitle={getT().settings.everythingStaysOnThis} />

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          {getT().settings.language}
        </T>
        <T className="text-[13px] text-muted">{getT().settings.languageSub}</T>
        {LANGS.map((l) => (
          <OptionRow key={l.id} label={l.label} selected={lang === l.id} onPress={() => chooseLang(l.id)} />
        ))}
      </View>

      <SubscriptionCard />

      <View className="gap-3">
        <T weight="semibold" className="text-[17px] text-accent">
          {getT().settings.myDetails}
        </T>
        <T className="text-[13px] text-muted">{getT().settings.usedToPrepareYour}</T>
        <Field label={getT().settings.name} value={profile.name} onChangeText={(name) => updateProfile({ name })} />
        <Field label={getT().settings.comingFrom} value={profile.origin} onChangeText={(origin) => updateProfile({ origin })} />
        <Field label={getT().settings.dateOfBirth} value={profile.birthDate} onChangeText={(birthDate) => updateProfile({ birthDate })} placeholder={getT().settings.ddMmYyyy} />
        <Field label={getT().settings.addressInEurope} value={profile.address} onChangeText={(address) => updateProfile({ address })} placeholder={getT().settings.streetNumberPostcode} />
      </View>

      <Card list>
        <NavRow icon="location-outline" title={getT().settings.destination} sub={`${cityName(profile.city)}, ${countryName(profile.country)}`} onPress={() => setShowPlace((s) => !s)} />
        <NavRow icon="airplane-outline" title={getT().settings.arrivalDate} sub={formatDate(profile.arrival)} onPress={() => router.push('/arrival-date')} />
      </Card>
      {showPlace ? (
        <View className="gap-2">
          {COUNTRY_LIST.map((c) => (
            <OptionRow key={c.id} label={countryName(c.id as CountryID)} selected={profile.country === c.id} onPress={() => updateProfile({ country: c.id as CountryID, city: c.cities[0] })} />
          ))}
          <T weight="medium" className="text-[14px] text-muted">
            {getT().settings.city}
          </T>
          <View className="flex-row flex-wrap gap-2">
            {COUNTRIES[profile.country].cities.map((city) => (
              <PillButton key={city} label={cityName(city)} size="sm" tone={profile.city === city ? 'teal' : 'ghost'} onPress={() => updateProfile({ city })} />
            ))}
          </View>
        </View>
      ) : null}

      <Card list>
        <NavRow icon="information-circle-outline" title={getT().settings.whoWeAre} onPress={() => router.push({ pathname: '/info', params: { topic: 'about' } })} />
        <NavRow icon="lock-closed-outline" title={getT().settings.weDoNotSell} onPress={() => router.push({ pathname: '/info', params: { topic: 'privacy' } })} />
        {privacy ? (
          <NavRow icon="shield-checkmark-outline" title={getT().paywall.privacyPolicy} onPress={() => WebBrowser.openBrowserAsync(privacy)} />
        ) : null}
        <NavRow icon="document-text-outline" title={getT().paywall.terms} onPress={() => WebBrowser.openBrowserAsync(termsURL())} />
        <NavRow icon="download-outline" title={getT().settings.exportMyData} sub={getT().settings.shareACopyOf} onPress={exportData} />
      </Card>

      <PillButton label={getT().settings.deleteMyData} icon="trash-outline" tone="rose" full onPress={deleteAll} />
    </KeyboardAwareScrollView>
  );
}
