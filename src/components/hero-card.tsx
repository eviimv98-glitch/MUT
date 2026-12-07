import type { ImageSourcePropType } from 'react-native';
import { View } from 'react-native';
import type { ReactNode } from 'react';

import { Image } from '@/components/image';
import { cn } from '@/lib/cn';

type HeroCardProps = {
  art: ImageSourcePropType;
  /** Art width as a share of the card, e.g. 0.5. */
  artShare?: number;
  artAspect: number;
  tone?: 'sand' | 'sage';
  children: ReactNode;
  footer?: ReactNode;
  /** Pin the art to the card's bottom edge instead of the top. */
  artBottom?: boolean;
};

/** Sand card with the seabird art bleeding off the right edge, content on the left. */
export function HeroCard({ art, artShare = 0.5, artAspect, tone = 'sand', children, footer, artBottom }: HeroCardProps) {
  return (
    <View className={cn('rounded-3xl overflow-hidden', tone === 'sand' ? 'bg-sand' : 'bg-sage/60')}>
      <Image
        source={art}
        contentFit="cover"
        style={{
          position: 'absolute',
          right: 0,
          top: artBottom ? undefined : 0,
          bottom: artBottom ? 0 : undefined,
          width: `${artShare * 100}%`,
          aspectRatio: artAspect,
        }}
      />
      <View className="p-5 gap-4">
        <View className="gap-2" style={{ width: `${(1 - artShare) * 100 + 6}%` }}>
          {children}
        </View>
        {footer}
      </View>
    </View>
  );
}
