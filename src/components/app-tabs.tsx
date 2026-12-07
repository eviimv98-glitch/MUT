import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useThemeColor } from 'heroui-native';

import { Palette } from '@/constants/theme';

// `disableAutomaticContentInsets` on EVERY Trigger: the screens pad themselves with the
// safe-area utility classes, so expo-router must not add a second inset on top.
export default function AppTabs() {
  const accent = useThemeColor('accent');
  return (
    <NativeTabs backgroundColor={Palette.card} tintColor={accent} indicatorColor={Palette.sage}>
      <NativeTabs.Trigger name="index" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="plan" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Plan</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="community" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Community</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.3.fill" md="group" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="help" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Help</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="questionmark.circle.fill" md="help" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
