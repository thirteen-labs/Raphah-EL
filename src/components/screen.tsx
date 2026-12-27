import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Gutter, MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppHeader } from './app-header';

type ScreenProps = {
  children: ReactNode;
};

/** Shared page shell: safe-area top, sticky header, scrollable content above the floating nav. */
export function Screen({ children }: ScreenProps) {
  const palette = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.root,
        { paddingTop: insets.top, backgroundColor: palette.background },
        palette.backgroundImage ? { backgroundImage: palette.backgroundImage } : null,
      ]}>
      <View style={styles.column}>
        <AppHeader />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: 96 + Math.max(insets.bottom, Gutter.lg) },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  column: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: Gutter.page,
    gap: Gutter.lg,
  },
});
