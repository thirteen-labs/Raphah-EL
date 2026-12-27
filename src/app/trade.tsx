import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { CandlestickChart } from '@/components/candlestick-chart';
import { Screen } from '@/components/screen';
import { Icon } from '@/components/ui/icon';
import { Card, Pill, PrimaryButton } from '@/components/ui/surface';
import { Txt } from '@/components/ui/txt';
import { Fonts, Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TradeView = 'chart' | 'book';
type Side = 'buy' | 'sell';

const TIMEFRAMES = ['15m', '1H', '4H', '1D', '1W'] as const;
const PERCENTAGES = [
  { label: '25%', pct: 0.25 },
  { label: '50%', pct: 0.5 },
  { label: '75%', pct: 0.75 },
  { label: 'Max', pct: 1 },
];

const AVAILABLE_USD = 12450;
const BTC_PRICE = 94210;

const BIDS = [
  { price: '94,205.00', size: '0.842' },
  { price: '94,198.50', size: '1.410' },
  { price: '94,185.00', size: '2.195' },
];

const ASKS = [
  { price: '94,212.00', size: '0.615' },
  { price: '94,224.00', size: '1.120' },
  { price: '94,240.50', size: '1.880' },
];

export default function TradeScreen() {
  const palette = useTheme();
  const [view, setView] = useState<TradeView>('chart');
  const [timeframe, setTimeframe] = useState<string>('15m');
  const [side, setSide] = useState<Side>('buy');
  const [amount, setAmount] = useState('2500.00');

  const numericAmount = Math.max(parseFloat(amount.replace(/,/g, '')) || 0, 0);
  const estOutput = `${(numericAmount / BTC_PRICE).toFixed(4)} BTC`;

  const tabStyle = (active: boolean) => [
    styles.viewTab,
    {
      backgroundColor: active ? palette.primary : 'transparent',
      color: active ? palette.onPrimary : palette.textSecondary,
    },
  ];

  return (
    <Screen>
      {/* Pair & Spot Price Card */}
      <Card style={styles.pairCard}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <View style={[styles.pairBadge, { backgroundColor: palette.primary }]}>
              <Txt variant="labelMd" color="onPrimary">
                BTC
              </Txt>
            </View>
            <View>
              <Txt variant="headline">BTC / USD</Txt>
              <Txt variant="bodySm" color="textSecondary">
                Bitcoin · Spot Market
              </Txt>
            </View>
          </View>
          <Pill label="+2.84%" />
        </View>

        <View style={styles.priceRow}>
          <Txt variant="display" tabular>
            $94,210.00
          </Txt>
          <Txt variant="bodySm" color="textSecondary" tabular>
            H $95,100 · L $91,420
          </Txt>
        </View>
      </Card>

      {/* Chart / Order Book */}
      <Card style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <View style={styles.rowCenter}>
            <Pressable
              role="tab"
              accessibilityRole="tab"
              accessibilityState={{ selected: view === 'chart' }}
              onPress={() => setView('chart')}
              style={[styles.viewTab, tabStyle(view === 'chart')[1]]}>
              <Icon
                name="trade"
                size={14}
                color={view === 'chart' ? palette.onPrimary : palette.textSecondary}
              />
              <Txt
                variant="labelMd"
                color={view === 'chart' ? 'onPrimary' : 'textSecondary'}>
                Chart
              </Txt>
            </Pressable>
            <Pressable
              role="tab"
              accessibilityRole="tab"
              accessibilityState={{ selected: view === 'book' }}
              onPress={() => setView('book')}
              style={styles.viewTab}>
              <Icon name="listNumber" size={14} color={palette.textSecondary} />
              <Txt variant="labelMd" color="textSecondary">
                Order Book
              </Txt>
            </Pressable>
          </View>
          <Txt variant="monoSm" color="textSecondary" tabular>
            {timeframe} OHLC
          </Txt>
        </View>

        {view === 'chart' ? (
          <View style={styles.chartPanel}>
            <View style={[styles.chartBox, { backgroundColor: palette.inset }]}>
              <CandlestickChart />
            </View>

            <View style={styles.timeframes}>
              {TIMEFRAMES.map((tf) => {
                const active = timeframe === tf;
                return (
                  <Pressable
                    key={tf}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => setTimeframe(tf)}
                    style={[
                      styles.timeframe,
                      {
                        backgroundColor: active ? palette.primary : palette.inset,
                      },
                    ]}>
                    <Txt
                      variant="labelSm"
                      color={active ? 'onPrimary' : 'textSecondary'}
                      style={styles.center}>
                      {tf}
                    </Txt>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : (
          <View style={styles.bookGrid}>
            <OrderBookColumn
              title="Bid (USD)"
              rows={BIDS}
              priceColor={palette.positive}
            />
            <OrderBookColumn
              title="Ask (USD)"
              rows={ASKS}
              priceColor={palette.negative}
            />
          </View>
        )}
      </Card>

      {/* Order Execution Ticket */}
      <Card style={styles.orderCard}>
        <View
          style={[
            styles.sideTrack,
            { backgroundColor: palette.inset, borderColor: palette.insetBorder },
          ]}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: side === 'buy' }}
            onPress={() => setSide('buy')}
            style={[
              styles.sideButton,
              side === 'buy' && { backgroundColor: palette.positive },
            ]}>
            <Txt variant="labelMd" color={side === 'buy' ? '#FFFFFF' : 'textSecondary'}>
              Buy BTC
            </Txt>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: side === 'sell' }}
            onPress={() => setSide('sell')}
            style={[
              styles.sideButton,
              side === 'sell' && { backgroundColor: palette.primary },
            ]}>
            <Txt variant="labelMd" color={side === 'sell' ? 'onPrimary' : 'textSecondary'}>
              Sell BTC
            </Txt>
          </Pressable>
        </View>

        <View style={styles.field}>
          <View style={styles.rowBetween}>
            <Txt variant="labelMd">Order Amount (USD)</Txt>
            <Txt variant="bodySm" color="textSecondary">
              Market Order
            </Txt>
          </View>
          <TextInput
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={palette.placeholder}
            accessibilityLabel="Order Amount (USD)"
            style={[
              styles.input,
              {
                backgroundColor: palette.control,
                borderColor: palette.controlBorder,
                color: palette.text,
              },
            ]}
          />
          <Txt variant="bodySm" color="textSecondary" tabular>
            Available: $12,450.00 USDC
          </Txt>
        </View>

        <View style={styles.chipRow}>
          {PERCENTAGES.map((item) => (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              onPress={() => setAmount((AVAILABLE_USD * item.pct).toFixed(2))}
              style={[
                styles.chip,
                { backgroundColor: palette.inset, borderColor: palette.insetBorder },
              ]}>
              <Txt variant="labelSm" style={styles.center}>
                {item.label}
              </Txt>
            </Pressable>
          ))}
        </View>

        <View style={[styles.estimateRow, { borderTopColor: palette.cardBorder }]}>
          <Txt variant="bodySm" color="textSecondary" style={styles.estimateLabel}>
            Est. receive · Trading fee $1.25
          </Txt>
          <Txt variant="monoSm" tabular>
            {estOutput}
          </Txt>
        </View>

        <PrimaryButton
          label={`Place ${side === 'buy' ? 'Buy' : 'Sell'} Order`}
          onPress={() => {}}
        />
      </Card>
    </Screen>
  );
}

function OrderBookColumn({
  title,
  rows,
  priceColor,
}: {
  title: string;
  rows: { price: string; size: string }[];
  priceColor: string;
}) {
  const palette = useTheme();
  return (
    <View style={styles.bookColumn}>
      <View style={[styles.bookHeader, { borderBottomColor: palette.cardBorder }]}>
        <Txt variant="labelSm" color="textSecondary">
          {title}
        </Txt>
        <Txt variant="labelSm" color="textSecondary">
          Size
        </Txt>
      </View>
      {rows.map((row) => (
        <View key={row.price} style={styles.bookRow}>
          <Txt variant="monoSm" color={priceColor} tabular>
            {row.price}
          </Txt>
          <Txt variant="monoSm" tabular>
            {row.size}
          </Txt>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.sm,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.sm,
  },
  center: {
    textAlign: 'center',
  },
  pairCard: {
    padding: Gutter.lg,
    gap: Gutter.sm,
  },
  pairBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Gutter.md,
    paddingTop: Gutter.xs,
    flexWrap: 'wrap',
  },
  chartCard: {
    padding: Gutter.md,
    gap: Gutter.md,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
    paddingBottom: Gutter.sm,
  },
  viewTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.xs,
    paddingHorizontal: Gutter.md,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.md,
  },
  chartPanel: {
    gap: Gutter.md,
  },
  chartBox: {
    borderRadius: Radius.md,
    padding: Gutter.sm,
  },
  timeframes: {
    flexDirection: 'row',
    gap: Gutter.xs,
  },
  timeframe: {
    flex: 1,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.sm,
  },
  bookGrid: {
    flexDirection: 'row',
    gap: Gutter.md,
  },
  bookColumn: {
    flex: 1,
    gap: Gutter.xs,
  },
  bookHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Gutter.xs,
    borderBottomWidth: 1,
  },
  bookRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderCard: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  sideTrack: {
    flexDirection: 'row',
    gap: Gutter.xs,
    padding: Gutter.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  sideButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Gutter.sm,
    borderRadius: Radius.sm,
  },
  field: {
    gap: Gutter.xs,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Gutter.md,
    paddingVertical: Gutter.sm,
    fontFamily: Fonts.mono,
    fontSize: 14,
    lineHeight: 20,
    fontVariant: ['tabular-nums'],
  },
  chipRow: {
    flexDirection: 'row',
    gap: Gutter.xs,
  },
  chip: {
    flex: 1,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  estimateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.sm,
    paddingTop: Gutter.xs,
    borderTopWidth: 1,
  },
  estimateLabel: {
    flexShrink: 1,
  },
});
