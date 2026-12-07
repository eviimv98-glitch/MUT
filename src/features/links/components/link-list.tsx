import type { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';

import { Card } from '@/components/card';
import { NavRow } from '@/components/nav-row';
import type { LinkKind, OutLink } from '@/features/links/types/links';
import { pick } from '@/lib/i18n/lang-store';

const ICON: Record<LinkKind, keyof typeof Ionicons.glyphMap> = {
  info: 'information-circle-outline',
  form: 'download-outline',
  appointment: 'calendar-outline',
  doctor: 'medkit-outline',
  psych: 'chatbubbles-outline',
  video: 'videocam-outline',
};

const TONE: Record<LinkKind, 'sage' | 'teal' | 'rose' | 'warm'> = {
  info: 'sage',
  form: 'warm',
  appointment: 'sage',
  doctor: 'sage',
  psych: 'rose',
  video: 'sage',
};

const badge = (kind: LinkKind) => {
  if (kind === 'form') return pick('Form', 'Formulario');
  if (kind === 'appointment') return pick('Appointment', 'Cita');
  return undefined;
};

/** Outside links in one card, each opening in the in-app browser. */
export function LinkList({ links }: { links: OutLink[] }) {
  return (
    <Card list>
      {links.map((k) => (
        <NavRow key={k.url + k.title} icon={ICON[k.kind]} iconTone={TONE[k.kind]} title={k.title} sub={k.sub} badge={badge(k.kind)} onPress={() => WebBrowser.openBrowserAsync(k.url)} />
      ))}
    </Card>
  );
}
