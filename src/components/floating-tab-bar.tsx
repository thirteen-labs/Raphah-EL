import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './ui/icon';
import { Txt } from './ui/txt';

const TABS: { name: string; label: string; icon: IconName }[] = [
  { name: 'index', label: 'Portfolio', icon: 'portfolio' },
  { name: 'trade', label: 'Trade', icon: 'trade' },
  { name: 'bots', label: 'Bots', icon: 'bots' },
  { name: 'wallet', label: 'Wallet', icon: 'wallet' },
];

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

export function FloatingTabBar({ state, emitter, navigateToTab, insets }: TabBarProps) {
  const palette = useTheme();
  const activeRouteName = state.routes[state.index]?.name;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, Gutter.lg) }]}>
      <View
        style={[
          styles.bar,
          {
            backgroundColor: palette.nav,
            borderColor: palette.navBorder,
            borderWidth: palette.isGlass ? 1 : 0,
          },
          palette.isGlass && styles.glassNav,
        ]}>
        {TABS.map((tab) => {
          const route = state.routes.find((item) => item.name === tab.name);
          if (!route) return null;
          const focused = activeRouteName === tab.name;
          const color = focused ? palette.onPrimary : palette.navInactive;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={tab.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={tab.label}
              onPress={onPress}
              style={[
                styles.tab,
                { backgroundColor: focused ? palette.primary : 'transparent' },
              ]}>
              <Icon name={tab.icon} size={18} color={color} />
              <Txt variant="labelSm" color={color}>
                {tab.label}
              </Txt>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingHorizontal: Gutter.lg,
  },
  bar: {
    width: '100%',
    maxWidth: 358,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.xs,
    padding: Gutter.xs,
    borderRadius: Radius.pill,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  glassNav: {
    shadowOpacity: 0.45,
    shadowRadius: 18,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Gutter.xs,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.pill,
  },
});
