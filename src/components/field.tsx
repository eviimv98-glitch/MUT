import { TextInput, View, type TextInputProps } from 'react-native';

import { T } from '@/components/text';
import { Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

type FieldProps = TextInputProps & { label?: string; multiline?: boolean };

/** Off-white input in the app's own font, matching the cards. */
export function Field({ label, multiline, ...rest }: FieldProps) {
  return (
    <View className="gap-1.5">
      {label ? (
        <T weight="medium" className="text-[14px] text-muted">
          {label}
        </T>
      ) : null}
      <TextInput
        placeholderTextColor={Palette.muted}
        selectionColor={Palette.teal}
        multiline={multiline}
        {...rest}
        className={cn(
          'font-dm text-[15px] text-foreground bg-surface border border-border rounded-2xl px-4',
          multiline ? 'min-h-28 py-3' : 'h-12 leading-none',
        )}
        style={multiline ? { textAlignVertical: 'top' } : undefined}
      />
    </View>
  );
}
