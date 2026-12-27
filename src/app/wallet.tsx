import { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Icon } from '@/components/ui/icon';
import { Segmented } from '@/components/ui/segmented';
import { Card, Inset, PrimaryButton, SoftButton } from '@/components/ui/surface';
import { Txt } from '@/components/ui/txt';
import { Fonts, Gutter, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TransferMode = 'send' | 'receive' | 'bridge';

export default function WalletScreen() {
  const palette = useTheme();
  const [mode, setMode] = useState<TransferMode>('send');
  const [copied, setCopied] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('1500.00');
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = () => {
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Screen>
      {/* Wallet Overview Card */}
      <Card style={styles.overviewCard}>
        <View style={styles.rowBetween}>
          <View>
            <Txt variant="headline">Multi-Chain Wallet</Txt>
            <Txt variant="monoSm" color="textSecondary" tabular>
              0x71C8...9A4E
            </Txt>
          </View>
          <SoftButton accessibilityLabel="Copy wallet address" onPress={handleCopy}>
            <Icon name="copy" size={14} color={palette.text} />
            <Txt variant="labelSm">{copied ? 'Copied' : 'Copy Address'}</Txt>
          </SoftButton>
        </View>

        <View style={styles.balanceRow}>
          <Txt variant="display" tabular>
            $48,920.14
          </Txt>
          <Txt variant="bodySm" color="textSecondary">
            4 Networks Active
          </Txt>
        </View>
      </Card>

      {/* Transfer Form Card */}
      <Card style={styles.formCard}>
        <Segmented<TransferMode>
          accessibilityLabel="Transfer modes"
          options={[
            { value: 'send', label: 'Send' },
            { value: 'receive', label: 'Receive' },
            { value: 'bridge', label: 'Bridge' },
          ]}
          value={mode}
          onChange={setMode}
        />

        {/* Network & Asset Row */}
        <Inset radius={Radius.lg} style={styles.assetRow}>
          <View style={styles.assetLeft}>
            <View style={[styles.assetBadge, { backgroundColor: palette.secondary }]}>
              <Txt variant="labelSm" color="onSecondary">
                USDC
              </Txt>
            </View>
            <View style={styles.assetText}>
              <Txt variant="title">USD Coin · Arbitrum</Txt>
              <Txt variant="bodySm" color="textSecondary" tabular>
                Est. gas $0.08 · ~2s
              </Txt>
            </View>
          </View>
          <Icon name="chevronRight" size={20} color={palette.textSecondary} />
        </Inset>

        {/* Recipient Address */}
        <View style={styles.field}>
          <Txt variant="labelMd">Recipient Address</Txt>
          <View
            style={[
              styles.searchWrap,
              { backgroundColor: palette.control, borderColor: palette.controlBorder },
            ]}>
            <View style={styles.searchIcon} pointerEvents="none">
              <Icon name="wallet" size={18} color={palette.textSecondary} />
            </View>
            <TextInput
              value={recipient}
              onChangeText={setRecipient}
              placeholder="0x... or ENS name"
              placeholderTextColor={palette.placeholder}
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Recipient Address"
              style={[styles.searchInput, { color: palette.text }]}
            />
          </View>
          <Txt variant="bodySm" color="textSecondary">
            Supports Ethereum, Arbitrum, and Base
          </Txt>
        </View>

        {/* Amount */}
        <View style={styles.field}>
          <View style={styles.rowBetween}>
            <Txt variant="labelMd">Amount (USDC)</Txt>
            <Pressable accessibilityRole="button" onPress={() => setAmount('12450.00')}>
              <Txt variant="labelSm" color="textSecondary">
                Use Max
              </Txt>
            </Pressable>
          </View>
          <TextInput
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={palette.placeholder}
            accessibilityLabel="Amount (USDC)"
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
            Available: 12,450.00 USDC
          </Txt>
        </View>

        <PrimaryButton label="Send USDC" onPress={() => {}} />
      </Card>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Txt variant="headline">Recent Activity</Txt>
        <Card style={styles.activityCard}>
          <View style={styles.activityLeft}>
            <View style={[styles.activityIcon, { backgroundColor: palette.successContainer }]}>
              <Icon name="checkCircle" size={18} color={palette.onSuccessContainer} />
            </View>
            <View style={styles.activityText}>
              <Txt variant="title">Sent 500.00 USDC</Txt>
              <Txt variant="bodySm" color="textSecondary" tabular>
                To 0x49B...3E12 · 14m ago
              </Txt>
            </View>
          </View>
          <View style={[styles.confirmed, { backgroundColor: palette.successContainer }]}>
            <Txt variant="labelSm" color="onSuccessContainer">
              Confirmed
            </Txt>
          </View>
        </Card>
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
  overviewCard: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Gutter.md,
    flexWrap: 'wrap',
  },
  formCard: {
    padding: Gutter.lg,
    gap: Gutter.md,
  },
  assetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
    padding: Gutter.md,
  },
  assetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.md,
    flexShrink: 1,
  },
  assetBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assetText: {
    flexShrink: 1,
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
  section: {
    gap: Gutter.sm,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Gutter.md,
    padding: Gutter.md,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gutter.md,
    flexShrink: 1,
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityText: {
    flexShrink: 1,
  },
  confirmed: {
    paddingHorizontal: Gutter.sm,
    paddingVertical: Gutter.xs,
    borderRadius: Radius.pill,
  },
});
