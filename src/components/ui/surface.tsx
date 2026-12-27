import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

import { Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';
import { Txt } from './txt';

/** Elevated card surface (glass-card in the Glass theme). */
export function Card({ style, ...rest }: ViewProps) {
  const palette = useTheme();
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: palette.card,
          borderColor: palette.cardBorder,
          borderWidth: 1,
          borderRadius: Radius.lg,
        },
        palette.isGlass && styles.glassCard,
        style,
      ]}
    />
  );
}

/** Inset surface: chips, inputs, segmented tracks, secondary rows. */
export function Inset({
  style,
  radius = Radius.md,
  ...rest
}: ViewProps & { radius?: number }) {
  const palette = useTheme();
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: palette.inset,
          borderColor: palette.insetBorder,
          borderWidth: 1,
          borderRadius: radius,
        },
        style,
      ]}
    />
  );
}

type PillTone = 'success' | 'secondary' | 'warning' | 'muted';

export function Pill({
  label,
  tone = 'success',
  style,
}: {
  label: string;
  tone?: PillTone;
  style?: StyleProp<ViewStyle>;
}) {
  const palette = useTheme();
  const tones: Record<PillTone, { backgroundColor: string; color: string }> = {
    success: { backgroundColor: palette.successContainer, color: palette.onSuccessContainer },
    secondary: { backgroundColor: palette.secondary, color: palette.onSecondary },
    warning: { backgroundColor: palette.warningContainer, color: palette.onWarningContainer },
    muted: { backgroundColor: palette.container, color: palette.textSecondary },
  };
  return (
    <View style={[styles.pill, { backgroundColor: tones[tone].backgroundColor }, style]}>
      <Txt variant="labelSm" color={tones[tone].color} tabular>
        {label}
      </Txt>
    </View>
  );
}

type PrimaryButtonProps = PressableProps & {
  label: string;
  icon?: IconName;
  labelStyle?: StyleProp<import('react-native').TextStyle>;
};

export function PrimaryButton({ label, icon, style, labelStyle, ...rest }: PrimaryButtonProps) {
  const palette = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      style={({ pressed }) => [
        styles.primaryButton,
        { backgroundColor: pressed ? palette.primaryContainer : palette.primary },
        style as StyleProp<ViewStyle>,
      ]}>
      {icon ? <Icon name={icon} size={20} color={palette.onPrimary} /> : null}
      <Txt variant="labelLg" color={palette.onPrimary} style={labelStyle}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** Soft button used for light actions on cards. */
export function SoftButton({
  children,
  style,
  ...rest
}: PressableProps & { children: ReactNode }) {
  const palette = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      style={({ pressed }) => [
        styles.softButton,
        {
          backgroundColor: pressed ? palette.container : palette.control,
          borderColor: palette.controlBorder,
        },
        style as StyleProp<ViewStyle>,
      ]}>
      {children}
    </Pressable>
  );
}

/** Icon-only square button (header actions). */
export function IconButton({
  icon,
  color,
  active = false,
  size = 36,
  ...rest
}: PressableProps & { icon: IconName; color?: string; active?: boolean; size?: number }) {
  const palette = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      style={({ pressed }) => [
        styles.iconButton,
        {
          width: size,
          height: size,
          backgroundColor: active
            ? palette.primary
            : pressed
              ? palette.container
              : palette.control,
          borderColor: active ? palette.primary : palette.controlBorder,
        },
      ]}>
      <Icon name={icon} size={20} color={active ? palette.onPrimary : (color ?? palette.text)} />
    </Pressable>
  );
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  const palette = useTheme();
  return <View style={[{ height: 1, backgroundColor: palette.cardBorder }, style]} />;
}

export const sharedStyles = StyleSheet.create({
  cardPadding: { padding: Gutter.lg, gap: Gutter.md },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Gutter.sm },
  rowCenter: { flexDirection: 'row', alignItems: 'center', gap: Gutter.sm },
});

const styles = StyleSheet.create({
  glassCard: {
    shadowColor: '#000000',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  pill: {
    paddingHorizontal: Gutter.sm,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Gutter.sm,
    paddingHorizontal: Gutter.lg,
    paddingVertical: Gutter.md,
    borderRadius: Radius.md,
  },
  softButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.xs,
    paddingHorizontal: Gutter.md,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
    borderWidth: 1,
  },
});
