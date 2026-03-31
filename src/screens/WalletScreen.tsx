import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../data/theme';
import { useStore } from '../store/useStore';
import { walletTransactions } from '../data/routes';

export default function WalletScreen({ navigation }: any) {
  const { walletBalance, baseBalance, loyaltyPoints, cardNumber, activeTab, setActiveTab } =
    useStore();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Back */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>{'<'} DASHBOARD_</Text>
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>SMART{'\n'}WALLET</Text>

        {/* Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>NAMMA METRO TRANSIT CARD</Text>
            <View style={styles.chipIcon}>
              <View style={styles.chip} />
            </View>
          </View>
          <Text style={styles.cardBalance}>₹{walletBalance.toFixed(2)}</Text>
          <Text style={styles.cardNumber}>{cardNumber}</Text>

          <View style={styles.cardDivider} />

          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Base Balance</Text>
            <Text style={styles.breakdownValue}>₹{baseBalance.toFixed(2)}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Loyalty Points</Text>
            <Text style={styles.breakdownValue}>₹{loyaltyPoints.toFixed(2)}</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'RECHARGE_' && styles.tabActive]}
            onPress={() => setActiveTab('RECHARGE_')}
          >
            <Text
              style={[styles.tabText, activeTab === 'RECHARGE_' && styles.tabTextActive]}
            >
              RECHARGE_
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'AUTO-PAY' && styles.tabActive]}
            onPress={() => setActiveTab('AUTO-PAY')}
          >
            <Text
              style={[styles.tabText, activeTab === 'AUTO-PAY' && styles.tabTextActive]}
            >
              AUTO-PAY
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionLabel}>RECENT ACTIVITY</Text>

        {walletTransactions.map((tx) => (
          <View key={tx.id} style={styles.txRow}>
            <View>
              <Text style={styles.txName}>{tx.name}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
            <Text
              style={[
                styles.txAmount,
                { color: tx.amount > 0 ? COLORS.metro.green : COLORS.bmtc },
              ]}
            >
              {tx.amount > 0 ? '+' : '-'}₹{Math.abs(tx.amount).toFixed(2)}
            </Text>
          </View>
        ))}

        {/* Watermark */}
        <Text style={styles.watermark}>WALLET</Text>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 20,
  },
  backBtn: {
    paddingVertical: 12,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  title: {
    color: COLORS.primary,
    fontSize: 36,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    lineHeight: 40,
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  chipIcon: {
    width: 32,
    height: 24,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    width: 16,
    height: 12,
    backgroundColor: 'rgba(255,215,0,0.3)',
    borderRadius: 2,
  },
  cardBalance: {
    color: COLORS.white,
    fontSize: 36,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    marginTop: 12,
  },
  cardNumber: {
    color: COLORS.secondary,
    fontSize: 14,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginTop: 8,
  },
  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  breakdownLabel: {
    color: COLORS.secondary,
    fontSize: 12,
    fontFamily: 'SpaceMono',
  },
  breakdownValue: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  tabTextActive: {
    color: COLORS.bg,
  },
  sectionLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 16,
  },
  txRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  txName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  txDate: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
  txAmount: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  watermark: {
    position: 'absolute',
    bottom: 60,
    right: -10,
    fontSize: 70,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.03)',
    letterSpacing: 8,
    fontFamily: 'SpaceMono',
    transform: [{ rotate: '-5deg' }],
  },
});
