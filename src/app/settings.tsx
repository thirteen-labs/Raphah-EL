import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Icon, type IconName } from '@/components/ui/icon';
import { Segmented } from '@/components/ui/segmented';
import { Card, Pill } from '@/components/ui/surface';
import { Toggle } from '@/components/ui/toggle';
import { Txt } from '@/components/ui/txt';
import { Fonts, Gutter, Radius, ThemeOptions } from '@/constants/theme';
import { useTheme, useAppTheme } from '@/hooks/use-theme';

const WALLETS = [
  {
    id: 'main',
    initial: 'M',
    name: 'Main Vault',
    detail: '0x71C8...9A4E · EVM',
    label: 'Main Vault · 0x71C8...9A4E',
    value: '$48,920.14',
  },
  {
    id: 'sniper',
    initial: 'S',
    name: 'Meme Sniper',
    detail: '7xKp...4mQz · Solana',
    label: 'Meme Sniper · 7xKp...4mQz',
    value: '$4,200.00',
  },
] as const;

const NETWORKS = [
  { label: 'All', name: 'All Networks' },
  { label: 'ETH', name: 'Ethereum' },
  { label: 'SOL', name: 'Solana' },
  { label: 'ARB', name: 'Arbitrum' },
  { label: 'Base', name: 'Base' },
  { label: 'BNB', name: 'BNB Chain' },
  { label: 'MATIC', name: 'Polygon' },
  { label: 'AVAX', name: 'Avalanche' },
] as const;

type ImportMethod = 'seed' | 'key' | 'hardware';

const IMPORT_METHODS: { value: ImportMethod; label: string; placeholder: string }[] = [
  { value: 'seed', label: 'Seed Phrase', placeholder: '12 or 24-word recovery phrase...' },
  { value: 'key', label: 'Private Key', placeholder: '0x... or base58 private key' },
  { value: 'hardware', label: 'Hardware', placeholder: 'Connect Ledger or Trezor...' },
];

const SLIPPAGE_OPTIONS = [
  { value: '0.10%', label: '0.1%' },
  { value: '0.35%', label: '0.35%' },
  { value: '0.50%', label: '0.5%' },
  { value: '1.00%', label: '1.0%' },
];

const THEME_ICONS: Record<string, IconName> = {
  light: 'sun',
  dark: 'moon',
  glass: 'glass',
};

