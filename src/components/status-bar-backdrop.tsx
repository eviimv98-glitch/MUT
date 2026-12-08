import { useSegments } from 'expo-router';
import { View } from 'react-native';

// Sheets sit below the status bar, so they keep the dimmed backdrop above them.
const SHEETS = ['sos', 'arrival-date', 'new-post', 'info'];

/** A solid strip behind the clock, so scrolled content never runs under the status bar. */
export function StatusBarBackdrop() {
  const segments = useSegments();
  if (SHEETS.includes(segments[0] ?? '')) return null;
  return <View pointerEvents="none" className="absolute top-0 left-0 right-0 pt-safe bg-background" />;
}
