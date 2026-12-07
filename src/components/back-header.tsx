import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { useT } from '@/lib/i18n/strings';
import { flip } from '@/lib/i18n/flip';

type BackHeaderProps = {
  label?: string;
  right?: ReactNode;
  close?: boolean;
};

export function BackHeader({ label, right, close }: BackHeaderProps) {
  const c = useT().common;
  return (
    <View className="flex-row items-center justify-between h-10">
      <Pressable onPress={() => router.back()} accessibilityLabel={close ? c.close : c.back}>
        <View className="flex-row items-center gap-1 h-10 pr-3">
          <Ionicons name={close ? 'close' : 'chevron-back'} size={20} color={Palette.teal} style={close ? undefined : flip()} />
          <T weight="medium" className="text-[15px] text-accent">
            {close ? c.close : (label ?? c.back)}
          </T>
        </View>
      </Pressable>
      {right}
    </View>
  );
}
