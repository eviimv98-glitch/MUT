import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';

type BackHeaderProps = {
  label?: string;
  right?: ReactNode;
  close?: boolean;
};

export function BackHeader({ label = 'Back', right, close }: BackHeaderProps) {
  return (
    <View className="flex-row items-center justify-between h-10">
      <Pressable onPress={() => router.back()} accessibilityLabel={close ? 'Close' : 'Back'}>
        <View className="flex-row items-center gap-1 h-10 pr-3">
          <Ionicons name={close ? 'close' : 'chevron-back'} size={20} color={Palette.teal} />
          <T weight="medium" className="text-[15px] text-accent">
            {close ? 'Close' : label}
          </T>
        </View>
      </Pressable>
      {right}
    </View>
  );
}
