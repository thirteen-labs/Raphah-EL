import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Sparkline } from '@/components/sparkline';
import { Icon, type IconName } from '@/components/ui/icon';
import { Segmented } from '@/components/ui/segmented';
import { Card, Pill } from '@/components/ui/surface';
import { Txt } from '@/components/ui/txt';
import { Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type MarketTab = 'watchlist' | 'spot' | 'defi';

type WatchCoin = {
  ticker: string;
  name: string;
  holding: string;
  price: string;
  change: string;
  positive: boolean;
  highlighted?: boolean;
  sparkline: string;
};

const WATCHLIST: WatchCoin[] = [
  {
    ticker: 'BTC',
    name: 'Bitcoin',
    holding: '0.2400 BTC',
    price: '$94,210.00',
    change: '+2.84%',
    positive: true,
    highlighted: true,
    sparkline: 'M2 22 L12 19 L22 21 L32 13 L42 15 L54 5',
  },
  {
    ticker: 'ETH',
    name: 'Ethereum',
    holding: '1.6200 ETH',
    price: '$3,412.50',
    change: '+1.92%',
    positive: true,
    sparkline: 'M2 20 L14 22 L24 16 L36 17 L46 11 L54 8',
  },
  {
    ticker: 'SOL',
    name: 'Solana',
    holding: '18.50 SOL',
    price: '$214.80',
    change: '-1.15%',
    positive: false,
    sparkline: 'M2 8 L14 10 L24 15 L36 14 L46 21 L54 23',
  },
  {
    ticker: 'ARB',
    name: 'Arbitrum',
    holding: '1,450.0 ARB',
    price: '$1.18',
    change: '+6.40%',
    positive: true,
    sparkline: 'M2 24 L12 20 L22 18 L34 12 L44 10 L54 4',
  },
];

type PriceRow = {
  title: string;
  subtitle: string;
  price: string;
  change: string;
  positive: boolean;
};

const SPOT_ROWS: PriceRow[] = [
  { title: 'BTC / USD', subtitle: 'Vol $1.42B', price: '$94,210.00', change: '+2.84%', positive: true },
  { title: 'ETH / USD', subtitle: 'Vol $840M', price: '$3,412.50', change: '+1.92%', positive: true },
];

const DEFI_ROWS: PriceRow[] = [
  { title: 'AAVE / USD', subtitle: 'Lending · Ethereum', price: '$328.40', change: '+5.12%', positive: true },
  { title: 'UNI / USD', subtitle: 'DEX · Multi-chain', price: '$14.62', change: '-0.48%', positive: false },
];

const QUICK_ACTIONS: {
  label: string;
  icon: IconName;
  primary?: boolean;
  route: '/trade' | '/wallet';
}[] = [
  { label: 'Buy', icon: 'buy', primary: true, route: '/trade' },
  { label: 'Sell', icon: 'sell', route: '/trade' },
  { label: 'Swap', icon: 'swap', route: '/trade' },
  { label: 'Transfer', icon: 'send', route: '/wallet' },
];

export default function PortfolioScreen() {
  const palette = useTheme();
  const router = useRouter();
  const [tab, setTab] = useState<MarketTab>('watchlist');

  return (
    <Screen>
      {/* Hero Portfolio Card */}
      <Card style={styles.heroCard}>
        <View style={styles.rowBetween}>
          <Txt variant="labelMd" color="textSecondary">
            Net Portfolio Value
          </Txt>
          <Pill label="+4.18% (24h)" />
        </View>

        <View style={styles.heroValueRow}>
          <View style={styles.heroValueCol}>
            <Txt variant="display" tabular>
              $48,920.14
            </Txt>
            <Txt variant="bodySm" color="positive" tabular>
              +$1,962.40 today
            </Txt>
          </View>
          <Sparkline
            d="M2 38 L16 34 L28 36 L42 26 L56 29 L70 16 L82 18 L94 6"
            width={96}
            height={48}
            viewBoxWidth={96}
            viewBoxHeight={48}
            color={palette.positive}
            strokeWidth={2.2}
          />
        </View>

        <View style={styles.quickActions}>
          {QUICK_ACTIONS.map((action) => (
            <Pressable
              key={action.label}
              accessibilityRole="button"
              accessibilityLabel={action.label}
              onPress={() => router.navigate(action.route)}
              style={({ pressed }) => [
                styles.quickAction,
                action.primary
                  ? {
                      backgroundColor: pressed ? palette.primaryContainer : palette.primary,
                      borderColor: 'transparent',
                    }
                  : {
                      backgroundColor: pressed ? palette.container : palette.inset,
                      borderColor: palette.insetBorder,
                    },
              ]}>
              <Icon
                name={action.icon}
                size={20}
                color={action.primary ? palette.onPrimary : palette.text}
              />
              <Txt variant="labelSm" color={action.primary ? 'onPrimary' : 'text'}>
                {action.label}
              </Txt>
            </Pressable>
          ))}
        </View>
      </Card>

      {/* Metric Summary */}
      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Txt variant="labelSm" color="textSecondary">
            Available Cash
          </Txt>
          <Txt variant="mono" tabular>
            $12,450.00
          </Txt>
          <Txt variant="bodySm" color="textSecondary">
            USDC · Ready
          </Txt>
        </Card>
        <Card style={styles.metricCard}>
          <Txt variant="labelSm" color="textSecondary">
            DeFi &amp; Staked
          </Txt>
          <Txt variant="mono" tabular>
            $8,340.00
          </Txt>
          {palette.isDark ? (
            <Pill label="4.82% Avg APY" />
          ) : (
            <Txt variant="bodySm" color="positive" tabular>
              4.82% Avg APY
            </Txt>
          )}
        </Card>
      </View>

      {/* Markets */}
      <View style={styles.marketsSection}>
        <View style={styles.rowBetween}>
          <Txt variant="headline">Markets</Txt>
          <Txt variant="bodySm" color="textSecondary">
            Live spot prices
          </Txt>
        </View>

        <Segmented<MarketTab>
          accessibilityLabel="Market categories"
          options={[
            { value: 'watchlist', label: 'Watchlist' },
            { value: 'spot', label: 'Spot' },
            { value: 'defi', label: 'DeFi' },
          ]}
          value={tab}
          onChange={setTab}
        />

        <View style={styles.panel}>
          {tab === 'watchlist'
            ? WATCHLIST.map((coin) => (
                <Pressable key={coin.ticker} onPress={() => router.navigate('/trade')}>
                  <Card style={styles.coinCard}>
                    <View style={styles.coinLeft}>
                      <View
                        style={[
                          styles.coinBadge,
                          {
                            backgroundColor: coin.highlighted
                              ? palette.primary
                              : palette.container,
                          },
                        ]}>
                        <Txt
                          variant="labelMd"
                          color={coin.highlighted ? 'onPrimary' : 'text'}>
                          {coin.ticker}
                        </Txt>
                      </View>
                      <View>
                        <Txt variant="title">{coin.name}</Txt>
                        <Txt variant="bodySm" color="textSecondary" tabular>
                          {coin.holding}
                        </Txt>
                      </View>
                    </View>

                    <Sparkline
                      d={coin.sparkline}
                      width={56}
                      height={28}
                      viewBoxWidth={56}
                      viewBoxHeight={28}
                      color={coin.positive ? palette.positive : palette.negative}
                    />

                    <View style={styles.coinRight}>
                      <Txt variant="mono" tabular>
                        {coin.price}
                      </Txt>
                      {palette.isDark ? (
                        <Pill
                          label={coin.change}
                          tone={coin.positive ? 'success' : 'muted'}
                          style={[
                            styles.changePill,
                            !coin.positive && { backgroundColor: palette.errorContainer },
                          ]}
                        />
                      ) : (
                        <Txt
                          variant="labelSm"
                          color={coin.positive ? 'positive' : 'negative'}
                          tabular>
                          {coin.change}
                        </Txt>
                      )}
                    </View>
                  </Card>
                </Pressable>
              ))
            : null}

          {tab === 'spot'
            ? SPOT_ROWS.map((row) => (
                <Pressable key={row.title} onPress={() => router.navigate('/trade')}>
                  <Card style={styles.priceCard}>
                    <View>
                      <Txt variant="title">{row.title}</Txt>
                      <Txt variant="bodySm" color="textSecondary" tabular>
                        {row.subtitle}
                      </Txt>
                    </View>
                    <View style={styles.coinRight}>
                      <Txt variant="mono" tabular>
                        {row.price}
                      </Txt>
                      <Txt
                        variant="labelSm"
                        color={row.positive ? 'positive' : 'negative'}
                        tabular>
                        {row.change}
                      </Txt>
                    </View>
                  </Card>
                </Pressable>
              ))
            : null}

          {tab === 'defi'
            ? DEFI_ROWS.map((row) => (
                <Pressable key={row.title} onPress={() => router.navigate('/trade')}>
                  <Card style={styles.priceCard}>
                    <View>
                      <Txt variant="title">{row.title}</Txt>
                      <Txt variant="bodySm" color="textSecondary">
                        {row.subtitle}
                      </Txt>
                    </View>
                    <View style={styles.coinRight}>
                      <Txt variant="mono" tabular>
                        {row.price}
                      </Txt>
                      {palette.isDark ? (
                        <Pill
                          label={row.change}
                          tone={row.positive ? 'success' : 'muted'}
                          style={[
                            styles.changePill,
                            !row.positive && { backgroundColor: palette.errorContainer },
                          ]}
                        />
                      ) : (
                        <Txt
                          variant="labelSm"
                          color={row.positive ? 'positive' : 'negative'}
                          tabular>
                          {row.change}
                        </Txt>
                      )}
                    </View>
                  </Card>
                </Pressable>
              ))
            : null}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.sm,
  },
  heroCard: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  heroValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Gutter.md,
  },
  heroValueCol: {
    gap: Gutter.xs,
  },
  quickActions: {
    flexDirection: 'row',
    gap: Gutter.sm,
    paddingTop: Gutter.xs,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Gutter.xs,
    paddingVertical: Gutter.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: Gutter.md,
    alignItems: 'stretch',
  },
  metricCard: {
    flex: 1,
    padding: Gutter.md,
    gap: Gutter.xs,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  marketsSection: {
    gap: Gutter.md,
  },
  panel: {
    gap: Gutter.sm,
  },
  coinCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
    padding: Gutter.md,
  },
  coinLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.md,
    flexShrink: 1,
  },
  coinBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  priceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
    padding: Gutter.md,
  },
  changePill: {
    alignSelf: 'flex-end',
  },
});
