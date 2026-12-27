import { Text, type TextProps, type TextStyle } from 'react-native';

import { Fonts, type Palette } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TextVariant =
  | 'display'
  | 'headline'
  | 'title'
  | 'body'
  | 'bodyLg'
  | 'bodySm'
  | 'label'
  | 'labelMd'
  | 'labelSm'
  | 'labelLg'
  | 'mono'
  | 'monoSm';

const VARIANTS: Record<TextVariant, TextStyle> = {
  display: {
    fontFamily: Fonts.displayBold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  headline: {
    fontFamily: Fonts.display,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.15,
  },
  title: {
    fontFamily: Fonts.semibold,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: Fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyLg: {
    fontFamily: Fonts.body,
    fontSize: 16,
    lineHeight: 24,
  },
  bodySm: {
    fontFamily: Fonts.body,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  label: {
    fontFamily: Fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelLg: {
    fontFamily: Fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMd: {
    fontFamily: Fonts.semibold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  labelSm: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.3,
  },
  mono: {
    fontFamily: Fonts.mono,
    fontSize: 14,
    lineHeight: 20,
  },
  monoSm: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 16,
  },
};

type TxtProps = TextProps & {
  variant?: TextVariant;
  /** Palette key or a raw color string. */
  color?: keyof Palette | (string & {});
  tabular?: boolean;
};

export function Txt({ variant = 'body', color, tabular, style, ...rest }: TxtProps) {
  const palette = useTheme();
  const resolved =
    color && color in palette ? String(palette[color as keyof Palette]) : (color ?? palette.text);

  return (
    <Text
      {...rest}
      style={[
        VARIANTS[variant],
        { color: resolved },
        tabular ? { fontVariant: ['tabular-nums'] } : null,
        style,
      ]}
    />
  );
}
