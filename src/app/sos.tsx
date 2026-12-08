import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { Field } from '@/components/field';
import { IconCircle } from '@/components/icon-circle';
import { PillButton } from '@/components/pill-button';
import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { COUNTRIES, cityName, countryName } from '@/features/journey/utils/countries';
import { confirmDelete } from '@/lib/confirm';
import { itemIn, itemOut, itemReflow } from '@/lib/motion';
import { getT } from '@/lib/i18n/strings';

const call = (n: string) => Linking.openURL(`tel:${n.replace(/\s/g, '')}`);

export default function SosScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const contacts = useJourneyStore((s) => s.contacts);
  const addContact = useJourneyStore((s) => s.addContact);
  const removeContact = useJourneyStore((s) => s.removeContact);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const country = COUNTRIES[profile.country];

  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5" keyboardShouldPersistTaps="handled">
      <BackHeader close />
      <View className="gap-1.5">
        <T weight="bold" className="text-[26px] text-accent" accessibilityRole="header">
          {getT().sos.youAreNotAlone}
        </T>
        <T className="text-[14px] leading-[20px] text-muted">{getT().sos.takeABreathChoose}</T>
      </View>

      <Pressable onPress={() => call('112')} accessibilityRole="button" accessibilityLabel={getT().sos.call112Emergency}>
        <View className="h-16 rounded-full bg-rose flex-row items-center gap-4 px-5">
          <Ionicons name="call" size={22} color={Palette.white} />
          <View className="flex-1">
            <T weight="bold" className="text-[17px] text-accent-foreground">
              {getT().sos.call112}
            </T>
            <T className="text-[12px] text-accent-foreground/85">{getT().sos.emergencyPoliceAmbulanceFire}</T>
          </View>
        </View>
      </Pressable>

      <Card list>
        <SosRow icon="heart-outline" title={country.crisisName} sub={`${getT().sos.someoneToTalkTo} · ${country.crisisPhone}`} onPress={() => call(country.crisisPhone)} />
        <SosRow
          icon="flag-outline"
          title={profile.origin ? getT().sos.consulateOf(profile.origin) : getT().sos.yourConsulate}
          sub={getT().sos.findTheConsulateIn(countryName(profile.country))}
          onPress={() =>
            WebBrowser.openBrowserAsync(
              `https://www.google.com/search?q=${encodeURIComponent(getT().sos.consulateSearch(profile.origin, cityName(profile.city)))}`,
            )
          }
        />
      </Card>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {getT().sos.peopleYouTrust}
        </T>
        {contacts.length === 0 && !adding ? (
          <T className="text-[14px] text-muted">{getT().sos.addSomeoneYouCan}</T>
        ) : null}
        {contacts.length > 0 ? (
          <Card list>
            {contacts.map((c) => (
              <Animated.View key={c.id} entering={itemIn} exiting={itemOut} layout={itemReflow} className="flex-row items-center gap-3 py-3">
                <IconCircle name="person-outline" size="sm" />
                <View className="flex-1">
                  <T weight="medium" className="text-[14px]">
                    {c.name}
                  </T>
                  <T className="text-[13px] text-muted">{c.phone}</T>
                </View>
                <Pressable onPress={() => call(c.phone)} accessibilityLabel={getT().sos.call(c.name)}>
                  <View className="w-9 h-9 rounded-full bg-accent items-center justify-center">
                    <Ionicons name="call" size={15} color={Palette.white} />
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => confirmDelete({ title: getT().sos.remove(c.name), confirmLabel: getT().sos.remove2, onConfirm: () => removeContact(c.id) })}
                  accessibilityLabel={getT().sos.remove3(c.name)}>
                  <View className="w-9 h-9 items-center justify-center">
                    <Ionicons name="trash-outline" size={16} color={Palette.muted} />
                  </View>
                </Pressable>
              </Animated.View>
            ))}
          </Card>
        ) : null}
        {adding ? (
          <Card>
            <Field label={getT().sos.name} value={name} onChangeText={setName} placeholder={getT().sos.eGMum} autoFocus />
            <Field label={getT().sos.phone} value={phone} onChangeText={setPhone} placeholder="+57 300 000 0000" keyboardType="phone-pad" />
            <View className="flex-row gap-2">
              <PillButton label={getT().sos.cancel} tone="ghost" size="sm" onPress={() => setAdding(false)} />
              <PillButton
                label={getT().sos.saveContact}
                size="sm"
                disabled={!name.trim() || !phone.trim()}
                onPress={() => {
                  addContact(name.trim(), phone.trim());
                  setName('');
                  setPhone('');
                  setAdding(false);
                }}
              />
            </View>
          </Card>
        ) : (
          <PillButton label={getT().sos.addATrustedContact} icon="add" tone="sage" onPress={() => setAdding(true)} />
        )}
      </View>
    </KeyboardAwareScrollView>
  );
}

function SosRow({ icon, title, sub, onPress }: { icon: keyof typeof Ionicons.glyphMap; title: string; sub: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={title}>
      <View className="flex-row items-center gap-3 py-3.5">
        <IconCircle name={icon} />
        <View className="flex-1 gap-0.5">
          <T weight="medium" className="text-[15px]">
            {title}
          </T>
          <T className="text-[13px] text-muted">{sub}</T>
        </View>
        <Ionicons name="call-outline" size={17} color={Palette.teal} />
      </View>
    </Pressable>
  );
}