export default function SettingsScreen() {
  const palette = useTheme();
  const { mode, setMode } = useAppTheme();

  const [activeWallet, setActiveWallet] = useState<string>(WALLETS[0].id);
  const [network, setNetwork] = useState<string>('All Networks');
  const [importMethod, setImportMethod] = useState<ImportMethod>('seed');
  const [importValue, setImportValue] = useState('');
  const [slippage, setSlippage] = useState('0.35%');
  const [antiMev, setAntiMev] = useState(true);
  const [instant, setInstant] = useState(false);
  const [biometric, setBiometric] = useState(true);
  const [alerts, setAlerts] = useState(true);

  const activeWalletLabel =
    WALLETS.find((wallet) => wallet.id === activeWallet)?.label ?? WALLETS[0].label;
  const importPlaceholder =
    IMPORT_METHODS.find((method) => method.value === importMethod)?.placeholder ?? '';

  const chipStyle = (active: boolean) => [
    styles.chip,
    active
      ? { backgroundColor: palette.primary, borderColor: palette.primary }
      : { backgroundColor: palette.inset, borderColor: palette.insetBorder },
  ];

  return (
    <Screen>
      {/* Page Heading & Account Card */}
      <Card style={styles.card}>
        <View style={styles.rowBetween}>
          <View>
            <Txt variant="headline">Settings</Txt>
            <Txt variant="bodySm" color="textSecondary">
              Wallets, networks &amp; security
            </Txt>
          </View>
          <Pill label="Pro Tier" tone="secondary" />
        </View>

        <View style={[styles.block, { borderTopColor: palette.cardBorder }]}>
          <View style={styles.rowBetween}>
            <Txt variant="labelMd">Active Wallet</Txt>
            <Txt variant="monoSm" color="accentText" tabular style={styles.shrink}>
              {activeWalletLabel}
            </Txt>
          </View>

          <View style={styles.walletList}>
            {WALLETS.map((wallet) => {
              const selected = wallet.id === activeWallet;
              return (
                <Pressable
                  key={wallet.id}
                  role="radio"
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  onPress={() => setActiveWallet(wallet.id)}
                  style={[
                    styles.walletRow,
                    {
                      borderColor: selected ? palette.primary : palette.cardBorder,
                      backgroundColor: selected ? palette.card : palette.inset,
                    },
                  ]}>
                  <View style={styles.walletLeft}>
                    <View
                      style={[
                        styles.walletAvatar,
                        { backgroundColor: selected ? palette.primary : palette.secondary },
                      ]}>
                      <Txt variant="labelMd" color={selected ? 'onPrimary' : 'onSecondary'}>
                        {wallet.initial}
                      </Txt>
                    </View>
                    <View style={styles.shrink}>
                      <Txt variant="title">{wallet.name}</Txt>
                      <Txt variant="monoSm" color="textSecondary" tabular>
                        {wallet.detail}
                      </Txt>
                    </View>
                  </View>
                  <View style={styles.walletRight}>
                    <Txt variant="monoSm" tabular>
                      {wallet.value}
                    </Txt>
                    {selected ? (
                      <View
                        style={[
                          styles.activeTag,
                          { backgroundColor: palette.successContainer },
                        ]}>
                        <Txt variant="labelSm" color="onSuccessContainer">
                          Active
                        </Txt>
                      </View>
                    ) : (
                      <Txt variant="labelSm" color="textSecondary">
                        Switch
                      </Txt>
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Card>

      {/* Appearance — Light / Dark / Glass theme togglers */}
      <Card style={styles.card}>
        <View>
          <Txt variant="headline">Appearance</Txt>
          <Txt variant="bodySm" color="textSecondary">
            Choose a theme for the whole app
          </Txt>
        </View>

        <View>
          {ThemeOptions.map((option, index) => {
            const selected = mode === option.mode;
            return (
              <View
                key={option.mode}
                style={[
                  styles.themeRow,
                  index > 0 && {
                    borderTopWidth: 1,
                    borderTopColor: palette.cardBorder,
                    paddingTop: Gutter.md,
                    marginTop: Gutter.md,
                  },
                ]}>
                <View style={styles.themeRowLeft}>
                  <View
                    style={[
                      styles.themeIcon,
                      {
                        backgroundColor: selected ? palette.primary : palette.inset,
                        borderColor: selected ? palette.primary : palette.insetBorder,
                      },
                    ]}>
                    <Icon
                      name={THEME_ICONS[option.mode]}
                      size={18}
                      color={selected ? palette.onPrimary : palette.text}
                    />
                  </View>
                  <View style={styles.shrink}>
                    <Txt variant="title">{option.label}</Txt>
                    <Txt variant="bodySm" color="textSecondary">
                      {option.description}
                    </Txt>
                  </View>
                </View>
                <Toggle
                  value={selected}
                  accessibilityLabel={`Use ${option.label} theme`}
                  onValueChange={(next) => {
                    if (next) setMode(option.mode);
                  }}
                />
              </View>
            );
          })}
        </View>
      </Card>

      {/* Import Wallet from All Networks */}
      <Card style={styles.card}>
        <View style={styles.rowBetween}>
          <View style={styles.shrink}>
            <Txt variant="headline">Import Wallet</Txt>
            <Txt variant="bodySm" color="textSecondary">
              Auto-discover multi-chain balances
            </Txt>
          </View>
          <Pill label="All Networks" />
        </View>

        <View style={styles.field}>
          <Txt variant="labelSm" color="textSecondary">
            Target Network
          </Txt>
          <View style={styles.networkGrid}>
            {NETWORKS.map((item) => {
              const active = network === item.name;
              return (
                <Pressable
                  key={item.name}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setNetwork(item.name)}
                  style={chipStyle(active)}>
                  <Txt
                    variant="labelSm"
                    color={active ? 'onPrimary' : 'text'}
                    style={styles.center}>
                    {item.label}
                  </Txt>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Segmented<ImportMethod>
          accessibilityLabel="Wallet import method"
          labelVariant="labelSm"
          dense
          options={IMPORT_METHODS.map((method) => ({
            value: method.value,
            label: method.label,
          }))}
          value={importMethod}
          onChange={setImportMethod}
        />

        <View style={styles.field}>
          <Txt variant="labelMd">Recovery Phrase or Key</Txt>
          <TextInput
            value={importValue}
            onChangeText={setImportValue}
            placeholder={importPlaceholder}
            placeholderTextColor={palette.placeholder}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            accessibilityLabel="Recovery Phrase or Key"
            style={[
              styles.monoInput,
              {
                backgroundColor: palette.control,
                borderColor: palette.controlBorder,
                color: palette.text,
              },
            ]}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {}}
          style={({ pressed }) => [
            styles.primaryWide,
            { backgroundColor: pressed ? palette.primaryContainer : palette.primary },
          ]}>
          <Icon name="download" size={20} color={palette.onPrimary} />
          <Txt variant="labelLg" color="onPrimary">
            Import from {network}
          </Txt>
        </Pressable>
      </Card>

      {/* Trading & Bot Execution */}
      <Card style={styles.card}>
        <Txt variant="headline">Trading &amp; Bots</Txt>

        <View style={styles.field}>
          <View style={styles.rowBetween}>
            <Txt variant="labelMd">Default Slippage</Txt>
            <Txt variant="monoSm" color="textSecondary" tabular>
              {slippage}
            </Txt>
          </View>
          <View style={styles.chipRow}>
            {SLIPPAGE_OPTIONS.map((item) => {
              const active = slippage === item.value;
              return (
                <Pressable
                  key={item.value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setSlippage(item.value)}
                  style={chipStyle(active)}>
                  <Txt
                    variant="labelSm"
                    color={active ? 'onPrimary' : 'text'}
                    tabular
                    style={styles.center}>
                    {item.label}
                  </Txt>
                </Pressable>
              );
            })}
          </View>
        </View>

        <SettingToggleRow
          title="Anti-MEV Protection"
          description="Private RPC routing for sniper bots"
          value={antiMev}
          onValueChange={setAntiMev}
          divider
        />
        <SettingToggleRow
          title="Instant Execution"
          description="Skip order confirmation modal"
          value={instant}
          onValueChange={setInstant}
          divider
        />
      </Card>

      {/* Security & Alerts */}
      <Card style={styles.card}>
        <Txt variant="headline">Security &amp; Alerts</Txt>

        <SettingToggleRow
          title="Biometric Sign-In"
          description="Require Face ID for transfers"
          value={biometric}
          onValueChange={setBiometric}
        />
        <SettingToggleRow
          title="Bot Fill & Price Alerts"
          description="Push notifications on TP / SL hits"
          value={alerts}
          onValueChange={setAlerts}
          divider
        />
      </Card>

      {/* App Info & Disconnect */}
      <Card style={styles.card}>
        <View style={styles.rowBetween}>
          <Txt variant="labelMd" color="textSecondary">
            Display Currency
          </Txt>
          <Txt variant="monoSm">USD ($)</Txt>
        </View>
        <View
          style={[
            styles.rowBetween,
            styles.topBorder,
            { borderTopColor: palette.cardBorder },
          ]}>
          <Txt variant="labelMd" color="textSecondary">
            App Version
          </Txt>
          <Txt variant="monoSm" color="textSecondary" tabular>
            v2.4.0 (Build 418)
          </Txt>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {}}
          style={({ pressed }) => [
            styles.primaryWide,
            { backgroundColor: palette.errorContainer, opacity: pressed ? 0.9 : 1 },
          ]}>
          <Icon name="logout" size={20} color={palette.onErrorContainer} />
          <Txt variant="labelLg" color="onErrorContainer">
            Disconnect Wallet
          </Txt>
        </Pressable>
      </Card>
    </Screen>
  );
}

function SettingToggleRow({
  title,
  description,
  value,
  onValueChange,
  divider = false,
}: {
  title: string;
  description: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  divider?: boolean;
}) {
  const palette = useTheme();
  return (
    <View
      style={[
        styles.toggleRow,
        divider && styles.topBorder,
        divider && { borderTopColor: palette.cardBorder },
      ]}>
      <View style={styles.shrink}>
        <Txt variant="title">{title}</Txt>
        <Txt variant="bodySm" color="textSecondary">
          {description}
        </Txt>
      </View>
      <Toggle
        value={value}
        onValueChange={onValueChange}
        accessibilityLabel={`Toggle ${title}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.sm,
  },
  shrink: {
    flexShrink: 1,
  },
  center: {
    textAlign: 'center',
  },
  block: {
    gap: Gutter.xs,
    paddingTop: Gutter.sm,
    borderTopWidth: 1,
  },
  walletList: {
    gap: Gutter.xs,
  },
  walletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.sm,
    padding: Gutter.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  walletLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.sm,
    flexShrink: 1,
  },
  walletAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  activeTag: {
    paddingHorizontal: Gutter.xs,
    borderRadius: Radius.sm,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
  },
  themeRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.md,
    flexShrink: 1,
  },
  themeIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    gap: Gutter.xs,
  },
  networkGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Gutter.xs,
  },
  chipRow: {
    flexDirection: 'row',
    gap: Gutter.xs,
  },
  chip: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: Gutter.xs,
    paddingHorizontal: Gutter.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  monoInput: {
    width: '100%',
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Gutter.md,
    paddingVertical: Gutter.sm,
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 16,
  },
  primaryWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Gutter.sm,
    width: '100%',
    paddingHorizontal: Gutter.lg,
    paddingVertical: Gutter.md,
    borderRadius: Radius.md,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
  },
  topBorder: {
    paddingTop: Gutter.sm,
    borderTopWidth: 1,
  },
});
