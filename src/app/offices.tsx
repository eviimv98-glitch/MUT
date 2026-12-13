import * as WebBrowser from 'expo-web-browser';
import { ScrollView } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import { ScreenHeader } from '@/components/screen-header';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import type { OfficeKind } from '@/features/journey/types/journey';
import { OFFICE_LIST, officeMapsURL } from '@/features/search/utils/search-config';
import { useT } from '@/lib/i18n/strings';
import { track } from '@/lib/track';
import { placeName } from '@/features/journey/utils/countries';

const ICONS: Record<OfficeKind, 'home-outline' | 'id-card-outline' | 'shield-outline' | 'briefcase-outline' | 'medkit-outline' | 'chatbubbles-outline' | 'calculator-outline' | 'card-outline'> = {
  registration: 'home-outline',
  immigration: 'id-card-outline',
  social: 'shield-outline',
  employment: 'briefcase-outline',
  gp: 'medkit-outline',
  doctorLang: 'chatbubbles-outline',
  tax: 'calculator-outline',
  bank: 'card-outline',
};

export default function OfficesScreen() {
  const l = useT().local;
  const profile = useJourneyStore((s) => s.profile);
  const place = placeName(profile);
  const label = (k: OfficeKind) => (k === 'doctorLang' ? l.doctorLang(profile.motherTongue) : l.office[k]);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-5">
      <BackHeader />
      <ScreenHeader title={l.officesTitle} subtitle={l.officesSub(place)} />
      <Card list>
        {OFFICE_LIST.map((k) => (
          <NavRow
            key={k}
            icon={ICONS[k]}
            title={label(k)}
            sub={place}
            onPress={() => {
              track('office_opened', { office: k });
              void WebBrowser.openBrowserAsync(officeMapsURL(k, profile));
            }}
          />
        ))}
      </Card>
    </ScrollView>
  );
}
