import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Icon } from '@/components/ui/icon';
import { Segmented } from '@/components/ui/segmented';
import { Card, Pill, PrimaryButton } from '@/components/ui/surface';
import { Txt } from '@/components/ui/txt';
import { Fonts, Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Strategy = 'sniper' | 'copy' | 'grid';

const STRATEGIES: { value: Strategy; label: string; action: string }[] = [
  { value: 'sniper', label: 'Sniper', action: 'Launch Sniper Bot' },
  { value: 'copy', label: 'Copy', action: 'Start Copy Bot' },
  { value: 'grid', label: 'Grid', action: 'Launch Grid Bot' },
];

const SOL_CHIPS = [
  { label: '0.5 SOL', value: '0.50' },
  { label: '1 SOL', value: '1.00' },
  { label: '2 SOL', value: '2.00' },
  { label: '5 SOL', value: '5.00' },
];

type BotRow = {
  ticker: string;
  name: string;
  status: string;
  paused?: boolean;
  detail: string;
  pnl: string;
  pct: string;
  positive: boolean;
  highlighted?: boolean;
  secondaryBadge?: boolean;
};

const BOTS: BotRow[] = [
  {
    ticker: 'WIF',
    name: 'WIF Sniper',
    status: 'Live',
    detail: 'Solana · TP +60% / SL -15%',
    pnl: '+$1,840.20',
    pct: '+42.8%',
    positive: true,
    highlighted: true,
  },
  {
    ticker: 'BONK',
    name: 'BONK Copy',
    status: 'Live',
    detail: 'Whale 0x9F2...4C1 · 18 fills',
    pnl: '+$1,124.50',
    pct: '+28.1%',
    positive: true,
    secondaryBadge: true,
  },
  {
    ticker: 'PEPE',
    name: 'PEPE Grid',
    status: 'Paused',
    paused: true,
    detail: 'Ethereum · 12 grid levels',
    pnl: '-$145.80',
    pct: '-3.4%',
    positive: false,
  },
];

export default function BotsScreen() {
  const palette = useTheme();
  const [strategy, setStrategy] = useState<Strategy>('sniper');
  const [token, setToken] = useState('WIF / SOL');
  const [size, setSize] = useState('1.50');

  const launchLabel =
    STRATEGIES.find((item) => item.value === strategy)?.action ?? 'Launch Sniper Bot';

  return (
    <Screen>
      {/* Bot Performance Summary */}
      <Card style={styles.performanceCard}>
        <View style={styles.rowBetween}>
          <Txt variant="labelMd" color="textSecondary">
            Meme Bot P&amp;L
          </Txt>
          <Pill label="2 Running" />
        </View>

        <View>
          <Txt variant="display" color="positive" tabular>
            +$2,818.90
          </Txt>
          <Txt variant="bodySm" color="textSecondary" tabular>
            +$412.60 today · 68% win rate
          </Txt>
        </View>

        <View style={[styles.statGrid, { borderTopColor: palette.cardBorder }]}>
          <View style={styles.statCol}>
            <Txt variant="labelSm" color="textSecondary">
              Allocated
            </Txt>
            <Txt variant="mono" tabular>
              $4,200.00
            </Txt>
          </View>
          <View style={styles.statCol}>
            <Txt variant="labelSm" color="textSecondary">
              24h Executions
            </Txt>
            <Txt variant="mono" tabular>
              47 trades
            </Txt>
          </View>
        </View>
      </Card>

      {/* Quick Launch Meme Bot */}
      <Card style={styles.launchCard}>
        <View style={styles.rowBetween}>
          <Txt variant="headline">Deploy Meme Bot</Txt>
          <Pill label="Anti-MEV On" tone="secondary" />
        </View>

        <Segmented<Strategy>
          accessibilityLabel="Bot strategy"
          options={STRATEGIES.map((item) => ({ value: item.value, label: item.label }))}
          value={strategy}
          onChange={setStrategy}
        />

        <View style={styles.field}>
          <Txt variant="labelMd">Token Ticker or Contract</Txt>
          <View
            style={[
              styles.searchWrap,
              { backgroundColor: palette.control, borderColor: palette.controlBorder },
            ]}>
            <View style={styles.searchIcon} pointerEvents="none">
              <Icon name="search" size={18} color={palette.textSecondary} />
            </View>
            <TextInput
              value={token}
              onChangeText={setToken}
              placeholder="WIF, BONK, PEPE or CA..."
              placeholderTextColor={palette.placeholder}
              autoCapitalize="characters"
              style={[styles.searchInput, { color: palette.text }]}
            />
          </View>
          <Txt variant="bodySm" color="textSecondary">
            Raydium · Solana · 0.35% max slippage
          </Txt>
        </View>

        <View style={styles.field}>
          <View style={styles.rowBetween}>
            <Txt variant="labelMd">Buy Size (SOL)</Txt>
            <Txt variant="bodySm" color="textSecondary" tabular>
              Balance: 18.50 SOL
            </Txt>
          </View>
          <TextInput
            value={size}
            onChangeText={setSize}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={palette.placeholder}
            accessibilityLabel="Buy Size (SOL)"
            style={[
              styles.input,
              {
                backgroundColor: palette.control,
                borderColor: palette.controlBorder,
                color: palette.text,
              },
            ]}
          />
        </View>

        <View style={styles.chipRow}>
          {SOL_CHIPS.map((chip) => (
            <Pressable
              key={chip.value}
              accessibilityRole="button"
              onPress={() => setSize(chip.value)}
              style={[
                styles.chip,
                { backgroundColor: palette.inset, borderColor: palette.insetBorder },
              ]}>
              <Txt variant="labelSm" tabular style={styles.center}>
                {chip.label}
              </Txt>
            </Pressable>
          ))}
        </View>

        <View style={styles.guardrails}>
          <View
            style={[styles.guardrail, { backgroundColor: palette.successContainer }]}>
            <Txt variant="labelSm" color="onSuccessContainer">
              Take Profit
            </Txt>
            <Txt variant="monoSm" color="onSuccessContainer" tabular>
              +50%
            </Txt>
          </View>
          <View style={[styles.guardrail, { backgroundColor: palette.errorContainer }]}>
            <Txt variant="labelSm" color="onErrorContainer">
              Stop Loss
            </Txt>
            <Txt variant="monoSm" color="onErrorContainer" tabular>
              -15%
            </Txt>
          </View>
        </View>

        <PrimaryButton label={launchLabel} icon="bots" onPress={() => {}} />
      </Card>

      {/* Active Bots */}
      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Txt variant="headline">Active Bots</Txt>
          <Txt variant="bodySm" color="textSecondary">
            Auto-compound on
          </Txt>
        </View>

        {BOTS.map((bot) => (
          <Card key={bot.ticker} style={styles.botCard}>
            <View style={styles.botLeft}>
              <View
                style={[
                  styles.botBadge,
                  {
                    backgroundColor: bot.highlighted
                      ? palette.primary
                      : bot.secondaryBadge
                        ? palette.secondary
                        : palette.container,
                  },
                ]}>
                <Txt
                  variant="labelSm"
                  color={
                    bot.highlighted
                      ? 'onPrimary'
                      : bot.secondaryBadge
                        ? 'onSecondary'
                        : 'text'
                  }>
                  {bot.ticker}
                </Txt>
              </View>
              <View style={styles.botInfo}>
                <View style={styles.botTitleRow}>
                  <Txt variant="title">{bot.name}</Txt>
                  <View
                    style={[
                      styles.statusPill,
                      {
                        backgroundColor: bot.paused
                          ? palette.warningContainer
                          : palette.successContainer,
                      },
                    ]}>
                    <Txt
                      variant="labelSm"
                      color={bot.paused ? 'onWarningContainer' : 'onSuccessContainer'}>
                      {bot.status}
                    </Txt>
                  </View>
                </View>
                <Txt variant="bodySm" color="textSecondary" tabular>
                  {bot.detail}
                </Txt>
              </View>
            </View>

            <View style={styles.botRight}>
              <Txt
                variant="mono"
                color={bot.positive ? 'positive' : 'negative'}
                tabular>
                {bot.pnl}
              </Txt>
              <Txt
                variant="labelSm"
                color={bot.positive ? 'positive' : 'negative'}
                tabular>
                {bot.pct}
              </Txt>
            </View>
          </Card>
        ))}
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
  center: {
    textAlign: 'center',
  },
  performanceCard: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  statGrid: {
    flexDirection: 'row',
    gap: Gutter.sm,
    paddingTop: Gutter.xs,
    borderTopWidth: 1,
  },
  statCol: {
    flex: 1,
    gap: 2,
  },
  launchCard: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  field: {
    gap: Gutter.xs,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radius.md,
  },
  searchIcon: {
    position: 'absolute',
    left: Gutter.md,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    paddingLeft: 40,
    paddingRight: Gutter.md,
    paddingVertical: Gutter.sm,
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 16,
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
  guardrails: {
    flexDirection: 'row',
    gap: Gutter.sm,
    paddingTop: Gutter.xs,
  },
  guardrail: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.xs,
    paddingHorizontal: Gutter.md,
    paddingVertical: Gutter.sm,
    borderRadius: Radius.md,
  },
  section: {
    gap: Gutter.sm,
  },
  botCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
    padding: Gutter.md,
  },
  botLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.md,
    flexShrink: 1,
  },
  botBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botInfo: {
    flexShrink: 1,
    gap: 2,
  },
  botTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.xs,
    flexWrap: 'wrap',
  },
  statusPill: {
    paddingHorizontal: Gutter.xs,
    borderRadius: Radius.sm,
  },
  botRight: {
    alignItems: 'flex-end',
  },
});
