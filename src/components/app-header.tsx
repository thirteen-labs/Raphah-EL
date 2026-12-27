import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { IconButton } from './ui/surface';
import { Txt } from './ui/txt';

export function BrandMark({ size = 32 }: { size?: number }) {
  const palette = useTheme();
  return (
    <View
      style={[
        styles.mark,
        { width: size, height: size, backgroundColor: palette.primary },
      ]}>
      <Svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
        <Path
          d="M4 17l5-6 4 4 7-9"
          stroke={palette.onPrimary}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M16 6h4v4"
          stroke={palette.onPrimary}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export function AppHeader() {
  const palette = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const onSettings = pathname === '/settings';

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: palette.header, borderBottomColor: palette.headerBorder },
      ]}>
      <View style={styles.brand}>
        <BrandMark />
        <Txt variant="headline">Raphah-EL</Txt>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Active wallet"
          onPress={() => router.navigate('/wallet')}
          style={[
            styles.addressChip,
            { backgroundColor: palette.inset, borderColor: palette.insetBorder },
          ]}>
          <View style={[styles.dot, { backgroundColor: palette.statusDot }]} />
          <Txt variant="monoSm" tabular>
            0x71C...9A4E
          </Txt>
        </Pressable>

        <IconButton icon="qr" accessibilityLabel="Scan QR code" />

        <IconButton
          icon="settings"
          active={onSettings}
          accessibilityLabel="Settings"
          onPress={() => router.navigate('/settings')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
    paddingHorizontal: Gutter.lg,
    paddingVertical: Gutter.md,
    borderBottomWidth: 1,
    zIndex: 20,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.sm,
    flexShrink: 1,
  },
  mark: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.sm,
  },
  addressChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.xs,
    paddingHorizontal: Gutter.sm,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
