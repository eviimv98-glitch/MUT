/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#133B36',
    background: '#F5EDE2',
    backgroundElement: '#FAF5EF',
    backgroundSelected: '#DCDFCC',
    textSecondary: '#5E6B66',
  },
  dark: {
    text: '#133B36',
    background: '#F5EDE2',
    backgroundElement: '#FAF5EF',
    backgroundSelected: '#DCDFCC',
    textSecondary: '#5E6B66',
  },
} as const;

/** Native-prop colours (icons, switches, Skia) mirroring the tokens in global.css. */
export const Palette = {
  teal: '#12474A',
  ink: '#133B36',
  muted: '#5E6B66',
  sage: '#DCDFCC',
  sageStrong: '#A9B5A3',
  sand: '#F1E8D9',
  card: '#FAF5EF',
  warm: '#D98C6B',
  rose: '#C86B6B',
  white: '#FFFFFF',
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
