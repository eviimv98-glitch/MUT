import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { timing } from '@/lib/motion';

export function ProgressBar({ value }: { value: number }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.set(withTiming(Math.max(0, Math.min(1, value)), timing.draw));
  }, [value, v]);
  const style = useAnimatedStyle(() => ({ width: `${v.get() * 100}%` }));
  return (
    <View className="flex-1 h-2.5 rounded-full bg-sage overflow-hidden">
      <Animated.View className="h-full rounded-full bg-accent" style={style} />
    </View>
  );
}
