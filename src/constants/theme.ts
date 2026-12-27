/**
 * Raphah-EL design tokens.
 * Three themes: Light, Dark and Glass (dark base with translucent surfaces).
 * Colors come from the design file's Tailwind config.
 */

import '@/global.css';

import { Platform } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'glass';

export type Palette = {
  mode: ThemeMode;
  isDark: boolean;
  isGlass: boolean;
  /** Page background. */
  background: string;
  /** CSS gradient string for the Glass aurora background. */
  backgroundImage?: string;
  /** Primary text (on-surface). */
  text: string;
  /** Secondary text (on-surface-variant). */
  textSecondary: string;
  /** Elevated card surface. */
  card: string;
  cardBorder: string;
  /** Inset / low surface used by chips, inputs, segmented tracks. */
  inset: string;
  insetBorder: string;
  /** Mid surface. */
  container: string;
  containerBorder: string;
  /** Header bar. */
  header: string;
  headerBorder: string;
  /** Floating bottom navigation bar. */
  nav: string;
  navBorder: string;
  navInactive: string;
  /** Icon buttons and inputs. */
  control: string;
  controlBorder: string;
  /** Active boxed segment tab. */
  activeSegment: string;
  activeSegmentBorder: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  positive: string;
  negative: string;
  successContainer: string;
  onSuccessContainer: string;
  errorContainer: string;
  onErrorContainer: string;
  warningContainer: string;
  onWarningContainer: string;
  /** Highlighted text (like the active wallet label). */
  accentText: string;
  /** Small online dot in the header. */
  statusDot: string;
  toggleOnTrack: string;
  toggleOnThumb: string;
  placeholder: string;
};

const light: Palette = {
  mode: 'light',
  isDark: false,
  isGlass: false,
  background: '#FAFAFA',
  text: '#111113',
  textSecondary: '#52525B',
  card: '#FFFFFF',
  cardBorder: '#E4E4E7',
  inset: '#F4F4F5',
  insetBorder: '#E4E4E7',
  container: '#E4E4E7',
  containerBorder: '#E4E4E7',
  header: '#FFFFFF',
  headerBorder: '#E4E4E7',
  nav: '#18181B',
  navBorder: '#18181B',
  navInactive: '#FFFFFF',
  control: '#FFFFFF',
  controlBorder: '#E4E4E7',
  activeSegment: '#FFFFFF',
  activeSegmentBorder: '#E4E4E7',
  primary: '#F59E0B',
  onPrimary: '#111113',
  primaryContainer: '#EA580C',
  onPrimaryContainer: '#212121',
  secondary: '#18181B',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#F4F4F5',
  onSecondaryContainer: '#18181B',
  positive: '#047857',
  negative: '#DC2626',
  successContainer: '#D1FAE5',
  onSuccessContainer: '#064E3B',
  errorContainer: '#FEE2E2',
  onErrorContainer: '#991B1B',
  warningContainer: '#FFEDD5',
  onWarningContainer: '#7C2D12',
  accentText: '#047857',
  statusDot: '#047857',
  toggleOnTrack: '#18181B',
  toggleOnThumb: '#F59E0B',
  placeholder: '#52525B',
};

const dark: Palette = {
  mode: 'dark',
  isDark: true,
  isGlass: false,
  background: '#0F0F12',
  text: '#FAFAFA',
  textSecondary: '#AAAAB2',
  card: '#18181B',
  cardBorder: '#27272A',
  inset: '#1F1F23',
  insetBorder: '#27272A',
  container: '#27272A',
  containerBorder: '#27272A',
  header: '#18181B',
  headerBorder: '#27272A',
  nav: '#27272A',
  navBorder: '#27272A',
  navInactive: '#AAAAB2',
  control: '#18181B',
  controlBorder: '#27272A',
  activeSegment: '#27272A',
  activeSegmentBorder: '#27272A',
  primary: '#FBBF24',
  onPrimary: '#111113',
  primaryContainer: '#EA580C',
  onPrimaryContainer: '#212121',
  secondary: '#F4F4F5',
  onSecondary: '#18181B',
  secondaryContainer: '#27272A',
  onSecondaryContainer: '#F4F4F5',
  positive: '#34D399',
  negative: '#F87171',
  successContainer: '#D1FAE5',
  onSuccessContainer: '#064E3B',
  errorContainer: '#991B1B',
  onErrorContainer: '#FEE2E2',
  warningContainer: '#FFEDD5',
  onWarningContainer: '#7C2D12',
  accentText: '#FBBF24',
  statusDot: '#D1FAE5',
  toggleOnTrack: '#FBBF24',
  toggleOnThumb: '#111113',
  placeholder: '#AAAAB2',
};

