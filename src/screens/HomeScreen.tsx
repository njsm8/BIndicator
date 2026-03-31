import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../data/theme';
import { useStore } from '../store/useStore';

const modeGrid = [
  { key: 'M', label: 'METRO', color: COLORS.metro.purple, screen: 'MetroTracker' },
  { key: 'B', label: 'BMTC BUS', color: COLORS.bmtc, screen: 'BMTCTracker' },
  { key: 'T', label: 'KSR TRAIN', color: COLORS.teal, screen: null },
  { key: 'A', label: 'AUTO', color: COLORS.auto, screen: null },
  { key: 'C', label: 'CAB', color: COLORS.cab, screen: null },
  { key: '◉', label: 'MAP', color: COLORS.metro.green, screen: null },
  { key: '★', label: 'SPOTS', color: COLORS.primary, screen: 'CityEvents' },
  { key: '▓', label: 'TRAFFIC', color: COLORS.bmtc, screen: 'LiveTraffic' },
];

const quickAccess = [
  { id: 'q1', title: 'BENGALURU EVENTS', subtitle: 'Tech, Music, Comedy', screen: 'CityEvents' },
  { id: 'q2', title: 'KANNADA NATAK', subtitle: 'Theatre, Drama', screen: 'CityEvents' },
  { id: 'q3', title: 'LIVE TRAFFIC', subtitle: 'ORR, Silk Board', screen: 'LiveTraffic' },
  { id: 'q4', title: 'METRO MAP', subtitle: 'Purple, Green Lines', screen: 'MetroTracker' },
];

export default function HomeScreen({ navigation }: any) {
  const [searchText, setSearchText] = useState('');
  const { walletBalance } = useStore();

  const handleSearch = () => {
    if (searchText.trim()) {
      useStore.getState().setDestination(searchText.trim().toUpperCase());
      navigation.navigate('RouteResults');
    }
  };

  const handleModePress = (item: typeof modeGrid[0]) => {
    if (item.screen) {
      navigation.navigate(item.screen);
    }
  };

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.dateText}>{dateStr}</Text>
          <Text style={styles.versionText}>B-INDICATOR V2.0</Text>
        </View>

        {/* Hero Title */}
        <Text style={styles.heroTitle}>
          BENGA{'\n'}LURU
        </Text>

        {/* Status Cards */}
        <View style={styles.statusRow}>
          <TouchableOpacity
            style={styles.statusCard}
            onPress={() => navigation.navigate('MetroTracker')}
          >
            <Text style={styles.statusLabel}>NAMMA METRO</Text>
            <View style={styles.statusRunning}>
              <View style={styles.greenDot} />
              <Text style={styles.runningText}>RUNNING</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.statusCard}
            onPress={() => navigation.navigate('Wallet')}
          >
            <Text style={styles.statusLabel}>SMART CARD</Text>
            <Text style={styles.balanceText}>₹{walletBalance.toFixed(2)}</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
          <TextInput
            style={styles.searchInput}
            placeholder="SEARCH DESTINATION_"
            placeholderTextColor={COLORS.primary}
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoCapitalize="characters"
          />
        </TouchableOpacity>

        {/* Mode Grid */}
        <Text style={styles.sectionLabel}>SELECT MODE</Text>
        <View style={styles.modeGrid}>
          {modeGrid.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={styles.modeCard}
              onPress={() => handleModePress(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.modeIcon, { color: item.color }]}>{item.key}</Text>
              <Text style={styles.modeLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Access */}
        <Text style={styles.sectionLabel}>QUICK ACCESS</Text>
        <FlatList
          horizontal
          data={quickAccess}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => item.screen && navigation.navigate(item.screen)}
            >
              <Text style={styles.quickTitle}>{item.title}</Text>
              <Text style={styles.quickSubtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.quickList}
        />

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  dateText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  versionText: {
    color: COLORS.primary,
    fontSize: 12,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  heroTitle: {
    color: COLORS.primary,
    fontSize: 52,
    fontWeight: '900',
    letterSpacing: 4,
    lineHeight: 56,
    marginTop: 8,
    marginBottom: 16,
    fontFamily: 'SpaceMono',
  },
  statusRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statusCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.metro.purple,
  },
  statusLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
    marginBottom: 6,
  },
  statusRunning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.metro.green,
  },
  runningText: {
    color: COLORS.metro.green,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  balanceText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  searchBar: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
  },
  searchInput: {
    color: COLORS.primary,
    fontSize: 14,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
    padding: 0,
  },
  sectionLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 12,
  },
  modeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  modeCard: {
    width: '30.5%',
    backgroundColor: COLORS.card,
    borderRadius: 10,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'flex-start',
  },
  modeIcon: {
    fontSize: 28,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    marginBottom: 8,
  },
  modeLabel: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  quickList: {
    paddingBottom: 8,
  },
  quickCard: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 16,
    marginRight: 12,
    minWidth: 160,
  },
  quickTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    marginBottom: 4,
  },
  quickSubtitle: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
  },
});
