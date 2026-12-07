import { View } from 'react-native';

import { Image } from '@/components/image';
import { T } from '@/components/text';
import type { AvatarKey } from '@/features/community/types/community';
import { cn } from '@/lib/cn';

const PHOTOS = {
  lena: require('@/assets/art/avatar-lena.jpg'),
  david: require('@/assets/art/avatar-david.jpg'),
  mai: require('@/assets/art/avatar-mai.jpg'),
};

type AvatarProps = { avatar: AvatarKey; name: string; size?: 'sm' | 'md' | 'lg' };

const SIZES = { sm: 'w-8 h-8', md: 'w-11 h-11', lg: 'w-16 h-16' };

export function Avatar({ avatar, name, size = 'md' }: AvatarProps) {
  const dim = SIZES[size];
  if (avatar === 'lena' || avatar === 'david' || avatar === 'mai') {
    return <Image source={PHOTOS[avatar]} className={cn('rounded-full', dim)} contentFit="cover" />;
  }
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <View className={cn('rounded-full items-center justify-center', dim, avatar === 'you' ? 'bg-accent' : 'bg-sage')}>
      <T weight="semibold" className={cn('text-[13px]', avatar === 'you' ? 'text-accent-foreground' : 'text-accent')}>
        {initials}
      </T>
    </View>
  );
}
