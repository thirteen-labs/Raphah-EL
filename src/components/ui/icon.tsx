import { SymbolView } from 'expo-symbols';
import type { StyleProp, ViewStyle } from 'react-native';

const ICONS = {
  trend: { ios: 'chart.line.uptrend.xyaxis', android: 'show_chart', web: 'show_chart' },
  portfolio: { ios: 'chart.pie.fill', android: 'pie_chart', web: 'pie_chart' },
  trade: { ios: 'chart.bar.xaxis', android: 'candlestick_chart', web: 'candlestick_chart' },
  bots: { ios: 'cpu', android: 'smart_toy', web: 'smart_toy' },
  wallet: { ios: 'wallet.pass.fill', android: 'account_balance_wallet', web: 'account_balance_wallet' },
  qr: { ios: 'qrcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' },
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  buy: { ios: 'plus.circle', android: 'add_circle', web: 'add_circle' },
  sell: { ios: 'minus.circle', android: 'remove_circle', web: 'remove_circle' },
  swap: { ios: 'arrow.left.arrow.right', android: 'swap_horiz', web: 'swap_horiz' },
  send: { ios: 'paperplane', android: 'send', web: 'send' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  copy: { ios: 'doc.on.doc', android: 'content_copy', web: 'content_copy' },
  checkCircle: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
  listNumber: { ios: 'list.number', android: 'format_list_numbered', web: 'format_list_numbered' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  download: { ios: 'arrow.down.circle', android: 'download', web: 'download' },
  logout: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' },
  sun: { ios: 'sun.max.fill', android: 'light_mode', web: 'light_mode' },
  moon: { ios: 'moon.fill', android: 'dark_mode', web: 'dark_mode' },
  glass: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  color: string;
  style?: StyleProp<ViewStyle>;
};

export function Icon({ name, size = 20, color, style }: IconProps) {
  return (
    <SymbolView
      name={ICONS[name] as never}
      size={size}
      tintColor={color}
      style={[{ width: size, height: size }, style]}
    />
  );
}
