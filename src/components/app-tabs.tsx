import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useThemeColor } from 'heroui-native';

import { Palette } from '@/constants/theme';
import { useT } from '@/lib/i18n/strings';

// `disableAutomaticContentInsets` on EVERY Trigger: the screens pad themselves with the
// safe-area utility classes, so expo-router must not add a second inset on top.
export default function AppTabs() {
  const accent = useThemeColor('accent');
  const t = useT().me.tabs;
  return (
    <NativeTabs backgroundColor={Palette.card} tintColor={accent} indicatorColor={Palette.sage}>
      <NativeTabs.Trigger name="index" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>{t.today}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="plan" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>{t.path}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="mut" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>{t.mut}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="bubble.left.and.bubble.right.fill" md="chat" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="community" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>{t.community}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.3.fill" md="group" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
