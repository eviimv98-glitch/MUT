import { Switch } from 'heroui-native';
import { View } from 'react-native';

import { Card } from '@/components/card';
import { T } from '@/components/text';
import { useT } from '@/lib/i18n/strings';

interface AnalyticsToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

/** The opt-in line for anonymous usage data. Off unless the person turns it on. */
export function AnalyticsToggle({ value, onChange }: AnalyticsToggleProps) {
  const m = useT().me;
  return (
    <Card>
      <View className="flex-row items-center gap-3">
        <View className="flex-1 gap-0.5">
          <T weight="medium" className="text-[15px]">
            {m.analytics}
          </T>
          <T className="text-[13px] text-muted">{m.analyticsSub}</T>
        </View>
        <Switch isSelected={value} onSelectedChange={onChange} accessibilityLabel={m.analytics} />
      </View>
    </Card>
  );
}
