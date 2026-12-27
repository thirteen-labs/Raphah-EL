/**
 * Theme hooks. The active theme (Light, Dark or Glass) lives in ThemeProvider.
 */

import { useAppTheme } from '@/providers/theme-provider';

export function useTheme() {
  return useAppTheme().palette;
}

export { useAppTheme };
