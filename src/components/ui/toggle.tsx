import { Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type ToggleProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel?: string;
};

/** Switch that matches the design: 44x24 track with a 16px thumb. */
export function Toggle({ value, onValueChange, accessibilityLabel }: ToggleProps) {
  const palette = useTheme();
  return (
    <Pressable
      role="switch"
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      aria-checked={value}
      hitSlop={8}
      onPress={() => onValueChange(!value)}
      style={[
        styles.track,
        {
          backgroundColor: value ? palette.toggleOnTrack : palette.container,
          borderColor: palette.containerBorder,
          borderWidth: value ? 0 : 1,
        },
      ]}>
      <View
        style={[
          styles.thumb,
          {
            backgroundColor: value ? palette.toggleOnThumb : palette.textSecondary,
            transform: [{ translateX: value ? 20 : 0 }],
          },
        ]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 44,
    height: 24,
    borderRadius: 12,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'flex-start',
    flexShrink: 0,
  },
  thumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});
