import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';
import { Txt, type TextVariant } from './txt';

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  icon?: IconName;
};

type SegmentedProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** `boxed`: active tab uses the surface fill. `primary`: active tab uses the primary color. */
  variant?: 'boxed' | 'primary';
  labelVariant?: TextVariant;
  dense?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  variant = 'boxed',
  labelVariant = 'labelMd',
  dense = false,
  style,
  accessibilityLabel,
}: SegmentedProps<T>) {
  const palette = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.track,
        {
          backgroundColor: palette.inset,
          borderColor: palette.insetBorder,
          padding: Gutter.xs,
          gap: Gutter.xs,
        },
        style,
      ]}>
      {options.map((option) => {
        const active = option.value === value;
        const isPrimary = variant === 'primary';
        const backgroundColor = active
          ? isPrimary
            ? palette.primary
            : palette.activeSegment
          : 'transparent';
        const color = active
          ? isPrimary
            ? palette.onPrimary
            : palette.text
          : palette.textSecondary;
        return (
          <Pressable
            key={option.value}
            role="tab"
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            style={[
              styles.item,
              dense ? styles.itemDense : null,
              {
                backgroundColor,
                borderColor: active && !isPrimary ? palette.activeSegmentBorder : 'transparent',
                borderWidth: active && !isPrimary ? 1 : 0,
              },
            ]}>
            {option.icon ? <Icon name={option.icon} size={14} color={color} /> : null}
            <Txt variant={labelVariant} color={color} style={styles.itemLabel} numberOfLines={1}>
              {option.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Gutter.xs,
    paddingVertical: Gutter.sm,
    paddingHorizontal: Gutter.md,
    borderRadius: Radius.sm,
  },
  itemDense: {
    paddingVertical: Gutter.xs,
    paddingHorizontal: Gutter.xs,
  },
  itemLabel: {
    textAlign: 'center',
  },
});
