import { Art } from '@/components/art';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { T } from '@/components/text';
import { pick } from '@/lib/i18n/lang-store';


const COPY_ES: typeof COPY = {
  about: {
    title: 'Quiénes somos',
    body: [
      'MUT significa valor. Somos un equipo pequeño de personas que un día se mudaron solas a otro país y recuerdan lo que pesaron las primeras semanas.',
      'Hicimos el plan que nos habría gustado tener: un paso tranquilo cada vez, desde 30 días antes de irte hasta tu primer año.',
      'Nuestras guías son orientativas. Las normas cambian, así que confirma siempre con la oficina oficial. Si algo está mal, avísanos con “Esto no es correcto”.',
    ],
  },
  privacy: {
    title: 'No vendemos tus datos',
    body: [
      'Tu plan, tus datos y tus contactos de confianza se guardan solo en este teléfono.',
      'Nunca vendemos ni compartimos tu información. MUT no tiene anuncios.',
      'Puedes exportar una copia o borrarlo todo cuando quieras desde Ajustes y privacidad.',
    ],
  },
};

const COPY = {
  about: {
    title: 'Who we are',
    body: [
      'MUT means courage. We are a small team of people who once moved to a new country alone, and remember how heavy the first weeks felt.',
      'We built the plan we wished we had: one calm step at a time, from 30 days before you go to your first year.',
      'Our guides are orientative. Rules change, so always confirm with the official office. If something is wrong, tell us with “This is not correct”.',
    ],
  },
  privacy: {
    title: 'We do not sell your data',
    body: [
      'Your plan, your details and your trusted contacts are stored only on this phone.',
      'We never sell or share your information. There are no ads in MUT.',
      'You can export a copy or delete everything at any time from Settings and privacy.',
    ],
  },
};

export default function InfoScreen() {
  const { topic } = useLocalSearchParams<{ topic: 'about' | 'privacy' }>();
  const c = pick(COPY, COPY_ES)[topic === 'privacy' ? 'privacy' : 'about'];
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4">
      <BackHeader close />
      <Art kind="rest" size={110} />
      <T weight="bold" className="text-[24px] text-accent" accessibilityRole="header">
        {c.title}
      </T>
      {c.body.map((b) => (
        <T key={b} className="text-[15px] leading-[22px]">
          {b}
        </T>
      ))}
    </ScrollView>
  );
}
