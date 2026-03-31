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
import { busRoutes, nearbyStops } from '../data/buses';

const CURRENT_STOP_INDEX = 3; // BABUSAPALAYA

export default function BMTCTrackerScreen({ navigation }: any) {
  const route = busRoutes[0]; // 500-D

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>{'<'} DASHBOARD</Text>
          </TouchableOpacity>
          <Text style={styles.liveTrack}>LIVE_TRACK_04:20</Text>
        </View>

        <Text style={styles.title}>BMTC{'\n'}TRACKER</Text>

        {/* Route Card */}
        <View style={styles.routeCard}>
          <View style={styles.routeHeader}>
            <View>
              <Text style={styles.routeNumber}>{route.number}</Text>
              <Text style={styles.routeEndpoints}>
                {route.from} → {route.to}
              </Text>
            </View>
            <View style={styles.routeRight}>
              <Text style={styles.etaLabel}>ETA: 04 MINS</Text>
              <Text style={styles.busId}>KA-01-FA-2234</Text>
            </View>
          </View>
        </View>

        {/* Stop Timeline */}
        <View style={styles.timeline}>
          {route.stops.map((stop, index) => {
            const isPassed = index < CURRENT_STOP_INDEX;
            const isCurrent = index === CURRENT_STOP_INDEX;
            const isUpcoming = index > CURRENT_STOP_INDEX;
            const eta = isUpcoming ? (index - CURRENT_STOP_INDEX) * 4 + 4 : 0;

            return (
              <View key={stop.id} style={styles.stopRow}>
                {/* Timeline */}
                <View style={styles.timelineCol}>
                  {index > 0 && (
                    <View
                      style={[
                        styles.lineTop,
                        { backgroundColor: isPassed || isCurrent ? COLORS.bmtc : COLORS.border },
                      ]}
                    />
                  )}
                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: isCurrent ? COLORS.bmtc : 'transparent',
                        borderColor: isPassed ? COLORS.secondary : COLORS.bmtc,
                        borderWidth: isCurrent ? 0 : 2,
                      },
                    ]}
                  />
                  {index < route.stops.length - 1 && (
                    <View
                      style={[
                        styles.lineBottom,
                        { backgroundColor: isPassed ? COLORS.bmtc : COLORS.border },
                      ]}
                    />
                  )}
                </View>

                {/* Bus position indicator */}
                {isCurrent && (
                  <View style={styles.busIndicator}>
                    <Text style={styles.busIndicatorText}>BUS_{route.number}</Text>
                  </View>
                )}

                {/* Stop Info */}
                <View style={styles.stopInfo}>
                  <Text style={[styles.stopName, isPassed && styles.passedName]}>
                    {stop.name}
                  </Text>
                  <Text style={styles.stopSub}>
                    {isPassed && `PASSED ${index + 1}M AGO`}
                    {isCurrent && 'APPROACHING...'}
                    {isUpcoming && `ETA ${String(eta).padStart(2, '0')} MINS`}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Nearby Stops */}
        <Text style={styles.sectionLabel}>NEARBY STOPS</Text>
        {nearbyStops.map((stop) => (
          <View key={stop.id} style={styles.nearbyCard}>
            <View>
              <Text style={styles.nearbyName}>{stop.name}</Text>
              <Text style={styles.nearbyRoutes}>
                ROUTES: {stop.routes.join(', ')}
              </Text>
            </View>
            <Text style={styles.nearbyDistance}>{stop.distance}</Text>
          </View>
        ))}

        {/* Watermark */}
        <Text style={styles.watermark}>BUS_500D</Text>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.8}>
          <Text style={styles.ctaText}>BUY BUS PASS_</Text>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  liveTrack: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  title: {
    color: COLORS.bmtc,
    fontSize: 36,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    lineHeight: 40,
    marginBottom: 16,
  },
  routeCard: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    marginBottom: 24,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  routeNumber: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
  },
  routeEndpoints: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    marginTop: 4,
  },
  routeRight: {
    alignItems: 'flex-end',
  },
  etaLabel: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  busId: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
  timeline: {
    marginLeft: 8,
    marginBottom: 24,
  },
  stopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    position: 'relative',
  },
  timelineCol: {
    width: 20,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
  },
  lineTop: {
    position: 'absolute',
    top: 0,
    width: 2,
    height: '50%',
  },
  lineBottom: {
    position: 'absolute',
    bottom: 0,
    width: 2,
    height: '50%',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    zIndex: 1,
  },
  busIndicator: {
    position: 'absolute',
    left: -8,
    backgroundColor: COLORS.bmtc,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    zIndex: 2,
  },
  busIndicatorText: {
    color: COLORS.white,
    fontSize: 8,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  stopInfo: {
    flex: 1,
    paddingLeft: 16,
    paddingVertical: 10,
  },
  stopName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  passedName: {
    color: COLORS.secondary,
  },
  stopSub: {
    color: COLORS.metro.green,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
  sectionLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 12,
  },
  nearbyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  nearbyName: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  nearbyRoutes: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
  nearbyDistance: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  watermark: {
    position: 'absolute',
    bottom: 40,
    right: -10,
    fontSize: 60,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.03)',
    letterSpacing: 6,
    fontFamily: 'SpaceMono',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: COLORS.bg,
  },
  ctaButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: COLORS.bg,
    fontSize: 14,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
  },
});
