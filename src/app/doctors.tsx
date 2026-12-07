import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import { PillButton } from '@/components/pill-button';
import { ScreenHeader } from '@/components/screen-header';
import { T } from '@/components/text';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { cityName } from '@/features/journey/utils/countries';
import { LinkList } from '@/features/links/components/link-list';
import { careLines, nearbyCare, onlineCare } from '@/features/links/utils/links';
import { pick } from '@/lib/i18n/lang-store';

export default function DoctorsScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const city = cityName(profile.city);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={pick('Doctors and psychologists', 'Médicos y psicólogos')} subtitle={pick('Book near you or talk to someone online today.', 'Pide cita cerca o habla con alguien online hoy.')} />

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {pick(`Near you in ${city}`, `Cerca de ti en ${city}`)}
        </T>
        <LinkList links={nearbyCare(profile.country, profile.city)} />
      </View>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {pick('Online, from home', 'Online, desde casa')}
        </T>
        <LinkList links={onlineCare(profile.country)} />
      </View>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {pick('Need help now?', '¿Necesitas ayuda ya?')}
        </T>
        <Card>
          {careLines(profile.country).map((c) => (
            <View key={c.phone} className="flex-row items-center gap-3">
              <T className="flex-1 text-[14px]">{c.label}</T>
              <PillButton label={pick(`Call ${c.phone}`, `Llamar al ${c.phone}`)} icon="call-outline" size="sm" tone={c.phone === '112' ? 'rose' : 'sage'} onPress={() => Linking.openURL(`tel:${c.phone.replace(/\s/g, '')}`)} />
            </View>
          ))}
        </Card>
      </View>

      <Card list>
        <NavRow icon="heart-outline" iconTone="rose" title={pick('Mental health support', 'Apoyo emocional')} sub={pick('Free lines, groups and people who understand', 'Líneas gratuitas, grupos y gente que te entiende')} onPress={() => router.push('/resources/mental')} />
        <NavRow icon="medkit-outline" title={pick('More health resources', 'Más recursos de salud')} onPress={() => router.push('/resources/health')} />
      </Card>

      <T className="text-[12px] text-muted text-center leading-[15px]">
        {pick('MUT is not a medical service. In an emergency call 112.', 'MUT no es un servicio médico. En una emergencia llama al 112.')}
      </T>
    </ScrollView>
  );
}