const glass: Palette = {
  mode: 'glass',
  isDark: true,
  isGlass: true,
  background: '#0B0C10',
  backgroundImage:
    'radial-gradient(circle at 14% 8%, rgba(251, 191, 36, 0.22) 0%, transparent 42%), radial-gradient(circle at 88% 28%, rgba(16, 185, 129, 0.16) 0%, transparent 40%), radial-gradient(circle at 20% 78%, rgba(234, 88, 12, 0.15) 0%, transparent 44%), radial-gradient(circle at 85% 92%, rgba(251, 191, 36, 0.14) 0%, transparent 38%)',
  text: '#FAFAFA',
  textSecondary: '#AAAAB2',
  card: 'rgba(255, 255, 255, 0.07)',
  cardBorder: 'rgba(255, 255, 255, 0.14)',
  inset: 'rgba(255, 255, 255, 0.05)',
  insetBorder: 'rgba(255, 255, 255, 0.10)',
  container: 'rgba(255, 255, 255, 0.06)',
  containerBorder: 'rgba(255, 255, 255, 0.10)',
  header: 'rgba(18, 19, 24, 0.68)',
  headerBorder: 'rgba(255, 255, 255, 0.12)',
  nav: 'rgba(24, 24, 27, 0.72)',
  navBorder: 'rgba(255, 255, 255, 0.16)',
  navInactive: '#AAAAB2',
  control: 'rgba(255, 255, 255, 0.05)',
  controlBorder: 'rgba(255, 255, 255, 0.10)',
  activeSegment: '#27272A',
  activeSegmentBorder: '#27272A',
  primary: '#FBBF24',
  onPrimary: '#111113',
  primaryContainer: '#EA580C',
  onPrimaryContainer: '#212121',
  secondary: '#F4F4F5',
  onSecondary: '#18181B',
  secondaryContainer: '#27272A',
  onSecondaryContainer: '#F4F4F5',
  positive: '#34D399',
  negative: '#F87171',
  successContainer: '#D1FAE5',
  onSuccessContainer: '#064E3B',
  errorContainer: '#991B1B',
  onErrorContainer: '#FEE2E2',
  warningContainer: '#FFEDD5',
  onWarningContainer: '#7C2D12',
  accentText: '#FBBF24',
  statusDot: '#D1FAE5',
  toggleOnTrack: '#FBBF24',
  toggleOnThumb: '#111113',
  placeholder: '#AAAAB2',
};

export const Palettes: Record<ThemeMode, Palette> = { light, dark, glass };

export const ThemeOptions: { mode: ThemeMode; label: string; description: string }[] = [
  { mode: 'light', label: 'Light', description: 'Warm light surfaces' },
  { mode: 'dark', label: 'Dark', description: 'Low-light trading' },
  { mode: 'glass', label: 'Glass', description: 'Translucent panels on a dark aurora' },
];

export const Fonts = {
  display: 'Outfit_600SemiBold',
  displayBold: 'Outfit_700Bold',
  body: 'Geist_400Regular',
  medium: 'Geist_500Medium',
  semibold: 'Geist_600SemiBold',
  mono: 'GeistMono_500Medium',
} as const;

/** Spacing scale from the design (gutter tokens). */
export const Gutter = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  page: 16,
  section: 24,
} as const;

export const Radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 9999,
} as const;

export const MaxContentWidth = 390;
export const FloatingNavHeight = 68;

export const PlatformSelect = Platform.select;
