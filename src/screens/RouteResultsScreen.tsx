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
import { mockTrips } from '../data/routes';
import { useStore } from '../store/useStore';

export default function RouteResultsScreen({ navigation }: any) {
  const { selectedDestination } = useStore();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Back */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← BACK TO HOME</Text>
        </TouchableOpacity>

        {/* Header */}
        <Text style={styles.destLabel}>DESTINATION_</Text>
        <Text style={styles.destTitle}>IND {selectedDestination}</Text>

        {/* Trips */}
        <Text style={styles.sectionLabel}>AVAILABLE TRIPS</Text>
        <View style={styles.divider} />

        {mockTrips.map((trip) => (
          <TouchableOpacity
            key={trip.id}
            style={styles.tripCard}
            activeOpacity={0.7}
            onPress={() => {
              if (trip.mode === 'M') navigation.navigate('MetroTracker');
              if (trip.mode === 'B') navigation.navigate('BMTCTracker');
            }}
          >
            <View style={[styles.lineIndicator, { backgroundColor: trip.color }]} />
            <View style={styles.tripLeft}>
              <View style={styles.tripHeader}>
                <View style={[styles.modeBadge, { backgroundColor: trip.color }]}>
                  <Text style={styles.modeBadgeText}>{trip.mode}</Text>
                </View>
                <View style={styles.tripInfo}>
                  <View style={styles.tripNameRow}>
                    <Text style={styles.tripName}>{trip.label}</Text>
                    {trip.badge && (
                      <View style={styles.fastBadge}>
                        <Text style={styles.fastBadgeText}>{trip.badge}</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.tripSubtitle}>{trip.subtitle}</Text>
                </View>
              </View>
            </View>
            <View style={styles.tripRight}>
              <Text style={styles.tripPrice}>{trip.price}</Text>
              <Text style={styles.tripDuration}>{trip.duration}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Watermark */}
        <Text style={styles.watermark}>ROUTE</Text>

        {/* Map Button */}
        <View style={{ height: 60 }} />
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.mapButton} activeOpacity={0.8}>
          <Text style={styles.mapButtonIcon}>◉</Text>
          <Text style={styles.mapButtonText}>VIEW ALL ON MAP</Text>
        </TouchableOpacity>
      </View>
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
  destLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginTop: 4,
  },
  destTitle: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 24,
  },
  sectionLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 16,
  },
  tripCard: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  lineIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  tripLeft: {
    flex: 1,
    marginLeft: 8,
  },
  tripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modeBadge: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBadgeText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
  },
  tripInfo: {
    flex: 1,
  },
  tripNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tripName: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  fastBadge: {
    backgroundColor: COLORS.metro.green,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },
  fastBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  tripSubtitle: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
  tripRight: {
    alignItems: 'flex-end',
  },
  tripPrice: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  tripDuration: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
  watermark: {
    position: 'absolute',
    bottom: 40,
    right: 0,
    fontSize: 80,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.03)',
    letterSpacing: 8,
    fontFamily: 'SpaceMono',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: COLORS.bg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  mapButton: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  mapButtonIcon: {
    color: COLORS.white,
    fontSize: 14,
  },
  mapButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
});
