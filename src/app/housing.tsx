import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { IconCircle } from '@/components/icon-circle';
import { NavRow } from '@/components/nav-row';
import { ScreenHeader } from '@/components/screen-header';
import { Segmented } from '@/components/segmented';
import { T } from '@/components/text';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { cityName } from '@/features/journey/utils/countries';
import { LinkList } from '@/features/links/components/link-list';
import { useHousingStore } from '@/features/links/store/housing-store';
import type { Budget, HousingType } from '@/features/links/types/links';
import { housingHelp, housingPortals } from '@/features/links/utils/links';
import { pick } from '@/lib/i18n/lang-store';
import { fadeIn } from '@/lib/motion';

const TYPES: HousingType[] = ['room', 'flat', 'short'];
const BUDGETS = ['500', '800', '1200', '0'] as const;

export default function HousingScreen() {
  const profile = useJourneyStore((s) => s.profile);
  const type = useHousingStore((s) => s.type);
  const budget = useHousingStore((s) => s.budget);
  const setType = useHousingStore((s) => s.setType);
  const setBudget = useHousingStore((s) => s.setBudget);
  const city = cityName(profile.city);
  const portals = housingPortals(profile.country, profile.city, type, budget);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={pick(`Find a home in ${city}`, `Buscar vivienda en ${city}`)} subtitle={pick('Real listings on trusted sites, already filtered for you.', 'Anuncios reales en webs de confianza, ya filtrados para ti.')} />

      <View className="gap-3">
        <T weight="semibold" className="text-[15px] text-accent">
          {pick('What are you looking for?', '¿Qué buscas?')}
        </T>
        <Segmented values={TYPES} labels={[pick('Room', 'Habitación'), pick('Flat', 'Piso'), pick('By months', 'Por meses')]} value={type} onChange={setType} />
        <T weight="semibold" className="text-[15px] text-accent">
          {pick('Maximum per month', 'Máximo al mes')}
        </T>
        <Segmented values={BUDGETS} labels={['500 €', '800 €', '1.200 €', pick('Any', 'Sin límite')]} value={String(budget) as (typeof BUDGETS)[number]} onChange={(v) => setBudget(Number(v) as Budget)} />
        <T className="text-[12px] text-muted">{pick('We remember your choice. Some sites ask you to set the price again once inside.', 'Guardamos tu elección. Algunas webs piden volver a poner el precio dentro.')}</T>
      </View>

      <Animated.View key={type + budget} entering={fadeIn} className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {pick(`Search in ${city}`, `Busca en ${city}`)}
        </T>
        <Card list>
          {portals.map((p) => (
            <NavRow key={p.name} icon="home-outline" title={p.name} sub={p.sub} onPress={() => WebBrowser.openBrowserAsync(p.url)} />
          ))}
        </Card>
      </Animated.View>

      <Card>
        <View className="flex-row gap-3">
          <IconCircle name="shield-checkmark-outline" size="sm" tone="rose" />
          <View className="flex-1 gap-1">
            <T weight="semibold" className="text-[15px]">
              {pick('Avoid scams', 'Evita estafas')}
            </T>
            <T className="text-[13px] leading-[18px] text-muted">
              {pick(
                'Never pay a deposit before seeing the place (in person or by live video) and signing a contract. Be wary of prices far below the rest, owners “abroad” and requests for Western Union or crypto.',
                'Nunca pagues una fianza sin ver la vivienda (en persona o por videollamada en directo) y sin firmar un contrato. Desconfía de precios muy por debajo del resto, de dueños “en el extranjero” y de pagos por Western Union o cripto.',
              )}
            </T>
          </View>
        </View>
      </Card>

      <View className="gap-2">
        <T weight="semibold" className="text-[17px] text-accent">
          {pick('Problems with your rent?', '¿Problemas con tu alquiler?')}
        </T>
        <LinkList links={housingHelp(profile.country)} />
        <Card list>
          <NavRow icon="book-outline" title={pick('Tenant rights and more help', 'Derechos del inquilino y más ayuda')} onPress={() => router.push('/resources/housing')} />
        </Card>
      </View>
    </ScrollView>
  );
}
