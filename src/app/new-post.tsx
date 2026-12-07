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
import { getT } from '@/lib/i18n/strings';

export default function NewPostScreen() {
  const addPost = useCommunityStore((s) => s.addPost);
  const name = useJourneyStore((s) => s.profile.name);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  return (
    <KeyboardAwareScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-4 gap-4" keyboardShouldPersistTaps="handled">
      <BackHeader close />
      <T weight="bold" className="text-[24px] text-accent" accessibilityRole="header">
        {getT().community.askTheCommunity}
      </T>
      <Field label={getT().community.yourQuestion} value={title} onChangeText={setTitle} placeholder={getT().community.eGWhereCan} autoFocus />
      <Field label={getT().community.aBitMoreDetail} value={body} onChangeText={setBody} placeholder={getT().community.whatHaveYouTried} multiline />
      <T className="text-[13px] leading-[17px] text-muted">{getT().community.neverSharePassportNumbers}</T>
      <View className="h-2" />
      <PillButton
        label={getT().community.post}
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
