import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { Palettes, type Palette, type ThemeMode } from '@/constants/theme';

type ThemeContextValue = {
  mode: ThemeMode;
  palette: Palette;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('light');
  const setMode = useCallback((next: ThemeMode) => setModeState(next), []);
  const value = useMemo(
    () => ({ mode, palette: Palettes[mode], setMode }),
    [mode, setMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used inside a ThemeProvider');
  }
  return ctx;
}
