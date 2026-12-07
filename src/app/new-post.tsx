import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { BackHeader } from '@/components/back-header';
import { Field } from '@/components/field';
import { PillButton } from '@/components/pill-button';
import { T } from '@/components/text';
import { useCommunityStore } from '@/features/community/store/community-store';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import { pick } from '@/lib/i18n/lang-store';

export default function NewPostScreen() {
  const addPost = useCommunityStore((s) => s.addPost);
  const name = useJourneyStore((s) => s.profile.name);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4" keyboardShouldPersistTaps="handled">
      <BackHeader close />
      <T weight="bold" className="text-[24px] text-accent" accessibilityRole="header">
        {pick('Ask the community', 'Pregunta a la comunidad')}
      </T>
      <Field label={pick('Your question', 'Tu pregunta')} value={title} onChangeText={setTitle} placeholder={pick('e.g. Where can I get a SIM card?', 'p. ej. ¿Dónde consigo una tarjeta SIM?')} autoFocus />
      <Field label={pick('A bit more detail', 'Un poco más de detalle')} value={body} onChangeText={setBody} placeholder={pick('What have you tried so far?', '¿Qué has probado hasta ahora?')} multiline />
      <T className="text-[12px] leading-[17px] text-muted">{pick('Never share passport numbers, your address or bank details in public.', 'Nunca compartas en público tu pasaporte, tu dirección ni datos bancarios.')}</T>
      <View className="h-2" />
      <PillButton
        label={pick('Post', 'Publicar')}
        size="lg"
        full
        disabled={!title.trim() || !body.trim()}
        onPress={() => {
          const id = addPost(title.trim(), body.trim(), name);
          router.replace(`/discussion/${id}`);
        }}
      />
    </KeyboardAwareScrollView>
  );
}
