import { StatusBarBackdrop } from '@/components/status-bar-backdrop';
import '@/global.css';

import Constants from 'expo-constants';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import { HeroUINativeProvider } from 'heroui-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { Newly } from '@newly/sdk-react-native';

import { SubscriptionProvider } from '@/contexts/SubscriptionContext';
import { ThemeSwitchHost } from '@/components/theme-switch-host';
import { Palette } from '@/constants/theme';
import { hideExpoDeveloperUi } from '@/lib/dev-menu';
import generatedAnalytics from '@/lib/newly-analytics.json';
import { applyDirection, isRTLLang } from '@/lib/i18n/direction';
import { useLangStore } from '@/lib/i18n/lang-store';
import { useJourneyStore } from '@/features/journey/store/journey-store';
import '@/lib/notifications';
import { markAnalyticsStarted } from '@/lib/track';

type NewlyAnalyticsExtra = {
  newlyAnalyticsEnabled?: unknown;
  newlyAnalyticsSamplingRate?: unknown;
  newlyApiUrl?: unknown;
  newlyIngestKey?: unknown;
};

// Newly writes this project's own analytics settings into src/lib/newly-analytics.json,
// which ships empty. They are deliberately NOT in app.json `expo.extra`: everything under
// `extra` is a native input, so a per-project value there gives the project its own
// fingerprint and costs it a full native build instead of the shared pre-built shell.
// Projects scaffolded before the move still carry the four keys in `extra`, so that stays
// the fallback.
const generated = generatedAnalytics as {
  ingestKey?: string;
  apiUrl?: string;
  enabled?: boolean;
  samplingRate?: number | null;
};
const analyticsExtra = (Constants.expoConfig?.extra ?? {}) as NewlyAnalyticsExtra;
const analytics = generated.ingestKey
  ? {
      ingestKey: generated.ingestKey,
      apiUrl: generated.apiUrl,
      enabled: generated.enabled,
      sampling: generated.samplingRate,
    }
  : {
      ingestKey: analyticsExtra.newlyIngestKey,
      apiUrl: analyticsExtra.newlyApiUrl,
      enabled: analyticsExtra.newlyAnalyticsEnabled,
      sampling: analyticsExtra.newlyAnalyticsSamplingRate,
    };

const newlyIngestKey = typeof analytics.ingestKey === 'string' ? analytics.ingestKey : '';
const newlyApiUrl = typeof analytics.apiUrl === 'string' ? analytics.apiUrl : '';
const newlyAnalyticsSampling = typeof analytics.sampling === 'number' ? analytics.sampling : undefined;

// Expo's floating gear and developer menu belong to whoever is debugging Expo, not to
// the person looking at their own app. See src/lib/dev-menu.ts for why this is JS and
// not an app.json plugin option.
hideExpoDeveloperUi();

// Arabic lays out right-to-left; match the saved language before the first screen draws.
applyDirection();

// Nothing is sent until the person turns on anonymous usage data (welcome or Settings).
// The SDK has no off switch once started, so turning it off takes effect on the next launch.
function startAnalytics() {
  if (analytics.enabled === false || !newlyIngestKey || !newlyApiUrl) return;
  Newly.init({
    ingestKey: newlyIngestKey,
    apiUrl: newlyApiUrl,
    sampling: newlyAnalyticsSampling,
  });
  markAnalyticsStarted();
}

// Color scheme is driven by app.json `userInterfaceStyle` (automatic / light / dark) —
// set by the design system at lock time. Uniwind follows the system color scheme by
// default (adaptive themes), so the HeroUI/Uniwind design tokens switch light/dark on
// their own; we only mirror it into React Navigation's theme here.
//
// KeyboardProvider (react-native-keyboard-controller) is mounted once at the root so any
// screen can use KeyboardAwareScrollView / keyboard hooks for proper form handling — this
// is the keyboard library the design system mandates over RN's KeyboardAvoidingView. It is
// pre-baked into the scaffold (along with MMKV for persistence and Skia for charts) so the
// native module set is fixed up front and screen work hot-reloads without a native rebuild.
const MutTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: Palette.background, card: Palette.background, primary: Palette.teal, text: Palette.ink },
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'DMSans-Regular': require('@/assets/fonts/DMSans-Regular.ttf'),
    'DMSans-Medium': require('@/assets/fonts/DMSans-Medium.ttf'),
    'DMSans-SemiBold': require('@/assets/fonts/DMSans-SemiBold.ttf'),
    'DMSans-Bold': require('@/assets/fonts/DMSans-Bold.ttf'),
  });
  const lang = useLangStore((s) => s.lang);
  const allowAnalytics = useJourneyStore((s) => s.analytics);
  useEffect(() => {
    if (allowAnalytics) startAnalytics();
  }, [allowAnalytics]);
  // A tapped reminder opens its deadline or the weekly check-in.
  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener((r) => {
      const url = r.notification.request.content.data?.url;
      if (typeof url === 'string') router.push(url as never);
    });
    return () => sub.remove();
  }, []);
  if (!fontsLoaded) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1, direction: isRTLLang(lang ?? undefined) ? 'rtl' : 'ltr' }}>
      <KeyboardProvider>
        <HeroUINativeProvider>
          <SubscriptionProvider>
          <ThemeProvider value={MutTheme}>
            <ThemeSwitchHost>
              <Stack key={lang ?? 'none'} screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Palette.background } }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="onboarding" options={{ gestureEnabled: false, animation: 'fade' }} />
                <Stack.Screen name="sos" options={{ presentation: 'modal' }} />
                <Stack.Screen name="arrival-date" options={{ presentation: 'modal' }} />
                <Stack.Screen name="paywall" options={{ gestureEnabled: false, animation: 'fade' }} />
              </Stack>
              <StatusBarBackdrop />
            </ThemeSwitchHost>
          </ThemeProvider>
          </SubscriptionProvider>
        </HeroUINativeProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
