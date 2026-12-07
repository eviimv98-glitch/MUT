import { View } from 'react-native';
import type { ReactNode } from 'react';

import { Art, type ArtKind } from '@/components/art';
import { cn } from '@/lib/cn';

type HeroCardProps = {
  art: ArtKind;
  /** Art width as a share of the card, e.g. 0.5. */
  artShare?: number;
  tone?: 'sand' | 'sage';
  children: ReactNode;
  footer?: ReactNode;
};

/** Soft pink (or pale green) card with the app's illustration on the right, content on the left. */
export function HeroCard({ art, artShare = 0.4, tone = 'sand', children, footer }: HeroCardProps) {
  return (
    <View className={cn('rounded-3xl overflow-hidden', tone === 'sand' ? 'bg-sand' : 'bg-sage')}>
      <View className="p-5 gap-4">
        <View className="flex-row items-center gap-2">
          <View className="flex-1 gap-2">{children}</View>
          <View style={{ width: `${artShare * 100}%`, alignItems: 'center' }}>
            <Art kind={art} size={120} />
          </View>
        </View>
        {footer}
      </View>
    </View>
  );
}
